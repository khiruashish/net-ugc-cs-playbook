# Graph algorithms

BFS, DFS, Dijkstra, Bellman-Ford, spanning trees, maximum flow

## Start

### The idea in one minute

A stone falls into water and rings spread evenly: breadth-first. You walk one path to its end before trying another: depth-first. Most graph algorithms begin with one of these.

### Words you need first

| Word | Meaning |
|---|---|
| **Visit** | come to a node for the first time |
| **Relax** | improve a distance if a shorter way is found |
| **Capacity** | the most an edge can carry |
| **Flow** | what it carries |
| **Cut** | edges that separate start and end |

### The whole picture

```mermaid
flowchart TD
R["Which algorithm?"]
R --> A0["Fewest edges - BFS"]
R --> A1["Cycles or order - DFS"]
R --> A2["Cheapest path - Dijkstra or Bellman-Ford"]
R --> A3["Join all cheaply - Prim or Kruskal"]
R --> A4["Most flow - Ford-Fulkerson"]
```

### Breadth-first search

Visit all neighbours first, then their neighbours. Uses a queue. Time O(V + E).

**Advantages**

- Shortest path when all edges count equally

**Disadvantages and limits**

- Needs memory for a whole ring

**Where it is used**

- Friend suggestions, broadcasting

### Depth-first search

Go as deep as possible, then come back. Uses a stack or recursion. Time O(V + E).

**Advantages**

- Little memory

**Disadvantages and limits**

- The first path found may not be the shortest

**Where it is used**

- Finding cycles, topological order, mazes

### Shortest paths: the basics

Dijkstra: one start, no negative weights. Bellman-Ford: negative weights allowed, finds negative cycles. Floyd-Warshall: all pairs.

**Advantages**

- **Dijkstra:** fast
- **Floyd:** very short program

**Disadvantages and limits**

- **Bellman-Ford:** slower
- **Floyd:** O(V³)

**Where it is used**

- Maps, routers

### Maximum flow: the basics

How much can go from source to sink? Ford-Fulkerson adds paths until none is left. Maximum flow = minimum cut.

**Picture it:** Water pipes: the narrowest place decides.

```mermaid
flowchart LR
S((Source)) -->|10| A((A))
S -->|5| B((B))
A -->|4| T((Sink))
B -->|9| T
A -->|3| B
```

**Where it is used**

- Traffic, matching workers to jobs

### Minimum spanning trees: the basics

Join all points at the least total cost, without circles.

**Main points**

- **Kruskal:** cheapest edge first, if it makes no circle
- **Prim:** grow one tree

**Where it is used**

- Cables, pipes, clustering

> **Common mistake:** It is not a shortest-path tree. The total is least, but single routes may be long.

## Lesson

### First walk-through

**Visiting every dot**

- **BFS** (breadth first): all near neighbours first, then farther. Uses a **queue**. Finds the shortest path when all edges count the same.
- **DFS** (depth first): go as deep as you can, then step back. Uses a **stack** or recursion. Finds loops and gives a **topological order** (tasks before those that depend on them). Both take O(V + E).

**Shortest paths**

- **Dijkstra:** from one start, no negative edges. Greedy.
- **Bellman-Ford:** allows negative edges and detects negative loops. O(VE).
- **Floyd-Warshall:** between all pairs. O(V³).

**Worked example.** Edges A–B 4, A–C 1, C–B 2, B–D 5. Dijkstra from A: C = 1, then B = min(4, 1 + 2) = 3, then D = 3 + 5 = 8.

**Minimum spanning tree (MST):** join all dots at the least total cost with no loop, like laying cable between villages.

- **Kruskal:** take the cheapest edge that makes no loop. O(E log E).
- **Prim:** grow one tree by its cheapest outgoing edge.

**Worked example.** The same graph: Kruskal takes A–C 1, C–B 2, skips A–B 4 (loop), takes B–D 5. Total 8.

**Maximum flow:** how much can go from source to sink through pipes with limits. **Ford-Fulkerson** keeps adding paths. **Max-flow min-cut theorem:** the largest flow equals the smallest cut.

**Exam tip.** An MST has V − 1 edges. If all edge costs differ, there is only one MST.

**Quick check.** Which algorithm handles negative edges from one start?

<details>
<summary>Show the answer</summary>

Bellman-Ford.

</details>

### BFS and DFS, worked

```mermaid
flowchart TD
  A --- B
  A --- C
  B --- D
  C --- D
  D --- E
```

Taking neighbours in alphabetical order from A:

