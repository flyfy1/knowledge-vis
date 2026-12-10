---
lang: en
title: How Kubernetes Keeps a Cluster the Way You Declared It · A Hands-on Essay
desc: Run kubectl apply on a YAML file and three replicas appear on three machines; kill one and it comes back. No conductor makes this happen. A crowd of small control loops does, each minding one part: objects record only what you want, the API server and etcd keep the single source of truth and push every change, the Deployment and ReplicaSet controllers close the gap, the scheduler filters and then scores, the kubelet turns Pods into processes, and kube-proxy spreads one virtual IP across the backends. Following the design of Kubernetes v1.34, this essay walks through the relay, with five hands-on models running in the page: delete Pods, cut a node, pause a controller, and watch the cluster converge by itself.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.s: {v} s
u.ms: {v} ms
u.pods: {v}
u.x: {v}×
:::

# How Kubernetes Keeps a Cluster the Way You Declared It {#hero}

::: strings
kicker: Computing · How software works · A hands-on long essay
:::

You run <code>kubectl apply</code> on a YAML file. Who does what, and when,<br>so that three replicas land on three machines, and a dead one comes back by itself? {.sub}

Many people picture Kubernetes as a very clever scheduler: you tell it what to run, it works out where, and then it keeps watch. The real structure is close to the opposite. There is no conductor in Kubernetes. There is a table that says what things should look like, and a crowd of programs that each mind a small part of it: each one watches only the rows it cares about, and when reality differs from the table it changes one small thing and goes back to watching. This essay answers the one question above, in order: why objects record only the goal (chapter 1); how the API server and etcd keep the single source of truth and push changes to everyone (chapter 2); the relay set off by one <code>kubectl apply</code> (chapter 3); the cache, queue and "level triggering" inside a controller (chapter 4); how the scheduler filters and scores (chapter 5); how the kubelet turns Pods into processes, and evicts them when a node runs short (chapter 6); the arithmetic of a rolling update (chapter 7); how an IP address that exists nowhere spreads traffic over backends (chapter 8); custom resources and operators (chapter 9); then the frontier, and three questions to ask first when something breaks. {.lead}

