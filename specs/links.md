# Written relations between concepts

A relation in the atlas has a type, a label and a reason. The reason explains a passage of the page it was imported from; it does not tell a reader on the other page why to go there. A written relation adds that: one sentence for each end.

## Source

`atlas/graph/links/<package>.json`, one file per package, read by `scripts/lib/links.cjs`:

```json
{ "schema": 1, "package": "pilot", "links": [
  { "edge": "eigen:pagerank", "show": "used",
    "say": { "from": { "zh": "…", "en": "…" }, "to": { "zh": "…", "en": "…" } },
    "at": { "to": "step3" } } ] }
```

- `edge`: `<from id>:<to id>` of an atlas relation. A relation the atlas lacks also has `"new": { "type", "label": { "zh", "en" } }`, where the type is one of `atlas/graph/types.json`.
- `show`: `first` (`to` can't be followed without `from`), `used` (`from` is used in `to`), `uses` (the reverse: `from` uses `to`, for a relation the atlas stores the other way round), `same` (the same idea in another subject), `contrast` (easily confused, or opposite).
- `say.from` is read on the page of `from`, `say.to` on the page of `to`. "There" is always the linked page, "here" the page the reader is on.
- `at`: another chapter of the concept's own page, when its own anchor isn't the best place.

`direction.json` lists, under `"uses"`, relations whose direction was checked and is the reverse, before anyone has written their sentences.

## Rules the build enforces

At most 60 Chinese characters or 170 English ones; plain text; no bare chapter number; no relation in two packages; every id and anchor exists; `new` only when the atlas lacks the relation. A relation without English is left out and listed, and `--check` fails, so it can't be released.

Not enforced, so check it by reading: while a page still has two editions, a sentence that points to it says only what is true of both (its question, what can be changed), not what one of them draws. When a concept moves to another page, read the sentences that point to it again.

## What a reader sees

| `show` | on the page of `to` | on the page of `from` |
|---|---|---|
| `first` | 先看懂这个 / Start with this | 接着可以看 / Where this leads |
| `used` | 这里用到了 / Used here | 用在哪里 / Where it is used |
| `same` | 同一个道理 / Same idea | the same |
| `contrast` | 对比着看 / Compare with | the same |

A relation without a written sentence takes its word from its type (foundation: first, application: used, representation: same) and shows its reason. A connection says only 也有关系 / Also related.

- Atlas (`atlas/app.js`): the relations of a concept in groups in the order of `WORDS`, written ones first, the sentence visible without a click; more than six in a group fold after five.
- What the reader opened ("Why this connection?", "more") stays open for the concept last touched, also when the language menu loads the
  other language's page: the tab keeps it in `sessionStorage` (`atlas-open`), nothing goes into the address.
- Galaxy (`atlas/galaxy/app.mjs`): the same words and order. The atlas reason stays under "Why this connection?".
- A reason that begins with a chapter number gets the title of its page in front at build time (`placedReason`), because the same reason is read from both concepts.

Test: `node tests/links.cjs`.