- **BFS:** A, B, C, D, E (level by level)
- **DFS:** A, B, D, C, E (deep first)

**DFS edge types** in a directed graph: **tree**, **back** (to an ancestor; means a loop), **forward**, **cross**. An undirected graph has only tree and back edges.

### What DFS and BFS trees look like

In an **undirected** graph:

- A DFS tree leaves only **back** edges. There are no cross edges.
- In a BFS tree, the ends of any edge are on the same level or on neighbouring levels: the difference is 0 or 1.

**Best-first search** always opens the node that looks nearest to the goal. **Prim's order:** always add the cheapest line that leaves the tree so far.

### Topological sort

Order tasks so that each comes after those it needs. It is possible only without loops (**DAG**).

```mermaid
flowchart TD
  A["Find a vertex with no incoming edge"] --> B["Write it down"]
  B --> C["Remove it and its edges"]
  C --> D{"Any left?"}
  D -->|Yes| A
  D -->|No| E["Done"]
```

**Worked example.** Edges: A→C, B→C, C→D. Repeatedly take a task with no arrows coming in (**Kahn**): A, B, C, D or B, A, C, D. There are 2 orders.

**Strongly connected components:** groups in which everyone can reach everyone. Found by **Kosaraju** (two DFS runs) or **Tarjan** (one).

### Dijkstra, worked with a table

Edges: S–A 4, S–B 1, B–A 2, A–C 5, B–C 8.

| Fixed | S | A | B | C |
|---|---|---|---|---|
| S | 0 | 4 | 1 | ∞ |
| B | | 3 | 1 | 9 |
| A | | 3 | | 8 |
| C | | | | 8 |

Shortest: B 1, A 3 (through B), C 8 (S-B-A-C). With a binary heap: O((V + E) log V).

**Why not negative edges?** Once a dot is fixed, Dijkstra never looks again. A later negative edge might have made it shorter.

### Bellman-Ford and Floyd-Warshall

**Bellman-Ford:** go through all the edges V − 1 times and improve distances. If a further round still improves something, there is a **negative loop**.

**Floyd-Warshall:** for each middle dot k, check whether going through k is shorter: d[i][j] = min(d[i][j], d[i][k] + d[k][j]). Three nested loops: O(V³).

### Prim and Kruskal, worked

Edges: A–B 1, B–C 4, A–C 3, C–D 2, B–D 5.

```mermaid
flowchart TD
  P["Prim"] --> A["Grow one tree: add the cheapest edge leaving it"]
  K["Kruskal"] --> B["Sort all edges: add the cheapest that makes no cycle"]
```

- **Kruskal** (cheapest first): A–B 1, C–D 2, A–C 3. Total **6**.
- **Prim** from A: A–B 1, A–C 3, C–D 2. Total **6**.

**Cut property:** the cheapest edge across any division of the dots belongs to some minimum spanning tree.

### True or false facts about spanning trees

With all weights different:

- The minimum spanning tree is **unique**.
- The **smallest** edge is always in it. So is the second smallest (in a simple graph).
- The **largest** edge is usually left out, but it must be in if it is a **bridge**.
- The largest edge of any loop is never in it.

**BFS** also finds connected components and tests whether a graph is bipartite. **DFS** finds loops, bridges and a topological order.

**Flow facts:** if all capacities are whole numbers, Ford-Fulkerson stops and gives a whole-number flow, in at most E × f steps. With irrational capacities it may never stop.

### Maximum flow, worked

Edges with limits: S→A 10, S→B 5, A→B 4, A→T 6, B→T 9.

1. S→A→T: 6.
2. S→B→T: 5.
3. S→A→B→T: 4 (A has 4 left, A→B 4, B→T 4 left).

Total **15**. The cut {A→T, B→T} has limit 6 + 9 = 15, equal to the flow, so it is the maximum.

**Edmonds-Karp** finds the path by BFS: O(VE²). **Use:** matching workers to jobs in a bipartite graph.

### Graph methods by speed and use

| Method | Time | Used for |
|---|---|---|
| BFS, DFS | V + E | Fewest steps; loops, order |
| Kruskal | E log E | Cable laying |
| Dijkstra (heap) | (V + E) log V | GPS routes |
| Bellman-Ford | VE | Negative edges |
| Floyd-Warshall | V³ | All pairs |
| Edmonds-Karp | VE² | Network capacity |

**DFS does not** give shortest paths. **A graph may have several** minimum spanning trees, if some weights are equal; Prim and Kruskal still both give a smallest total.