This essay was written by an AI (Claude) from its own knowledge, as requested. It follows the design of **Kubernetes v1.34** (released August 2025) but was not checked line by line against the source at that tag; the defaults and source packages it names are given as the author knows them, and <code>BRIEF.md</code> lists each one for checking. The five labs are toy models: the order of actions and the decision rules follow the real controllers, and timing assumptions (how long a container takes to become ready, for instance) are marked in the captions. It helps to know what a container is first: namespaces, cgroups and container networking are covered in [[how-containers-isolate-a-process]] and only linked here; the Raft consensus inside etcd is left to a later essay in this series that takes etcd apart; and the general idea of feedback control is in [[inverted-pendulum#step2|Feedback and control]]. {.note}

## Declare, Don't Command: an Object Is Spec Plus Status {#ch1}

::: strings
toc: Declare, don't command
:::

In Kubernetes you don't issue commands. You write down what things should look like, and every part of the system keeps pushing what things are like now towards it. {.law}

Start with the most common case. You have a web service and want three copies of it, so you write some YAML: <code>kind: Deployment</code>, <code>replicas: 3</code>, and under that a Pod template naming the image <code>web:1.0</code> and asking for half a CPU core and 1 GiB of memory. Then you type <code>kubectl apply -f web.yaml</code>. The command returns at once with a single line, <code>deployment.apps/web created</code>. At that moment not one of the three replicas is running. <code>kubectl</code> did exactly one thing: it handed the description to the API server, which stored it in a database. It did not log in to any machine, and it called nothing like "start container".

That is what "declarative" means. The imperative way says "start a web process on machine A, then another on machine B": every step is an action. The declarative way states only the outcome: "three copies of <code>web:1.0</code> should be running". The difference shows when something goes wrong. In an imperative system, when a machine reboots, the "start" command was carried out long ago and is gone; nobody runs it again. In a declarative system the sentence "there should be three" stays in the database, and whenever anyone compares, they see only two and add one.

Kubernetes turns this idea into a fixed object format. Every object has four parts. <code>apiVersion</code> and <code>kind</code> say what type it is. <code>metadata</code> holds the name, namespace, labels and some fields the system maintains (a unique <code>uid</code>, and the next chapter's main character, <code>resourceVersion</code>). <code>spec</code> is what you want. <code>status</code> is what the system observes. The convention is strict: <code>spec</code> belongs to the user, <code>status</code> to the controllers. Change <code>spec.replicas</code> from 3 to 5 and a controller reads the gap, starts creating Pods and writes its progress into <code>status.readyReplicas</code>. The difference between those two fields is where all the work in the system comes from.

::: diagram dg-object keys=dg.object
cap: Figure 1. The three parts of a Deployment object: metadata gives identity and version, spec is the goal you wrote, status is what controllers report back. The gap between them drives the whole system (schematic).
aria: Schematic: a Kubernetes object divided into metadata, spec and status; the user writes spec and controllers write status
md: metadata
mdd: name: web · resourceVersion: 1042
sp: spec
spd: replicas: 3 · image: web:1.0
spw: you write: what you want
st: status
std: readyReplicas: 2 · conditions
stw: controllers write: what they see
gap: spec minus status = work still to do
:::

The design did not come from nowhere. Before Kubernetes, Google had run its clusters for more than a decade on an internal system called Borg, described in a 2015 EuroSys paper by Verma and colleagues. In 2016 Burns, Grant, Oppenheimer, Brewer and Wilkes wrote "Borg, Omega, and Kubernetes" in ACM Queue, looking back at what each of the three systems had taught them. Several of its lessons became the shape of Kubernetes almost directly: every component reads and writes shared state only through one API service, never straight to storage; groups are formed with freely combinable labels rather than replica numbers baked into a job; and each Pod gets its own IP address instead of processes on one machine fighting over ports. What they share is this: put "what the state is" where everyone can see it, and split "how to get there" among many small, independent loops.

<code>kubectl apply</code> has a subtlety of its own. You wrote <code>replicas: 3</code> in the YAML, the autoscaler (HPA) later set it to 5, and now you apply the same file again: who wins? Early clients kept a copy of "what was last applied" on the object and did a three-way merge. Server-side apply, generally available since v1.22, instead records in <code>metadata.managedFields</code> which "manager" owns each field; when two managers change the same field it reports a conflict and asks one of them to give it up explicitly. So the <code>spec</code> itself is negotiated.

It is natural to see this as a [[inverted-pendulum#step2|feedback loop]]: <code>spec</code> is the set point, <code>status</code> the measurement, the controllers the actuators. But most Kubernetes controllers do no continuous proportional adjustment. They behave more like a switch: so many missing, add that many; so many extra, delete that many. Only a few exceptions (such as the HPA in chapter 9) really compute in proportion. {.take}

## The API Server and etcd: One Source of Truth, and Its Version Number {#ch2}

::: strings
toc: The API server and etcd
:::

Every component talks only to the API server, and the API server is the only process that reads and writes etcd. Every write carries a rising version number; conflicts are detected by that number, and changes are pushed out by watches. {.law}

Follow the request <code>kubectl apply</code> sent. The API server (<code>kube-apiserver</code>) is a stateless HTTP service that can run as several copies. Behind it sits etcd, a small, strongly consistent key-value store in which every object in the cluster is kept in serialized form, under keys that look roughly like <code>/registry/deployments/default/web</code>. etcd usually runs as 3 or 5 members and uses Raft consensus so that a majority confirms each write; losing a minority of members loses no data (the general idea of majorities and quorums is in [[distributed-systems#step0|Replicas and quorums]]; how etcd implements Raft gets its own essay later in this series). Apart from the API server, no component connects to etcd: not the scheduler, not the kubelet.

A write passes several gates inside the API server. First authentication: who are you, shown by a client certificate or a token. Then authorization: may you perform this action on this kind of object, usually decided by RBAC rules. Then admission: mutating admission plugins may rewrite the object, for instance adding default tolerations and a service account to a Pod; the object is then validated against its schema; then validating admission may reject but not rewrite, and this is where administrators' policies and all sorts of webhooks hook in. Only after all of that is the object written to etcd.

::: diagram dg-apiserver keys=dg.apiserver
cap: Figure 2. The path of one write through the API server: authentication, authorization, admission, the write to etcd, then a watch pushes the change to every component that cares about that kind of object (schematic).
aria: Schematic: a write request passes authentication, authorization, mutating admission and validation, is written to etcd, and the watch cache pushes it to subscribers
a1: authentication
a1s: certificate or token: who are you
a2: authorization
a2s: RBAC: may you do this
a3: admission
a3s: rewrite and default, validate, may reject
a4: etcd write
a4s: majority confirms; version + 1
a5: watch cache
a5s: push the change to every subscriber
foot: only the API server reads and writes etcd
:::

Each object's <code>metadata.resourceVersion</code> is in practice taken from etcd's revision number: every committed write bumps etcd's global revision by one. The conventions tell clients to treat it as an opaque string and compare it only for equality. Its first use is **optimistic concurrency**. When you read an object you note its version; when you update it you send that version back unchanged. If someone else changed the object in the meantime, the versions don't match and the API server answers <code>409 Conflict</code>; you read again, change again, submit again. There are no locks; the price is an occasional retry. client-go has a helper, <code>RetryOnConflict</code>, just for this.

Its second use is the **watch**. Any client can say "starting from version 1042, push me every change to Deployments", and the API server keeps that connection open and streams <code>ADDED</code>, <code>MODIFIED</code> and <code>DELETED</code> events in order, each carrying the object's full new content and its new version. So that hundreds or thousands of watchers don't crush etcd, the API server opens a single watch on etcd per resource type, keeps a "watch cache" in memory and fans out from the cache to all clients.

History cannot be kept forever. By default the API server asks etcd to compact old revisions every {=ch2.compact} minutes. A client that was disconnected for a long time and asks to "continue from version 1042" gets <code>410 Gone</code> if 1042 has been compacted away, which means "I don't remember that far back"; the client must LIST everything again and start watching from the new version. This pattern, LIST then WATCH, is the starting point of every component in the next chapter and every controller in chapter 4.

etcd has limits of its own. A single request is capped at about 1.5 MiB by default, so a single object cannot be large; the database's space quota defaults to about 2 GiB and can be raised, but the project advises against going much past 8 GiB. That is why large files don't belong in a ConfigMap, and why in very large clusters the first thing to struggle is usually the API server and etcd, not the machines. {.take}

## The Relay of One kubectl apply: Nobody Calls Anybody {#ch3}

::: strings
toc: The relay of one apply
:::

From a YAML file to three running containers takes five or six components, yet none of them calls another. Each watches the API server, writes back a little when it sees a change that concerns it, and the next component picks up from that little. {.law}

Back to the three replicas. In the seconds after <code>kubectl apply</code> returns, the first leg is run by the **Deployment controller**, which lives in the <code>kube-controller-manager</code> process and watches every Deployment. It sees the new <code>web</code>, finds no ReplicaSet whose Pod template matches, and creates one, named <code>web-</code> plus a hash of the template, with <code>replicas: 3</code> and an <code>ownerReferences</code> entry saying "I belong to Deployment web". The second leg is the **ReplicaSet controller**. It sees the new ReplicaSet with no Pods under it and creates three Pod objects. At this point the Pods are just three records in the database; <code>spec.nodeName</code> is empty, and no machine knows about them.

The third leg is the **scheduler** (<code>kube-scheduler</code>). It watches every Pod with an empty <code>nodeName</code>, picks a machine for each, and writes a binding, which amounts to filling in <code>nodeName</code>. The fourth leg is the **kubelet on the chosen machine**. Every machine's kubelet watches only the Pods whose <code>nodeName</code> is itself; when a new one appears it asks the container runtime to run it and writes the state back into <code>status</code>. The fifth leg is the **EndpointSlice controller**: when a Pod's labels match some Service's selector, it writes the Pod's IP into that Service's EndpointSlice and marks whether the Pod is ready. Finally, **kube-proxy** on every machine sees the EndpointSlice change and updates its local forwarding rules, and only then does traffic start to reach the new Pod, once it is ready.

::: diagram dg-relay keys=dg.relay
cap: Figure 3. The relay of one apply. Each leg deals only with the API server on the right: it reads what the previous leg wrote and writes its own small piece (schematic, not to time scale).
aria: Schematic: kubectl, the Deployment controller, the ReplicaSet controller, the scheduler, the kubelet and the EndpointSlice controller each read and write the API server and never talk to one another
r1: kubectl apply
r1s: writes the Deployment: replicas 3
r2: Deployment controller
r2s: sees the Deployment, makes a ReplicaSet
r3: ReplicaSet controller
r3s: sees the ReplicaSet, makes 3 Pods
r4: scheduler
r4s: sees unassigned Pods, sets nodeName
r5: kubelet (one per machine)
r5s: sees its Pods, starts containers
r6: EndpointSlice controller
r6s: sees ready Pods, adds them to a Service
api: right-hand bar = API server (+ etcd)
:::

"Borg, Omega, and Kubernetes" calls this choreography rather than orchestration: no central program calls each step in turn; each dancer looks at the state of the stage to decide its next move. The benefit is that any leg can fail, restart or be upgraded on its own without leaving the whole process stuck halfway, because when it wakes up it looks at the stage again. The cost is that there is no single place that shows "how far the process has got"; to debug, you follow the objects one by one: the Deployment's <code>status</code>, the ReplicaSet's <code>status</code>, the Pod's <code>events</code>.

The lab below shrinks this relay to three machines and one ReplicaSet. Every participant acts once per second in a fixed order: kubelets report heartbeats and start or stop containers; the node lifecycle controller checks heartbeats; the ReplicaSet controller does its single calculation, **live Pods minus <code>spec.replicas</code>**, creating if short and deleting if over; the scheduler finds machines for new Pods. Every write bumps the version number by one, and the log below is the event stream a watch would deliver.

::: lab ch3-model
model.title: Control loops on a small cluster: delete Pods, cut a node, pause the controllers
model.how: Pick an action (it always happens at 20 s), then drag "time" to see the cluster at that moment; the curve below is the number of ready replicas and the red line marks the action. Try "node loses power", then tick "controllers down for 60 s" and delete two Pods.
ctl.act: At 20 s
act.del1: delete 1 Pod
act.del2: delete 2 Pods
act.crash: container crashes
act.node: node loses power
act.scale5: replicas to 5
act.scale1: replicas to 1
ctl.pause: controllers down 60 s (10–70 s)
ctl.t: time
cv.aria: Top: the three nodes and the unscheduled area with their Pods; bottom: ready replicas over time
cv.unsched: unscheduled
cv.down: no power
cv.x: time (s)
cv.y: ready replicas
log.aria: The last eight events a watch would have delivered up to this moment
log.none: (no writes yet since 0 s)
read.ready: ready / wanted
read.rv: current resourceVersion
read.conv: recovered after the action in
read.made: Pods created
say.before: Not yet 20 s: three replicas, one per machine. The controller compares every second, the gap is 0, so it does nothing. Drag the time past the red line.
say.del1: The deleted Pod first gets a deletion timestamp; in the same second the ReplicaSet controller stops counting it, the gap becomes −1, and it creates 1 Pod. The scheduler finds it a machine the next second, and once the container is up we are back to 3 ready after <em>{conv} s</em>.
say.del2: Two Pods are deleted at once, the gap is −2, and the controller creates 2 in one go; it does not need to see two deletion events and handle them separately. Back to 3 ready after <em>{conv} s</em>.
say.crash: A crashed container process is not a deleted Pod: the Pod object stays, and the kubelet restarts the container inside the same Pod (restarts: {restarts}). The ReplicaSet controller sees 3 live Pods the whole time and does nothing. Recovered after <em>{conv} s</em>.
say.node: After the machine loses power, for the first <em>{drop} s</em> nobody knows and the ready count stays at 3. When the heartbeat times out the node turns NotReady and its Pods are marked unready, but they are evicted only after a toleration period. A replacement is created <em>{first} s</em> after the action, and 3 are ready again after <em>{conv} s</em>.
say.scale5: You changed one number. The controller computes a gap of −2, creates 2 new Pods, and the scheduler puts them on the emptiest machines. 5 ready after <em>{conv} s</em>.
say.scale1: The gap is +2, so the controller picks 2 Pods to delete: unscheduled and unready ones first, then ones crowded onto the same machine as others, then newer ones. Here all three criteria tie, and it took two by name.
say.pause: While the controllers are down, deletions still happen (the kubelet is unaffected), but nobody replaces anything. At 70 s the controllers come back. They don't need to know which events they missed during that minute; they look at the present: so many short, add that many at once. Recovered <em>{conv} s</em> after the action.
:::

In the default "delete 1 Pod", the replacement is created in the same second and 3 are ready again after {=ch3.del1Conv} s; {=ch3.startup} s of that is the model's assumed time for a container to start and become ready, which in a real cluster depends on whether the image is already on the machine, how fast the program starts and how the readiness probe is set. "Container crashes" is different: the Pod is the same Pod with its restart count up by one, it recovers in {=ch3.crashConv} s, and the ReplicaSet controller never acts. That is why in <code>kubectl get pods</code> the <code>RESTARTS</code> column climbs while the Pod's name stays the same.

The most instructive case is "node loses power". At the moment of the power cut no component is told anything, because a machine without power cannot send "I'm dying". The kubelet on each node normally renews a Lease object as its heartbeat; only when the node lifecycle controller notices that the heartbeat has not been renewed within a grace period ({=ch3.grace} s by default for many years, about 50 s in newer releases) does it mark the node NotReady and its Pods unready. At that point it puts a <code>NoExecute</code> taint on the node, and every Pod by default carries a rule saying "I tolerate this taint for {=ch3.toler} s" (added automatically by an admission plugin), so the actual eviction waits another five minutes. In the model the ready count drops {=ch3.nodeDrop} s after the action, the replacement is created at {=ch3.nodeNew} s and recovery comes at {=ch3.nodeConv} s. The wait is deliberate: evicting every Pod whenever the network hiccups usually costs more than waiting a few minutes. Applications that need faster failover can write a shorter toleration on their own Pods.

Now "controllers down for 60 s, delete 2 Pods". The deletion happens at 20 s but the controllers return only at 70 s. When they come back they don't go through "which events happened in the meantime"; they simply count again: 1 now, 3 wanted, so create 2 at once, and recovery comes {=ch3.pauseConv} s after the action. Looking only at "the current level" and not at "which change was missed" is called **level triggering**, as opposed to edge triggering. It is the reason the whole system tolerates any component restarting at any time; chapter 4 shows how the code achieves it.

Two real details are not drawn in the model. The ReplicaSet controller does not send all its creations at once but in doubling batches like {=ch3.batches} (the example of creating 10), sending the next batch only when the previous one fully succeeded, so that when quota runs out or admission refuses, one request is wasted rather than hundreds; each round handles at most {=ch3.burst}. It also keeps "expectations": having just asked for 3 Pods, it will not create 3 more merely because its cache still shows 0, until it has seen those 3 Pods arrive through the watch.

Limits of the model: each component acts once per second, watches have no delay, and the scheduler picks only "the machine with the fewest Pods". After eviction, the Pods on a dead node stay in Terminating in a real cluster, because no kubelet can confirm they have stopped. A ReplicaSet doesn't care and creates a replacement anyway; a StatefulSet cannot (two Pods may not share one identity) and has to wait for a human or for the node to be explicitly declared shut down. {.take}

## Inside a Controller: Local Cache, Work Queue and Level Triggering {#ch4}

::: strings
toc: Inside a controller
:::

Every controller is built from the same parts: a cache that mirrors objects locally, a deduplicating queue that records only "which object needs a look", and a function that reads the present, computes the gap, writes a little, and backs off and retries on error. {.law}

In the last chapter's model the controller "takes a look" every second. In reality it does not LIST the whole cluster every second; that would flatten the API server. client-go's **informer** solves this. Its first part is the Reflector: on start-up it LISTs everything once, takes the version, and from that version on it WATCHes; if the connection drops it resumes from the last version, and on <code>410 Gone</code> it LISTs again. The Reflector puts every change it receives into a queue called DeltaFIFO; the informer takes changes off that queue, first updates the local cache (an indexed in-memory table called the Indexer), then calls the registered event handlers. All the controllers in one process share one informer: dozens of controllers in <code>kube-controller-manager</code> care about Pods, but only one Pod watch goes to the API server.

The key lies in what the event handler does, or rather does not do. It does not process the event. It only drops the object's key, such as <code>default/web</code>, onto a **work queue**. "Which field changed, and from what to what" is deliberately thrown away. The real work is done by a few worker goroutines: one takes a key off the queue and calls the controller's sync function (called <code>Reconcile</code> in newer frameworks), which reads the object's **full current state** from the local cache, compares it with the objects it manages, writes back to the API server, and returns.

::: diagram dg-informer keys=dg.informer
cap: Figure 4. The pipeline inside a controller. Only the top step reads from the API server; the local cache is there for the sync function to query at any time; changes written back to the API server come round again through the watch (schematic).
aria: Schematic: the Reflector LISTs and WATCHes, changes enter the DeltaFIFO, update the local cache and call handlers, handlers put keys on a deduplicating work queue, and workers run the sync function and write back to the API server
i1: Reflector: LIST, then WATCH
i1s: resumes; on 410 Gone, LIST again
i2: DeltaFIFO
i2s: a queue of changes, ordered per object
i3: local cache + event handlers
i3s: update the cache, enqueue only the key
i4: workqueue
i4s: dedupe; one key to one worker at a time
i5: sync function reconcile(key)
i5s: read, diff, write a little; back off on error
foot: written changes come back through the watch
:::

The work queue has few rules, and each has a purpose. A key already waiting in the queue is queued once, however many more events arrive (deduplication). If an event arrives for a key that a worker is currently processing, the key is marked "dirty" and re-queued when that processing finishes, so one object is never processed by two workers at once, and changes made during processing are never missed. When the sync function returns an error the key is put back "rate-limited": the default limiter takes the slower of two, an exponential back-off per key starting at {=ch4.base} ms and doubling ({=ch4.seq} ms…) up to {=ch4.capS} s, and an overall token bucket of {=ch4.qps} per second with bursts of {=ch4.burst}. After a successful sync, <code>Forget</code> resets that key's failure count to zero.

::: lab ch4-model
model.title: Events in, work queue out: deduplication, one worker per key, and back-off
model.how: Drag "updates to one object" to see events merge; drag "first syncs fail" to watch the back-off double; set "workers" to 2 or 3 and see that one key is still never handled by two workers at once.
ctl.burst: updates to web within 100 ms
ctl.work: time per sync
ctl.fail: web's first syncs fail
ctl.workers: workers
cv.aria: Timeline: the top row is watch events, each middle row is the syncs run by one worker, and the bottom row is the back-off waits after failures
cv.events: watch events
cv.worker: worker {n}
cv.backoff: back-off
cv.x: ms
read.ev: events received
read.rec: syncs run
read.dedup: events merged
read.done: web finally succeeds at
say.clean: {ev} events produce only <em>{rec} syncs</em>: the handler enqueues keys, a key already waiting is not queued twice, and {dedup} events are merged. Every sync reads the latest full state from the cache, so merging loses nothing.
say.fail: {ev} events, <em>{rec} syncs</em>, of which web ran {web}. The waits after each failure are {delays} ms, doubling each time; web finally succeeds at <em>{done} ms</em>, and its failure count is reset.
:::

With the defaults, web is updated 20 times within 100 ms, plus one update each for api and db: {=ch4.events} events in all, which produce only {=ch4.recs} syncs. Web's {=ch4.webRuns} of them are three failures and one success, and {=ch4.dedup} events are merged. Under this limiter, an object that keeps failing waits the full {=ch4.capS} s before each further look once it has failed {=ch4.capN} times; that is why a controller sometimes takes a quarter of an hour to "notice" that an external dependency has been fixed.

Now we can say what level triggering looks like in code. The sync function's only input is a key; there is no "which event happened". It reads the full current state every time, so events that are merged, lost or out of order do no harm, as long as some sync eventually sees the latest state. Many controllers also periodically re-queue every key (a resync): even a change that somehow produced no event will be seen sooner or later. When the controllers in chapter 3's model came back after a minute and converged at once, this is what they relied on.

React also uses the word "reconciliation", for something different. [[how-react-updates-the-dom#ch4|React's reconciliation]] compares two component trees in memory and computes the smallest set of DOM changes in one go. Kubernetes reconciliation compares "goal" with "reality" over and over in a distributed system, one small step at a time. The first is one exact diff; the second is a loop that never ends.

The local cache lags behind the true state, and the design has to accept that. A controller decides on a slightly stale cache and may hit a version conflict when it writes (chapter 2's <code>409</code>); then it only has to report the error, back off and read again next time. So every step a controller takes must be idempotent: running the same sync function twice on the same state must give the same result as running it once. <code>kube-controller-manager</code> and the scheduler both run as several replicas but elect a single leader through a Lease object in the API server; the others stand by. {.take}

## The Scheduler: Filter, Then Score, Then Bind {#ch5}

::: strings
toc: The scheduler: filter and score
:::

The scheduler does one thing: pick a machine for each Pod whose <code>nodeName</code> is empty. It removes the machines that can't take the Pod with a set of filter plugins, ranks the rest with a set of score plugins, and writes the result back to the API server. It goes by the requests each Pod declares, not by how busy the machines really are. {.law}

On to the third leg. <code>kube-scheduler</code> keeps a priority queue of all the Pods that have no machine yet. It takes them one at a time, and each goes through a **scheduling cycle**. The scheduling framework divides the cycle into a series of extension points, each with plugins attached: PreFilter does preparatory work; **Filter** answers, for each machine, "can it go here"; if no machine passes, PostFilter tries **preemption**, looking for lower-priority Pods it could evict to make room; machines that pass go on to **Score**, where every score plugin gives every machine 0 to {=ch5.maxScore} points, and the weighted points are summed; the machine with the highest total wins, with ties broken at random; Reserve then holds the spot in the scheduler's memory, and Permit may make the Pod wait. After that, PreBind and Bind belong to the **binding cycle**, which can run alongside the next Pod's scheduling; by default Bind simply writes a binding to the API server.

::: diagram dg-sched keys=dg.sched
cap: Figure 5. One scheduling cycle. Filtering and scoring run serially, one Pod at a time; binding completes asynchronously and does not hold up the next Pod (schematic).
aria: Schematic: a Pod is taken from the scheduling queue and passes filtering, preemption if nothing fits, scoring, reserve and permit, and finally binding to a node
s1: scheduling queue
s1s: take one unassigned Pod by priority
s2: Filter: can it fit
s2s: resources, taints, affinity, spread
s3: Score: where is it best
s3s: 0–100 per plugin, weighted sum
s4: Reserve / Permit
s4s: hold the spot in memory; may wait
s5: Bind
s5s: write nodeName asynchronously
foot: if nothing fits, PostFilter tries preemption
:::

The usual misunderstanding concerns resources. In the Filter phase, the <code>NodeResourcesFit</code> plugin checks whether the **requests** of all the Pods on a machine, plus the new Pod's requests, would exceed the machine's allocatable capacity. It does not look at actual CPU use in your monitoring. A machine's CPU may be only 5% used, but if the requests declared by its Pods already add up to its capacity, the new Pod won't go there; conversely, a crowd of Pods that declare no requests can cram a machine until it falls over, and the scheduler won't stop them. Requests are your contract with the scheduler, and chapter 6 shows that on the machine they also become a CPU weight in a cgroup.

For scoring, that same plugin has two common strategies. <code>LeastAllocated</code> (the default) gives high scores to machines with much room left: for each resource it computes <code>(allocatable − requested) × 100 / allocatable</code>, then averages the resources by weight; the effect is to spread Pods out. <code>MostAllocated</code> does the opposite and favours machines that are already heavily used; the effect is to pack Pods onto a few machines so that empty ones can be scaled away. Another default plugin, <code>NodeResourcesBalancedAllocation</code>, wants CPU and memory to be used in similar proportions, so that one machine doesn't end up with CPU full and memory largely empty: with two resources its score is 100 times (1 minus the standard deviation of the two usage fractions). Containers that declare no requests at all are scored as if they asked for {=ch5.nzCpu}m CPU and {=ch5.nzMem} MiB of memory, so that they don't look weightless and all pile onto one machine; for filtering they still count as 0.

::: lab ch5-model
model.title: Four machines, one scheduler: filtering, scoring and packing
model.how: Drag the Pod's CPU and memory requests and "how many to place", and switch between the two scoring strategies. The table shows the scores for "the next Pod"; tick "tolerate the batch taint" to open up node-c, and tick "no requests" to see filtering stop working.
ctl.cpu: CPU request
ctl.mem: memory request
ctl.n: Pods to place, in turn
ctl.strat: scoring
strat.least: spread: LeastAllocated
strat.most: pack: MostAllocated
ctl.tol: tolerate the batch taint
ctl.noreq: no requests
cv.aria: Each machine's CPU and memory requests as a share of capacity; grey is the existing load, gold the newly placed Pods, red any excess over allocatable
cv.taint: taint: batch
tbl.cap: Filter result and scores of the next Pod on each machine
tbl.node: machine
tbl.filter: filter
tbl.fit: resources
tbl.bal: balance
tbl.total: total
why.taint: taint not tolerated
why.cpu: not enough CPU
why.mem: not enough memory
read.placed: placed
read.pending: Pending
read.nodes: machines used
read.next: next one goes to
say.placed: Placed in order on <em>{seq}</em>, using {nodes} machines. The next Pod would go to <em>{next}</em>.
say.pending: Placement order <em>{seq}</em>: {pending} Pods passed no machine's filter. In a real cluster they would sit in Pending, with an event like "0/4 nodes are available: Insufficient cpu".
say.noreq: With no requests, filtering counts each Pod as 0 and every machine fits; scoring uses the default non-zero values and places them on <em>{seq}</em>. The scheduler never sees the machines' real load.
:::

The default 4 Pods (500m CPU and 1 GiB each) land in turn on {=ch5.leastSeq} under LeastAllocated: node-b starts emptiest and takes two, and only when its share of free room has fallen to about node-a's does the third go to node-a. Switch to MostAllocated and the order becomes {=ch5.mostSeq}: node-d, already the fullest, is filled first until it cannot take more. node-c is a big empty machine, but it carries the taint <code>dedicated=batch:NoSchedule</code>, and only Pods that declare a matching toleration may go there. Raise the requests to 1000m and 2 GiB and place 8, and {=ch5.bigPending} Pods have nowhere to go.

Two real details. First, in a large cluster the scheduler does not score every machine: once it has found enough feasible machines (a share that adapts to cluster size, but at least about a hundred machines) it stops filtering, trading a little optimality for speed. Second, "scheduling" here only decides which machine a Pod lands on; which thread gets a CPU next on that machine is the Linux kernel scheduler's business, which another essay in this series takes apart.

Limits of the model: it implements resource filtering, one taint, and two score plugins (resources and balance) with weight 1 each. The real default configuration also has node affinity, inter-Pod affinity and anti-affinity, topology spread constraints, image locality and more, and gives the taint and affinity plugins higher weights. On a tie the model takes the first by name; the real scheduler picks at random. {.take}

## The Kubelet: Turning Pods into Processes, and Evicting Them {#ch6}

::: strings
toc: The kubelet and resources
:::

The kubelet is the component on each machine that actually starts and stops containers: it translates the Pods assigned to it into calls to the container runtime, uses probes to judge whether containers are healthy, writes requests and limits into cgroups, and when the machine runs short it picks Pods to evict. {.law}

The relay reaches its fourth leg. The kubelet's main loop is called <code>syncLoop</code>, and it waits on four kinds of input at once: Pod changes from the API server (plus static Pod files in a local directory); container state changes reported by the PLEG (Pod lifecycle event generator), which in its classic form relists the runtime once a second and in newer versions can use events pushed by the runtime instead; probe results; and periodic housekeeping and resync ticks. Whatever the input, everything flows into one function, <code>syncPod</code>, which compares what the Pod should look like with what the runtime actually has and works out the actions to take. It is another control loop, with machine processes in place of API records.

The actions go through the **CRI** (Container Runtime Interface, a set of gRPC calls) to containerd or CRI-O. A Pod first needs a "sandbox": the runtime starts a pause container that does almost nothing except hold the Pod's network namespace, and a CNI plugin connects that namespace with a veth virtual cable and assigns an IP (veth pairs and bridges are in [[how-containers-isolate-a-process#ch5|Container networking]]). Then each container in the Pod joins that network namespace, with its own process and mount namespaces ([[how-containers-isolate-a-process#ch4|Namespaces]]). That is why containers in one Pod can reach each other on <code>localhost</code>.

::: diagram dg-kubelet keys=dg.kubelet
cap: Figure 6. The kubelet's syncLoop. Four kinds of input feed one loop, whose syncPod asks the runtime through the CRI to create the sandbox and containers; at the bottom it is still namespaces and cgroups (schematic).
aria: Schematic: Pod changes, PLEG, probe results and timers feed the syncLoop; syncPod calls containerd or CRI-O through the CRI, and runc creates namespaces and cgroups
k1: Pod changes
k1s: API server, static files
k2: PLEG
k2s: a container changed
k3: probe results
k3s: liveness, readiness
k4: timers
k4s: housekeeping, resync
k5: syncLoop → syncPod
k5s: what it should be vs what it is
k6: CRI: containerd / CRI-O
k6s: sandbox first, then containers
k7: runc: namespaces + cgroups
k7s: no different from any container
foot: another control loop, over processes
:::

There are three kinds of probe, and they are easy to confuse. When a **liveness probe** fails, the kubelet kills the container and restarts it according to the restart policy. When a **readiness probe** fails, the container is not restarted; the Pod is only marked unready, and chapter 8's EndpointSlice drops it from the Service's backends. A **startup probe** holds off the other two until it succeeds, giving slow-starting programs time. When a container keeps exiting, the kubelet waits with a back-off that doubles roughly like {=ch6.backoff} s, capped at {=ch6.backoffMax} s, and resets after the container has run cleanly for {=ch6.reset} minutes. The <code>CrashLoopBackOff</code> you see in <code>kubectl get pods</code> is not a state of its own; it is just the reason the container is "waiting for its next restart".

Stopping a container has its own procedure. The kubelet has the runtime send <code>SIGTERM</code> to the container's process 1, waits <code>terminationGracePeriodSeconds</code> (default {=ch6.grace} s), and if it still hasn't exited, sends <code>SIGKILL</code>. If the container's process 1 is a shell that doesn't forward signals, the <code>SIGTERM</code> is swallowed and every Pod stop wastes 30 seconds (why this happens is in [[how-containers-isolate-a-process#ch9|PID 1 in a container]]).

Now resources. Each container may declare <code>requests</code> and <code>limits</code>. The kubelet and runtime translate them into cgroup v2 settings. CPU requests become <code>cpu.weight</code>, a relative share when CPUs are contended, which limits nothing the rest of the time. CPU limits become a quota in <code>cpu.max</code>; once a period's quota is used the container is throttled, even with idle cores on the machine (why throttling causes latency spikes is in [[how-containers-isolate-a-process#ch6|cgroups v2 CPU throttling]]). Memory limits become <code>memory.max</code>; exceed it and the kernel's OOM killer kills the process, exit code 137 (see [[how-containers-isolate-a-process#ch7|cgroups v2 memory and OOM]]).

Depending on how requests and limits are written, every Pod falls into one of three **QoS classes**, which decides who suffers first when memory runs short. The kubelet sets each container process's <code>oom_score_adj</code>: Guaranteed gets {=ch6.oomG} and is almost never picked by the kernel; BestEffort gets {=ch6.oomB} and is picked first; Burstable sits in between, computed from "memory request as a share of the machine's memory", so a larger request is safer. For example, requesting 1 GiB on a 16 GiB machine gives {=ch6.oomEx}.

::: diagram dg-qos keys=dg.qos
cap: Figure 7. The three QoS classes and their oom_score_adj. The larger the number, the sooner the kernel kills the process when memory runs out; the kubelet's own evictions follow roughly the same order (values follow the kubelet rules as the author knows them).
aria: Schematic: the Guaranteed, Burstable and BestEffort classes, each with its condition and its oom_score_adj value
q1: Guaranteed
q1n: -997
q1s: every container: requests = limits
q2: Burstable
q2n: 2 … 999
q2s: at least one request, but not the above
q3: BestEffort
q3n: 1000
q3s: nothing declared
foot: lower rows die first when memory is tight
:::

A kernel OOM kill and a kubelet eviction are different things. The first happens when a single container exceeds its own memory limit or the whole machine truly runs out: the container is killed and restarted by the kubelet, and the Pod stays the same Pod. The second is the kubelet acting on its own: it watches the machine's available memory, disk and inodes, and when one falls below a threshold (available memory below about 100 MiB by default, for example) it picks Pods to evict, preferring those whose usage most exceeds their requests and those with low priority. An evicted Pod goes to <code>Failed</code> with the reason <code>Evicted</code>; it does not come back to life in place. Instead the ReplicaSet controller from chapter 3 notices one is missing and creates a new one, which the scheduler places elsewhere.

Limits of the model: this chapter has no hands-on lab; the back-off sequence and the <code>oom_score_adj</code> formula are computed from the kubelet rules as the author knows them. Newer versions are adjusting the default crash-restart back-off (see chapter 10), so check the numbers for the version you run. {.take}

## Rolling Updates: the Arithmetic of maxSurge and maxUnavailable {#ch7}

::: strings
toc: Rolling-update arithmetic
:::

When you change the Pod template, the Deployment does not modify old Pods. It creates a new ReplicaSet and moves replicas from old to new a little at a time, between two hard limits: the total never above replicas + maxSurge, the available count never below replicas − maxUnavailable. {.law}

You change the image from <code>web:1.0</code> to <code>web:1.1</code> and apply again. The Deployment controller hashes the new template, finds no matching ReplicaSet, and creates one with 0 replicas; the old ReplicaSet is still there with 10. From then on, every step only adjusts the two ReplicaSets' <code>replicas</code> fields; the Pods are actually created and deleted by the same ReplicaSet controller you watched in chapter 3's lab. Rollback is no mystery either: rolling back to the previous version means making the previous version's ReplicaSet the "new" one again and rolling once more. A Deployment keeps the last 10 old ReplicaSets by default for exactly this reason.

Each limit is set by one parameter, written either as an absolute number or as a percentage, both 25% by default. The conversion has an easily missed detail: **maxSurge rounds up, maxUnavailable rounds down**. So with 10 replicas and the default 25%, you may have {=ch7.surge} extra (2.5 rounded up to 3) and at most {=ch7.unav} unavailable (2.5 rounded down to 2); throughout the rollout the total never exceeds {=ch7.peak} Pods and availability never drops below {=ch7.min}. With only 3 replicas the two numbers are {=ch7.r3}: one new Pod is added at a time, and not one old Pod may be deleted first, slower but never below capacity. The two parameters may not both be 0: then nothing could be added and nothing removed, and the rollout could never move, so API validation rejects it outright; the controller code also keeps a safeguard that treats unavailable as 1 if both come out as 0.

On each sync the controller does two things in a fixed order. First it scales up the new one: if the replicas of all the ReplicaSets add up to less than <code>replicas + maxSurge</code>, it raises the new ReplicaSet up to that ceiling (but not past the target count); if this step changed anything, the sync ends there. If not, it scales down the old: how far depends on "total Pods across both ReplicaSets − minimum available", minus the new ReplicaSet's Pods that are **not yet ready**. That last subtraction is the key to the whole algorithm, and the lab below shows what it does.

::: lab ch7-model
model.title: Rolling-update simulator: moving replicas between two ReplicaSets
model.how: Drag the replica count, maxSurge and maxUnavailable, and watch blue (old, available) in the bars give way to green (new, available); gold is new Pods created but not yet ready. Tick "new version never starts" and see where the update stops.
ctl.r: replicas
ctl.s: maxSurge
ctl.u: maxUnavailable
ctl.ready: new Pod ready after
ctl.broken: new version never starts
cv.aria: One bar per second; from the bottom up, old available, new available and new not-ready Pods; the dashed violet line is the total ceiling and the dashed red line the availability floor
cv.x: time (s)
cv.y: Pods
cv.old: old, available
cv.new: new, available
cv.pending: new, not ready
cv.max: ceiling {v}
cv.min: floor {v}
read.fp: surge / unavailable, resolved
read.peak: most at once
read.min: fewest available
read.done: finished at
read.stuck: stuck
say.done: Resolved to at most {surge} extra and at most {unav} missing: the total never went above {max}, availability never below {floor}. The controller changed replica counts {steps} times and finished at <em>{done} s</em>.
say.stuck: The new Pods never become ready, so the algorithm stops at {old} old and {nw} new. The old ones can't shrink further because the new ones aren't available yet, and shrinking would fall below {floor}. The old version keeps the service up, <em>no outage</em>; but it won't roll itself back either.
say.zero: Both percentages are 0: the API would reject this Deployment. The model applies the controller's safeguard and treats unavailable as 1, so it removes one old Pod and then adds one new at a time, finishing at <em>{done} s</em>.
:::

With the defaults (10 replicas, 25%/25%, new Pods ready in 10 s), the controller first raises the new ReplicaSet to 3 in one go, bringing the total to 13; then cuts the old one by 2, so availability drops to 8; then raises the new one by another 2, back to 13. Now the old one can't shrink: the 5 new Pods aren't ready, and shrinking would fall below 8. Only when the first new Pods become ready does the old one shrink further and the new one grow, alternating like this until the rollout finishes at {=ch7.done} s.

Tick "new version never starts" and the update stops at {=ch7.stuckOld} old and {=ch7.stuckNew} new, with availability exactly at the floor of 8, and then nothing moves. That is the subtraction at work: while new Pods are not ready, old Pods are not removed. The service is not interrupted and the broken version takes no traffic. After <code>progressDeadlineSeconds</code> (default {=ch7.deadline} s) the Deployment marks its <code>Progressing</code> condition False with the reason <code>ProgressDeadlineExceeded</code>, but it does not roll back on its own; a person or an outside tool has to run <code>kubectl rollout undo</code>.

This protection depends entirely on what "ready" means. If a container has no readiness probe, it counts as ready the moment its process starts; a new version that answers every request with a 500 is then treated as healthy and takes all the traffic within tens of seconds. <code>minReadySeconds</code> can require a new Pod to stay ready for a while before it counts as "available".

Limits of the model: it syncs once per second (the real controller is driven by events), ReplicaSet controllers create and delete instantly, and an old Pod is unavailable the moment it is deleted, ignoring chapter 6's graceful termination. Pausing, changing the replica count mid-rollout and several old ReplicaSets at once are not modelled. {.take}

## Services: How an IP That Exists Nowhere Spreads Traffic {#ch8}

::: strings
toc: Services and kube-proxy
:::

A Service's ClusterIP belongs to no real network interface. On every machine kube-proxy writes forwarding rules from the EndpointSlices, so that each new connection to the virtual IP is rewritten at random to the IP of one ready Pod. Load balancing happens when a connection opens, not per request. {.law}

Pods die, get replaced and move to other machines, and their IPs change every time, so clients cannot remember Pod IPs. A Service gives a group of Pods a fixed name and a fixed virtual IP. You create <code>Service web</code> with the selector <code>app: web</code>; the API server hands it a ClusterIP from a dedicated range, say <code>10.96.0.10</code>; and the cluster's DNS (usually CoreDNS) resolves <code>web.default.svc.cluster.local</code> to that IP.

In iptables and nftables modes that IP is bound to no interface, and pinging it gets no reply. It works because a set of rules is waiting for it on every machine. The EndpointSlice controller watches Services and Pods and writes the IPs and ports of the Pods whose labels match into EndpointSlice objects, marking whether each is **ready** (at most {=ch8.slice} endpoints per slice by default, so a change to one Pod rewrites only one slice). kube-proxy on every machine watches the EndpointSlices and translates only the ready endpoints into rules in that machine's kernel.

::: diagram dg-service keys=dg.service
cap: Figure 8. The path of a connection to a ClusterIP in iptables mode. Every machine has its own copy of the rules; the first packet decides which Pod, and connection tracking remembers it for the rest (schematic).
aria: Schematic: a client Pod connects to the ClusterIP and passes the KUBE-SERVICES, KUBE-SVC and KUBE-SEP chains, which rewrite it to one backend Pod's IP
v1: client Pod
v1s: connects to web:80; DNS gives 10.96.0.10
v2: KUBE-SERVICES
v2s: matches the virtual 10.96.0.10:80
v3: KUBE-SVC-WEB
v3s: picks one backend chain by chance
v4: KUBE-SEP-n: DNAT
v4s: destination becomes Pod IP:8080
v5: backend Pod
v5s: one IP per Pod; CNI links the machines
foot: first packet picks; conntrack remembers
:::

In the common iptables mode each Service has a chain with one rule per backend. To pick n backends with equal probability the rules use a small trick: rule 1 matches with probability 1/n; if it doesn't, rule 2 matches with probability 1/(n−1); and so on, with the last rule matching unconditionally. With 3 backends the three rules have probabilities {=ch8.chain3}. The second backend's chance is (1 − 1/3) × 1/2 = 1/3, and the third's is (2/3) × (1/2) × 1 = 1/3, an exactly even split. The newer nftables mode takes a random number modulo n and looks it up in a map; IPVS mode uses the kernel's own load balancer and can do strict round robin.

::: lab ch8-model
model.title: 12,000 requests, one Service: rules, randomness and long connections
model.how: Drag the number of backend Pods and watch the rules get rewritten; tick "pod-3 not ready" to see it dropped; switch between the three kube-proxy modes; finally switch the connections to "4 long connections" and watch per-request balancing fail.
ctl.n: backend Pods
ctl.mode: mode
ctl.conn: connections
conn.short: a new connection per request
conn.long: 4 long connections (gRPC)
ctl.nr: pod-3 not ready
rules.aria: The forwarding rules kube-proxy writes in the current mode (simplified)
cv.aria: Requests received by each backend Pod; the dashed line is each Pod's share under an even split
cv.ideal: even share
cv.nr: not ready
read.eps: endpoints / Pods
read.ideal: even share
read.max: busiest Pod's share
read.ratio: busiest / quietest
say.short: Every request is a new connection, so the dice are rolled every time: the {n} endpoints each get close to {ideal}, the busiest <em>{max}</em>, and the differences are just random noise.
say.long: With only {conns} long connections the dice are rolled just {conns} times, when they open, and every request follows its connection: the busiest Pod gets <em>{max}</em>, where an even split would be {ideal}.
:::

With a new connection per request, all three modes spread the 12,000 requests evenly: iptables and nftables with some random wobble, IPVS round robin exactly. Switch to 4 long connections and everything changes: in iptables mode the busiest Pod gets {=ch8.longMax}% of the requests, and in nftables mode this seed leaves one Pod with no requests at all. The reason is that kube-proxy works at layer 4: it chooses only on a connection's first packet, after which the kernel's connection tracking (conntrack) sends every packet of that connection to the same Pod. HTTP/2 and gRPC carry many requests over a few long connections, so on Kubernetes they often need client-side load balancing or a proxy that balances per request. Compare [[how-nginx-handles-ten-thousand-connections#ch6|Nginx's smooth weighted round robin]]: Nginx rotates deterministically per request at layer 7; kube-proxy picks at random per connection at layer 4.

Where the rules come from and how Pod IPs are reachable are separate matters. The Kubernetes network model specifies only the outcome: every Pod has an IP, and any Pod can reach any other Pod's IP directly without address translation. How that is done is left to the CNI plugin: a [[how-containers-isolate-a-process#ch5|bridge]] plus routes on each machine, a tunnel such as VXLAN, or eBPF programs; some CNIs (Cilium, for example) can use eBPF to replace kube-proxy entirely.

Limits of the model: it simulates one Service, one request pattern and one fixed random seed, with "long connections" fixed at 4. It does not model session affinity, topology-aware routing, or the few seconds in which connections are cut while a Pod terminates, which is behind many "occasional errors during a rolling update". iptables rules are matched linearly, so with very many Services and endpoints rewriting them gets slow, one of the reasons the nftables and IPVS modes exist. {.take}

## Extending It: a CRD Plus an Operator Is Just One More Control Loop {#ch9}

::: strings
toc: CRDs and operators
:::

Kubernetes' built-in features have no special privileges: whatever the Deployment controller can do, a controller you write can do too. Register a new object type, write a loop that watches it, compares, and writes back status, and you have put new operational knowledge into the cluster. {.law}

By now you have met several control loops: the ReplicaSet, node lifecycle, Deployment and EndpointSlice controllers, and the scheduler and the kubelet. All have the same shape: read the goal, read reality, write a little. <code>kube-controller-manager</code> holds dozens of such loops, and there is nothing special about them: they all use the public API and the same informers and work queues.

A **CustomResourceDefinition (CRD)** lets you register a new object type, say <code>kind: PostgresCluster</code>. Once registered, the API server treats it just like a Deployment: stores it in etcd, gives it a <code>resourceVersion</code>, lets you watch it, validates it with an OpenAPI schema and CEL expressions, authorizes it with RBAC, and <code>kubectl get postgresclusters</code> works straight away. But the API server only stores; it does not act. Without a controller, such an object is just a record in a database.

::: diagram dg-operator keys=dg.operator
cap: Figure 9. An operator's loop has the same shape as chapter 4's controller: the object is a type you defined, and "write a little" is your domain knowledge (schematic).
aria: Schematic: an operator reads a custom resource's spec through a watch, compares it with reality, creates child objects or calls external systems, and writes back status
o1: kind: PostgresCluster
o1s: spec: 3 instances, version 16, daily backup
o2: the operator's informer + queue
o2s: the same parts as built-in controllers
o3: Reconcile: compare and act
o3s: StatefulSet, Service, failover, backup
o4: status + observedGeneration
o4s: what it saw, which version it handled
foot: the next change comes back through the watch
:::

The word **operator** was coined by CoreOS in 2016 for exactly this: "a CRD plus a controller that understands this kind of software". A database operator's sync function reads the <code>PostgresCluster</code>'s <code>spec</code>, makes sure the matching StatefulSet, Services and secrets exist, checks the primary's health, promotes a replica when needed, triggers backups on schedule, and writes what it observed into <code>status</code>. The steps in a human runbook become a loop that never stops. The usual frameworks (controller-runtime and kubebuilder, built on it) let you write a single <code>Reconcile(request) → (result, error)</code> function; returning an error puts you into chapter 4's exponential back-off, and the informers, cache, work queue and leader election are all provided by the framework.

When you write an operator, the properties of chapters 3 and 4 turn from "features of the system" into "rules you must follow". The sync function must be idempotent, because the same key may be processed again at any time. It must be level-triggered, looking only at the current state and never relying on "which event just arrived". Child objects need <code>ownerReferences</code>, so that when the parent is deleted the garbage collector deletes them in cascade; when you need to clean up before deletion (say, delete a cloud disk), a finalizer holds the deletion until the cleanup is done. Writing <code>observedGeneration</code> into <code>status</code> tells everyone which version of the <code>spec</code> you have handled.

Among the built-in controllers, one really does proportional control: the Horizontal Pod Autoscaler (HPA). It reads metrics periodically and computes <code>desired replicas = ⌈current replicas × current metric / target metric⌉</code>: with 4 replicas, average CPU at 90% and a target of 60%, it scales to 6. When the metric is within 10% of the target it does nothing, to avoid flapping. That is the proportional term of [[pid-control#step1|PID control]] with a dead band. The HPA changes the Deployment's <code>replicas</code>, and then the relay from chapter 3's lab takes over once more.

Limits of the model: this chapter reuses chapter 3's model rather than adding a lab. Besides CRDs there is a second way to extend the API, aggregated API servers, which is not covered here. Operators vary widely in quality, and "there is an operator" does not mean "it is safe to run a stateful service on it". {.take}

## Where the Frontier Is (as of Mid-2026) {#ch10}

::: strings
toc: Where the frontier is
:::

The control loop at the core has not changed in ten years. What has changed is what it manages: Pods have become more flexible, devices such as GPUs have a proper allocation API, ingress traffic has a new API, and cloud vendors keep raising the size of a single cluster. {.law}

Every item below is dated and labelled by the kind of source; the version numbers and dates are written from memory, and <code>BRIEF.md</code> lists them for checking.

### Established {#h.est .sub3}

- <span class="tag h">Established</span> **Native sidecar containers**: a container in <code>initContainers</code> with <code>restartPolicy: Always</code> starts before the main containers and stops only after they exit, finally giving log shippers and service-mesh proxies proper semantics. On by default since v1.29, generally available in v1.33 (April 2025). {#e1}
- <span class="tag h">Established</span> **Dynamic Resource Allocation (DRA)**: an API for devices such as GPUs and FPGAs that works like storage volumes, "claim first, then allocate", so the scheduler can filter on device attributes rather than just count GPUs. Its core API went GA in v1.34 (August 2025). {#e2}
- <span class="tag h">Established</span> **nftables mode for kube-proxy**: nftables map lookups instead of iptables' linear rule chains, so rules for large Services update faster; GA in v1.33. iptables mode remains the Linux default, and IPVS mode was later marked deprecated. {#e3}
- <span class="tag h">Established</span> **Gateway API**: v1.0 released in October 2023; a set of objects such as Gateway and HTTPRoute replaces the limited Ingress, shipped as separate CRDs and implemented by many gateways. The Ingress API itself is frozen and gets no new features. {#e4}
- <span class="tag h">Established</span> **Upstream guidance on single-cluster size**: no more than {=ch10.nodes} nodes, {=ch10.pods} Pods and {=ch10.ctrs} containers, and no more than {=ch10.ppn} Pods per node (the "Considerations for large clusters" page). These are tested ranges, not hard limits. {#e5}
- <span class="tag h">Established</span> **In-place Pod resize**: change a running container's requests and limits without recreating the Pod; the kubelet adjusts the cgroup. Introduced as alpha in v1.27, beta and on by default in v1.33, GA in v1.35 (December 2025). For resource changes, chapter 7's path of "new ReplicaSet, roll again" is no longer the only option. {#e6}

### Demonstrated {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **Tuning the crash-restart back-off**: chapter 6's back-off, starting at 10 s and doubling to a 5-minute cap, is the subject of a KEP (number 4603) that is trying shorter defaults and a configurable cap behind feature gates, so that briefly failing containers recover sooner. {#d1}
- <span class="tag m">Demonstrated</span> **Queueing for batch and AI training**: subprojects such as Kueue and JobSet add quotas and queueing on top of the scheduler, so that a whole group of Pods either starts together or waits together, making up for the default scheduler looking at one Pod at a time. {#d2}

### Specs, plans and claims {#h.claim .sub3}

- <span class="tag l">Claimed</span> **Vendors' very large clusters**: in November 2024 Google announced GKE support for 65,000-node clusters, in part by replacing etcd with a Spanner-based store; in July 2025 AWS announced EKS support for clusters of up to 100,000 nodes. These come from vendors re-engineering the control plane in managed environments; with the open-source defaults, the limits in the item above still apply. {#c1}
- <span class="tag l">Claimed</span> **What breaks first as clusters grow**: community and vendor experience broadly agree that the control plane gives out before the nodes do: LIST requests over huge collections blowing up API server memory, the fan-out of enormous numbers of watches, etcd's database size and single large objects, churning EndpointSlices. API Priority and Fairness, continuing work on the watch cache, and paginated LISTs all target these problems. {#c2}
- <span class="tag l">Claimed</span> **Retirement of community ingress-nginx**: in November 2025 Kubernetes SIG Network announced that the community-maintained ingress-nginx controller would stop being maintained around March 2026, recommending a move to a Gateway API implementation. Check the project's announcement for the exact timetable. {#c3}

The models and statements on this page follow v1.34; the versions and dates above are written from the author's knowledge as of mid-2026, so check the Kubernetes release notes and KEP pages before relying on them. {.take}

## To Finish: Three Questions When Something Breaks {#ch11}

::: strings
toc: Three questions first
:::

You don't need to memorise every controller's name. When something in a cluster looks wrong, ask three questions along the relay and you will usually find the leg where it stopped. {.law}

{.qs}
- **Is the Pod stuck in Pending? Then the scheduler's leg never handed over.** The events at the bottom of <code>kubectl describe pod</code> will say something like "0/4 nodes are available: 1 node(s) had untolerated taint, 3 Insufficient cpu". Go through chapter 5: are the requests larger than any machine's allocatable capacity, is a toleration for some taint missing, is a node selector or affinity rule wrong, is a volume still unbound? {#q1}
- **Is the Pod restarting over and over (CrashLoopBackOff)? Then it is the kubelet's leg.** Read <code>kubectl logs --previous</code> for the output before the last crash, then <code>Last State</code> in <code>describe</code>: <code>OOMKilled</code> with exit code 137 means the memory limit is too small or the program really is leaking (chapter 6); if a liveness probe keeps killing a slow-starting program, give it a startup probe. Also tell "container restarted" from "Pod replaced": in the first, RESTARTS climbs and the name stays; in the second, eviction or node failure, the name changes (the two cases in chapter 3's lab). {#q2}
- **Are the Pods running but traffic isn't arriving? Look at the EndpointSlice leg.** Run <code>kubectl get endpointslices -l kubernetes.io/service-name=web</code>. If there are no endpoints, the Service's selector most likely doesn't match the Pods' labels; endpoints present with <code>ready</code> false mean readiness probes keep failing; if endpoints are ready but connections fail, check whether <code>port</code> and <code>targetPort</code> are swapped. If the load is clearly uneven, think of long connections (chapter 8). If an update is stuck, <code>kubectl rollout status</code> shows whether new Pods are failing to become ready (chapter 7). {#q3}

In one sentence: Kubernetes keeps a cluster the way you declared it not with one clever brain, but with **a table that records only goals, a store that versions every change and pushes it out, and a crowd of small loops that look at the present and keep no history**. Every "how did it fix itself" and every "why won't it move" lands on one leg of this relay. {#sum .sum}

Further reading: [[how-containers-isolate-a-process]] (what the containers in a Pod really are inside the kernel), [[how-nginx-handles-ten-thousand-connections]] (another kind of load balancing), [[distributed-systems]] (the majority replication behind etcd). The Kafka and SQLite essays this series is writing approach "storing state reliably" from two other directions. {#links}

::: footer
**Sources.** Design and defaults follow **Kubernetes v1.34** (released August 2025), written by the author from its own knowledge and not checked line by line against the source at that tag: the API server and watch cache (<code>staging/src/k8s.io/apiserver</code>); informers, the Reflector, DeltaFIFO and work queues (<code>staging/src/k8s.io/client-go/tools/cache</code>, <code>client-go/util/workqueue</code>); the ReplicaSet and Deployment controllers (<code>pkg/controller/replicaset</code>, the rolling-update logic in <code>pkg/controller/deployment</code>); the node lifecycle controller (<code>pkg/controller/nodelifecycle</code>); the scheduling framework and default plugins (<code>pkg/scheduler/framework</code>); the kubelet's syncLoop, PLEG and QoS (<code>pkg/kubelet</code>); kube-proxy (<code>pkg/proxy</code>). Also the concept documentation on kubernetes.io, the API conventions in kubernetes/community, the KEPs in kubernetes/enhancements, Verma et al. (EuroSys 2015) on Borg, and Burns et al. (ACM Queue 2016), "Borg, Omega, and Kubernetes". Every item still to be checked is listed in <code>BRIEF.md</code> in this page's directory.

**Models.** The five labs run deterministic scripts in <code>models.js</code> and connect to no real cluster: the small cluster's control loops follow the ReplicaSet difference and the node lifecycle controller's timeouts; the work queue follows client-go's deduplication and rate-limiting semantics; the scheduler implements resource filtering, taints and the formulas of two score plugins; the rolling update follows the Deployment controller's order of scaling up the new and then down the old; the Service assigns connections by the iptables probability chain, nftables modulo and IPVS round robin. Timing parameters such as container start-up time are the model's assumptions. <code>tests/models.cjs</code> re-derives every number in the text from the models. This essay was written by an AI (Claude).
:::
