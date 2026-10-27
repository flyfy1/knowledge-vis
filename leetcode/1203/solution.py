from collections import deque


class Solution:
    def sortItems(self, n: int, m: int, group: list[int], beforeItems: list[list[int]]) -> list[int]:
        # Give every ungrouped item its own group so every item belongs to one block.
        group = group[:]
        for item in range(n):
            if group[item] == -1:
                group[item] = m
                m += 1

        item_graph = [[] for _ in range(n)]
        item_indegree = [0] * n
        group_graph = [[] for _ in range(m)]
        group_indegree = [0] * m
        for item in range(n):
            for previous in beforeItems[item]:
                item_graph[previous].append(item)
                item_indegree[item] += 1
                if group[previous] != group[item]:
                    group_graph[group[previous]].append(group[item])
                    group_indegree[group[item]] += 1

        def topo(nodes, graph, indegree):
            allowed = set(nodes)
            queue = deque(node for node in nodes if indegree[node] == 0)
            order = []
            while queue:
                node = queue.popleft()
                order.append(node)
                for nxt in graph[node]:
                    indegree[nxt] -= 1
                    if nxt in allowed and indegree[nxt] == 0:
                        queue.append(nxt)
            return order if len(order) == len(nodes) else []

        group_order = topo(list(range(m)), group_graph, group_indegree)
        if not group_order:
            return []
        members = [[] for _ in range(m)]
        for item, owner in enumerate(group):
            members[owner].append(item)
        answer = []
        for owner in group_order:
            order = topo(members[owner], item_graph, item_indegree)
            if len(order) != len(members[owner]):
                return []
            answer.extend(order)
        return answer