**Rules of a flow network:** **capacity** (flow ≤ limit), **conservation** (in = out, except at the source and sink), **skew symmetry** (f(u, v) = −f(v, u)).

## Examples

### Dijkstra’s shortest paths

Fix the nearest vertex, then improve its neighbours. Repeat. Weights must not be negative.

**1.** Undirected edges with weights: AB 2, BC 1, BD 9, BE 12, CD 18, DE 19. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 2
- Fix B (2): now C = 3, D = 11, E = 14
- Fix C (3)
- Fix D (11)
- Fix E (14)
- **B = 2, C = 3, D = 11, E = 14**
- Paths: AB, ABC, ABD, ABE

</details>

**2.** Undirected edges with weights: AB 9, AC 14, AD 7, BD 6, BE 18, CD 2, CE 4, DE 10. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 9, C = 14, D = 7
- Fix D (7): now C = 9, E = 17
- Fix B (9)
- Fix C (9): now E = 13
- Fix E (13)
- **B = 9, C = 9, D = 7, E = 13**
- Paths: AB, ADC, AD, ADCE

</details>

**3.** Undirected edges with weights: AB 3, AC 2, AD 15, AE 19, BC 13, BE 4, CD 16, DE 1. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 3, C = 2, D = 15, E = 19
- Fix C (2)
- Fix B (3): now E = 7
- Fix E (7): now D = 8
- Fix D (8)
- **B = 3, C = 2, D = 8, E = 7**
- Paths: AB, AC, ABED, ABE

</details>

**4.** Undirected edges with weights: AB 5, AC 1, AD 19, AE 16, BC 18, BD 10, CE 12, DE 9. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 5, C = 1, D = 19, E = 16
- Fix C (1): now E = 13
- Fix B (5): now D = 15
- Fix E (13)
- Fix D (15)
- **B = 5, C = 1, D = 15, E = 13**
- Paths: AB, AC, ABD, ACE

</details>

**5.** Undirected edges with weights: AB 17, AE 1, BC 2, BD 8, CD 9, CE 7, DE 14. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 17, E = 1
- Fix E (1): now C = 8, D = 15
- Fix C (8): now B = 10
- Fix B (10)
- Fix D (15)
- **B = 10, C = 8, D = 15, E = 1**
- Paths: AECB, AEC, AED, AE

</details>

**6.** Undirected edges with weights: AC 11, AD 2, BC 7, BD 8, BE 14, CD 3, DE 6. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now C = 11, D = 2
- Fix D (2): now B = 10, C = 5, E = 8
- Fix C (5)
- Fix E (8)
- Fix B (10)
- **B = 10, C = 5, D = 2, E = 8**
- Paths: ADB, ADC, AD, ADE

</details>

**7.** Undirected edges with weights: AB 1, AC 18, AE 15, BC 19, CD 8, CE 5, DE 9. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 1, C = 18, E = 15
- Fix B (1)
- Fix E (15): now D = 24
- Fix C (18)
- Fix D (24)
- **B = 1, C = 18, D = 24, E = 15**
- Paths: AB, AC, AED, AE

</details>

**8.** Undirected edges with weights: AB 18, AD 9, BC 13, BD 7, CD 6, CE 14. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 18, D = 9
- Fix D (9): now B = 16, C = 15
- Fix C (15): now E = 29
- Fix B (16)
- Fix E (29)
- **B = 16, C = 15, D = 9, E = 29**
- Paths: ADB, ADC, AD, ADCE

</details>

**9.** Undirected edges with weights: AB 7, AC 17, AD 14, AE 1, BC 3, BE 4, CE 15, DE 8. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 7, C = 17, D = 14, E = 1
- Fix E (1): now B = 5, C = 16, D = 9
- Fix B (5): now C = 8
- Fix C (8)
- Fix D (9)
- **B = 5, C = 8, D = 9, E = 1**
- Paths: AEB, AEBC, AED, AE

</details>

**10.** Undirected edges with weights: AC 2, BC 1, BD 9, BE 7, CE 12, DE 5. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now C = 2
- Fix C (2): now B = 3, E = 14
- Fix B (3): now D = 12, E = 10
- Fix E (10)
- Fix D (12)
- **B = 3, C = 2, D = 12, E = 10**
- Paths: ACB, AC, ACBD, ACBE

</details>

**11.** Undirected edges with weights: AB 10, AC 5, AD 4, AE 18, BC 13, BD 19, CD 3, DE 7. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 10, C = 5, D = 4, E = 18
- Fix D (4): now E = 11
- Fix C (5)
- Fix B (10)
- Fix E (11)
- **B = 10, C = 5, D = 4, E = 11**
- Paths: AB, AC, AD, ADE

</details>

**12.** Undirected edges with weights: AB 6, AC 8, AD 5, BC 14, CD 15, CE 1. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 6, C = 8, D = 5
- Fix D (5)
- Fix B (6)
- Fix C (8): now E = 9
- Fix E (9)
- **B = 6, C = 8, D = 5, E = 9**
- Paths: AB, AC, AD, ACE

</details>

**13.** Undirected edges with weights: AD 18, AE 15, BC 10, BD 14, BE 7, CE 19, DE 9. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now D = 18, E = 15
- Fix E (15): now B = 22, C = 34
- Fix D (18)
- Fix B (22): now C = 32
- Fix C (32)
- **B = 22, C = 32, D = 18, E = 15**
- Paths: AEB, AEBC, AD, AE

</details>

**14.** Undirected edges with weights: AC 16, AD 6, AE 7, BC 18, BD 4, CD 8, CE 15, DE 14. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now C = 16, D = 6, E = 7
- Fix D (6): now B = 10, C = 14
- Fix E (7)
- Fix B (10)
- Fix C (14)
- **B = 10, C = 14, D = 6, E = 7**
- Paths: ADB, ADC, AD, AE

</details>

**15.** Undirected edges with weights: AC 5, AD 4, AE 6, BC 14, CE 2, DE 9. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now C = 5, D = 4, E = 6
- Fix D (4)
- Fix C (5): now B = 19
- Fix E (6)
- Fix B (19)
- **B = 19, C = 5, D = 4, E = 6**
- Paths: ACB, AC, AD, AE

</details>

**16.** Undirected edges with weights: AE 9, BC 15, BD 1, BE 19, CD 17, CE 10. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now E = 9
- Fix E (9): now B = 28, C = 19
- Fix C (19): now D = 36
- Fix B (28): now D = 29
- Fix D (29)
- **B = 28, C = 19, D = 29, E = 9**
- Paths: AEB, AEC, AEBD, AE

</details>

**17.** Undirected edges with weights: AB 16, AC 18, AD 14, AE 11, BD 12, CD 15, CE 19. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 16, C = 18, D = 14, E = 11
- Fix E (11)
- Fix D (14)
- Fix B (16)
- Fix C (18)
- **B = 16, C = 18, D = 14, E = 11**
- Paths: AB, AC, AD, AE

</details>

**18.** Undirected edges with weights: AB 11, AC 7, BC 2, BD 4, BE 16, CD 19. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 11, C = 7
- Fix C (7): now B = 9, D = 26
- Fix B (9): now D = 13, E = 25
- Fix D (13)
- Fix E (25)
- **B = 9, C = 7, D = 13, E = 25**
- Paths: ACB, AC, ACBD, ACBE

</details>

**19.** Undirected edges with weights: AB 8, AC 10, AD 17, AE 6, BC 14, BE 12, CE 3, DE 11. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 8, C = 10, D = 17, E = 6
- Fix E (6): now C = 9
- Fix B (8)
- Fix C (9)
- Fix D (17)
- **B = 8, C = 9, D = 17, E = 6**
- Paths: AB, AEC, AD, AE

</details>

**20.** Undirected edges with weights: AB 18, AC 14, AE 4, BC 10, BD 15, BE 7, CD 17, CE 13. Find the shortest distances from A by Dijkstra.

<details><summary>Show the working</summary>

- Fix A (0): now B = 18, C = 14, E = 4
- Fix E (4): now B = 11
- Fix B (11): now D = 26
- Fix C (14)
- Fix D (26)
- **B = 11, C = 14, D = 26, E = 4**
- Paths: AEB, AC, AEBD, AE

</details>

### Minimum spanning tree

Kruskal takes edges from small to large and skips cycles. Prim grows one tree. A tree on n vertices has n − 1 edges.

**1.** Edges with weights: AB 16, AC 7, AF 13, BC 2, BD 11, BE 17, CF 12, DF 6, EF 1. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- EF 1: take
- BC 2: take
- DF 6: take
- AC 7: take
- BD 11: take
- **Weight 27**, edges EF, BC, DF, AC, BD

</details>

**2.** Edges with weights: AB 13, AD 6, AE 17, BC 7, BE 5, BF 10, CE 9, CF 3. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- CF 3: take
- BE 5: take
- AD 6: take
- BC 7: take
- CE 9: skip, it closes a cycle
- BF 10: skip, it closes a cycle
- AB 13: take
- **Weight 34**, edges CF, BE, AD, BC, AB

</details>

**3.** Edges with weights: AC 6, AD 10, AE 17, BC 3, BD 15, BE 13, CD 16, CE 1, DE 8. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AC 6. In the tree: AC
- Take CE 1. In the tree: ACE
- Take BC 3. In the tree: ABCE
- Take DE 8. In the tree: ABCDE
- **Weight 18**, edges AC, CE, BC, DE

</details>

**4.** Edges with weights: AB 7, AD 9, AE 2, BC 4, BF 10, CE 14, CF 1, DE 8, DF 19. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AE 2. In the tree: AE
- Take AB 7. In the tree: ABE
- Take BC 4. In the tree: ABCE
- Take CF 1. In the tree: ABCEF
- Take DE 8. In the tree: ABCDEF
- **Weight 22**, edges AE, AB, BC, CF, DE

</details>

**5.** Edges with weights: AB 7, AF 1, BC 11, BD 18, CD 15, CE 6, CF 17, DE 12. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- AF 1: take
- CE 6: take
- AB 7: take
- BC 11: take
- DE 12: take
- **Weight 37**, edges AF, CE, AB, BC, DE

</details>

**6.** Edges with weights: AC 14, AE 8, BD 15, BF 18, CD 17, CE 11, DE 16, DF 19, EF 13. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AE 8. In the tree: AE
- Take CE 11. In the tree: ACE
- Take EF 13. In the tree: ACEF
- Take DE 16. In the tree: ACDEF
- Take BD 15. In the tree: ABCDEF
- **Weight 63**, edges AE, CE, EF, DE, BD

</details>

**7.** Edges with weights: AB 2, BD 6, BE 19, CE 5, CF 10, DE 16, DF 8, EF 12. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AB 2. In the tree: AB
- Take BD 6. In the tree: ABD
- Take DF 8. In the tree: ABDF
- Take CF 10. In the tree: ABCDF
- Take CE 5. In the tree: ABCDEF
- **Weight 31**, edges AB, BD, DF, CF, CE

</details>

**8.** Edges with weights: AB 11, AC 19, AD 17, AE 8, BC 4, BE 13, CD 1, CE 6, DE 16. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AE 8. In the tree: AE
- Take CE 6. In the tree: ACE
- Take CD 1. In the tree: ACDE
- Take BC 4. In the tree: ABCDE
- **Weight 19**, edges AE, CE, CD, BC

</details>

**9.** Edges with weights: AB 13, AC 4, AD 10, AE 2, BC 3, BD 1, BE 11, CD 17, CE 18. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AE 2. In the tree: AE
- Take AC 4. In the tree: ACE
- Take BC 3. In the tree: ABCE
- Take BD 1. In the tree: ABCDE
- **Weight 10**, edges AE, AC, BC, BD

</details>

**10.** Edges with weights: AB 5, AC 19, AE 15, BE 16, BF 12, CE 4, CF 13, DF 2. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- DF 2: take
- CE 4: take
- AB 5: take
- BF 12: take
- CF 13: take
- **Weight 36**, edges DF, CE, AB, BF, CF

</details>

**11.** Edges with weights: AB 5, AC 11, AD 14, AE 12, BC 2, BE 17, CD 1, CE 7, DE 4. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- CD 1: take
- BC 2: take
- DE 4: take
- AB 5: take
- **Weight 12**, edges CD, BC, DE, AB

</details>

**12.** Edges with weights: AB 9, AC 4, AD 18, AE 10, BC 2, BD 16, CE 11, DE 13. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- BC 2: take
- AC 4: take
- AB 9: skip, it closes a cycle
- AE 10: take
- CE 11: skip, it closes a cycle
- DE 13: take
- **Weight 29**, edges BC, AC, AE, DE

</details>

**13.** Edges with weights: AB 18, AC 2, AD 10, AE 6, BC 11, BE 5, CD 7, CE 4. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AC 2. In the tree: AC
- Take CE 4. In the tree: ACE
- Take BE 5. In the tree: ABCE
- Take CD 7. In the tree: ABCDE
- **Weight 18**, edges AC, CE, BE, CD

</details>

**14.** Edges with weights: AB 4, AC 14, AD 1, AE 15, BC 18, BD 5, BE 3, CD 16, CE 7. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- AD 1: take
- BE 3: take
- AB 4: take
- BD 5: skip, it closes a cycle
- CE 7: take
- **Weight 15**, edges AD, BE, AB, CE

</details>

**15.** Edges with weights: AB 14, AD 8, AE 1, AF 11, BC 6, BD 17, BE 2, CD 3, EF 12. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AE 1. In the tree: AE
- Take BE 2. In the tree: ABE
- Take BC 6. In the tree: ABCE
- Take CD 3. In the tree: ABCDE
- Take AF 11. In the tree: ABCDEF
- **Weight 23**, edges AE, BE, BC, CD, AF

</details>

**16.** Edges with weights: AB 11, AC 2, AD 19, AE 13, BC 6, BD 7, BE 9, CD 17, CE 10. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AC 2. In the tree: AC
- Take BC 6. In the tree: ABC
- Take BD 7. In the tree: ABCD
- Take BE 9. In the tree: ABCDE
- **Weight 24**, edges AC, BC, BD, BE

</details>

**17.** Edges with weights: AB 14, AC 17, AD 8, AE 18, BD 11, BE 15, CD 10, CE 4, DE 7. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AD 8. In the tree: AD
- Take DE 7. In the tree: ADE
- Take CE 4. In the tree: ACDE
- Take BD 11. In the tree: ABCDE
- **Weight 30**, edges AD, DE, CE, BD

</details>

**18.** Edges with weights: AB 7, AC 14, AD 5, BC 9, BD 13, BE 6, CD 10, CE 2. Find the minimum spanning tree by Prim’s method, starting at A.

<details><summary>Show the working</summary>

- Take AD 5. In the tree: AD
- Take AB 7. In the tree: ABD
- Take BE 6. In the tree: ABDE
- Take CE 2. In the tree: ABCDE
- **Weight 20**, edges AD, AB, BE, CE

</details>

**19.** Edges with weights: AB 5, AC 3, BC 16, BD 11, CD 17, CE 13, DE 15. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- AC 3: take
- AB 5: take
- BD 11: take
- CE 13: take
- **Weight 32**, edges AC, AB, BD, CE

</details>

**20.** Edges with weights: AC 15, AD 7, AE 5, BD 17, BE 11, CD 1, CE 19, DE 12. Find the minimum spanning tree by Kruskal’s method.

<details><summary>Show the working</summary>

- CD 1: take
- AE 5: take
- AD 7: take
- BE 11: take
- **Weight 24**, edges CD, AE, AD, BE

</details>

### BFS and DFS orders

BFS uses a queue and goes level by level. DFS goes as deep as it can, then comes back.

**1.** Edges: AC, AD, AE, BD, BF, CD, CE, CF, DF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add C, D, E. Queue: C, D, E
- Visit C, add F. Queue: D, E, F
- Visit D, add B. Queue: E, F, B
- Visit E. Queue: F, B
- Visit F. Queue: B
- Visit B. Queue empty
- **A C D E F B**

</details>

**2.** Edges: AD, AE, BC, BD, BE, CE, DE, DF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add D, E. Queue: D, E
- Visit D, add B, F. Queue: E, B, F
- Visit E, add C. Queue: B, F, C
- Visit B. Queue: F, C
- Visit F. Queue: C
- Visit C. Queue empty
- **A D E B F C**

</details>

**3.** Edges: AB, AC, AE, BC, BE, BF, CE, DE, EF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add B, C, E. Queue: B, C, E
- Visit B, add F. Queue: C, E, F
- Visit C. Queue: E, F
- Visit E, add D. Queue: F, D
- Visit F. Queue: D
- Visit D. Queue empty
- **A B C E F D**

</details>

**4.** Edges: AD, AE, BC, BD, BF, EF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add D, E. Queue: D, E
- Visit D, add B. Queue: E, B
- Visit E, add F. Queue: B, F
- Visit B, add C. Queue: F, C
- Visit F. Queue: C
- Visit C. Queue empty
- **A D E B F C**

</details>

**5.** Edges: AB, AC, AD, BD, BE, CD, CF, EF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add B, C, D. Queue: B, C, D
- Visit B, add E. Queue: C, D, E
- Visit C, add F. Queue: D, E, F
- Visit D. Queue: E, F
- Visit E. Queue: F
- Visit F. Queue empty
- **A B C D E F**

</details>

**6.** Edges: AC, AD, AE, AF, BC, BE, DE, EF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add C, D, E, F. Queue: C, D, E, F
- Visit C, add B. Queue: D, E, F, B
- Visit D. Queue: E, F, B
- Visit E. Queue: F, B
- Visit F. Queue: B
- Visit B. Queue empty
- **A C D E F B**

</details>

**7.** Edges: AC, BC, BD, BE, CE, CF, DE, DF, EF. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit C from A
- Visit B from C
- Visit D from B
- Visit E from D
- Visit F from E
- **A C B D E F**

</details>

**8.** Edges: AE, BC, CE, CF, DF, EF. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit E from A
- Visit C from E
- Visit B from C
- Visit F from C
- Visit D from F
- **A E C B F D**

</details>

**9.** Edges: AC, AD, AF, BC, BE, BF, CE, DF. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit C from A
- Visit B from C
- Visit E from B
- Visit F from B
- Visit D from F
- **A C B E F D**

</details>

**10.** Edges: AD, AE, BD, BE, CD, CE, DE, DF, EF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add D, E. Queue: D, E
- Visit D, add B, C, F. Queue: E, B, C, F
- Visit E. Queue: B, C, F
- Visit B. Queue: C, F
- Visit C. Queue: F
- Visit F. Queue empty
- **A D E B C F**

</details>

**11.** Edges: AE, BC, BD, CD, CE, CF, DE, DF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add E. Queue: E
- Visit E, add C, D. Queue: C, D
- Visit C, add B, F. Queue: D, B, F
- Visit D. Queue: B, F
- Visit B. Queue: F
- Visit F. Queue empty
- **A E C D B F**

</details>

**12.** Edges: AC, AE, AF, BD, BE, BF, CF, DE, EF. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit C from A
- Visit F from C
- Visit B from F
- Visit D from B
- Visit E from D
- **A C F B D E**

</details>

**13.** Edges: AC, AD, AE, AF, BD, BE, CF, DE. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit C from A
- Visit F from C
- Visit D from A
- Visit B from D
- Visit E from B
- **A C F D B E**

</details>

**14.** Edges: AD, AE, AF, BC, BE, BF, CE, CF, EF. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit D from A
- Visit E from A
- Visit B from E
- Visit C from B
- Visit F from C
- **A D E B C F**

</details>

**15.** Edges: AC, BC, BE, DE, DF, EF. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit C from A
- Visit B from C
- Visit E from B
- Visit D from E
- Visit F from D
- **A C B E D F**

</details>

**16.** Edges: AB, AD, BC, BD, CD, CF, DE, EF. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit B from A
- Visit C from B
- Visit D from C
- Visit E from D
- Visit F from E
- **A B C D E F**

</details>

**17.** Edges: AC, AD, AE, AF, BE, CD, DE. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add C, D, E, F. Queue: C, D, E, F
- Visit C. Queue: D, E, F
- Visit D. Queue: E, F
- Visit E, add B. Queue: F, B
- Visit F. Queue: B
- Visit B. Queue empty
- **A C D E F B**

</details>

**18.** Edges: AC, AD, BF, CF, DE, DF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add C, D. Queue: C, D
- Visit C, add F. Queue: D, F
- Visit D, add E. Queue: F, E
- Visit F, add B. Queue: E, B
- Visit E. Queue: B
- Visit B. Queue empty
- **A C D F E B**

</details>

**19.** Edges: AB, AE, BC, BD, CE, DE, EF. Give the BFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A, add B, E. Queue: B, E
- Visit B, add C, D. Queue: E, C, D
- Visit E, add F. Queue: C, D, F
- Visit C. Queue: D, F
- Visit D. Queue: F
- Visit F. Queue empty
- **A B E C D F**

</details>

**20.** Edges: AB, AD, AF, BD, CD, CE. Give the DFS order from A, taking neighbours in alphabetical order.

<details><summary>Show the working</summary>

- Visit A
- Visit B from A
- Visit D from B
- Visit C from D
- Visit E from C
- Visit F from A
- **A B D C E F**

</details>

## Remember

### BFS and DFS

**Start here.** BFS spreads like a ripple: first all neighbours, then their neighbours. DFS goes as deep as it can, then returns.

```mermaid
flowchart TD
  A((A)) --- B((B))
  A --- C((C))
  B --- D((D))
  C --- D
  D --- E((E))
```

Neighbours in alphabetical order, starting at A:

| | Order | Structure | Good for |
|---|---|---|---|
| BFS | A, B, C, D, E | Queue | Fewest edges to each vertex; bipartite test |
| DFS | A, B, D, C, E | Stack or recursion | Cycles, topological order, components, bridges |

Both take O(V + E) with lists and O(V²) with a matrix.

**DFS edge types in a directed graph** (d = discovery time, f = finish time)

| Edge u → v | Condition |
|---|---|
| Tree or forward | d[u] < d[v] < f[v] < f[u] |
| **Back** | d[v] < d[u] < f[u] < f[v]: this means a **cycle** |
| Cross | d[v] < f[v] < d[u] < f[u] |

An *undirected* DFS has only tree and back edges.

**Topological sort** (only without cycles): list vertices by *decreasing finish time*, or keep removing a vertex with in-degree 0 (Kahn).

**Strongly connected components:** Kosaraju runs DFS twice, the second time on the reversed graph. Tarjan needs one DFS.

**Articulation point:** a non-root u with a child v such that low[v] ≥ d[u]. The root is one if it has two or more DFS children. A **bridge** needs low[v] > d[u].

### Shortest paths

```mermaid
flowchart TD
  Q{Weights?} -->|All equal| B["BFS: V + E"]
  Q -->|No negative| D["Dijkstra: (V + E) log V"]
  Q -->|Some negative| F["Bellman-Ford: VE"]
  Q -->|No cycles| T["Topological order: V + E"]
  Q -->|All pairs| W["Floyd-Warshall: V³"]
```

**Relaxation** is the shared step: if d[u] + w(u, v) < d[v], replace d[v].

**Dijkstra** is worked out in [graph theory](/content/paper-2/unit-01/06-graph-theory.md). **Why it fails with negative edges:** take S → A = 2, S → B = 5, B → A = −4. It settles A at 2, but the true distance is **1**.

**Bellman-Ford.** Relax every edge V − 1 times. A shortest path has at most V − 1 edges, so this is enough. If anything still improves in one more round, there is a **negative cycle**.

**Floyd-Warshall.** Allow vertices 1, 2, …, k as stops, one more each time:

> d[i, j] = min(d[i, j], d[i, k] + d[k, j])

k must be the **outer** loop. A negative number on the diagonal at the end shows a negative cycle.

**Johnson** makes the weights non-negative with one Bellman-Ford, then runs Dijkstra from every vertex. It is good for sparse graphs.

### Minimum spanning trees

**Start here.** Connect all villages with the least total cable.

| | Kruskal | Prim |
|---|---|---|
| Grows | A forest, by the cheapest safe edge | One tree, by the cheapest edge leaving it |
| Uses | Sorting, union-find | Priority queue |
| Time | O(E log E) | O(E log V); O(V²) with a matrix |
| Best for | Sparse | Dense |

- **Cut property:** the lightest edge across any cut is in some minimum spanning tree.
- **Cycle property:** the heaviest edge of a cycle, if unique, is in none.
- Distinct weights give a **unique** tree. Equal weights *may* give several trees, all with the same total.
- Negative weights cause no trouble.

**Trap.** Adding 10 to each edge keeps the same tree, since every tree has V − 1 edges. It *can* change shortest paths, since paths have different numbers of edges.

### Maximum flow

**Start here.** Pipes have limits. How much water can go from the source S to the sink T?

```mermaid
flowchart LR
  S((S)) -->|8| A((A))
  S -->|5| B((B))
  A -->|3| B
  A -->|4| T((T))
  B -->|7| T
```

**Ford-Fulkerson.** Find a path with spare capacity, push as much as its narrowest edge allows, and repeat. The *residual graph* also has backward edges, so that an earlier choice can be undone.

| Path | Push | Total |
|---|---|---|
| S → A → T | 4 | 4 |
| S → B → T | 5 | 9 |
| S → A → B → T | 2 | **11** |

> **Max-flow min-cut theorem:** the largest flow = the smallest capacity of a cut between S and T.

The cut {S, A, B} against {T} has capacity 4 + 7 = 11, so 11 is the maximum.

- Count only edges **from the S side to the T side** of a cut.
- **Edmonds-Karp** picks the path with the fewest edges (BFS): O(VE²). Ford-Fulkerson is O(E × flow) for whole-number capacities.
- **Bipartite matching:** add S before the workers and T after the jobs, all capacities 1. The maximum flow is the largest matching.

### Expert notes

- Dijkstra with a Fibonacci heap is O(E + V log V).
- **A\*** adds an estimate of the remaining distance to Dijkstra. See Unit 10.
- The second-best spanning tree differs from the best one by exactly one swap of edges.

## Recall

**How many edges can an undirected graph on 8 vertices have if it has no cycle?**

**7** at most.

---

**Which algorithm finds shortest paths in a weighted DAG in linear time?**

**Relaxation in topological order**.

---

**DFS on a directed graph finds an edge to a vertex that is still on the recursion stack. What does it prove?**

There is a **cycle**; it is a back edge.

---

**All edge weights are different. Can the lightest edge be missing from the minimum spanning tree?**

**No**, by the cut property.
