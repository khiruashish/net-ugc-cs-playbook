# Graph theory

Dots joined by lines, like cities and roads: trees, Euler and Hamilton paths, shortest path, colouring, cut sets

## Start

### The idea in one minute

Draw your friends as dots and join two dots if the people know each other. You have made a graph. Roads, web links and electric circuits can be drawn in the same way.

### Words you need first

| Word | Meaning |
|---|---|
| **Vertex** | a dot |
| **Edge** | a line |
| **Degree** | lines at a dot |
| **Path** | a walk that does not repeat a dot |
| **Circuit** | a walk that returns |
| **Tree** | a connected graph without a circuit |
| **Weight** | a number on an edge |

### The whole picture

```mermaid
flowchart LR
A((A)) ---|4| B((B))
B ---|2| C((C))
A ---|7| C
C ---|3| D((D))
```

### Simple graph, multigraph, weighted graph

A simple graph has at most one edge between two dots and no loops. A multigraph allows several edges. In a weighted graph each edge has a number such as distance.

**Example:** In the picture, A to C costs 7 directly but only 6 through B.

**Where it is used**

- Friends (simple), several flights between two cities (multi), road lengths (weighted)

> **Common mistake:** The degrees always add up to twice the number of edges, because each edge has two ends.

### Shortest paths: the basics

Find the route with the least total weight. Dijkstra's method always settles the nearest unsettled dot next.

**Advantages**

- Exact and quick

**Disadvantages and limits**

- Dijkstra fails with negative weights; Bellman-Ford can handle them

**Where it is used**

- Maps, internet routing, games

### Eulerian paths and circuits

Use every edge exactly once, like drawing a figure without lifting the pen. A circuit exists if a connected graph has only even degrees; a path if exactly two are odd.

**Where it is used**

- Postal routes, street cleaning, joining DNA pieces

### Hamiltonian paths and circuits

Visit every dot exactly once. No quick general test is known.

**Where it is used**

- Travelling salesman, drilling circuit boards

> **Common mistake:** Euler is about edges. Hamilton is about vertices.

### Planar graphs: the basics

A graph is planar if it can be drawn without crossing lines. Euler's formula: v − e + f = 2.

**Example:** K₅ and K₃,₃ are not planar.

**Where it is used**

- Circuit boards, maps

### Graph colouring

Neighbours must get different colours; use as few as possible. The least number is the chromatic number.

**Example:** A triangle needs 3 colours. A tree needs 2.

**Where it is used**

- Examination timetables, register allocation, mobile frequencies

### Bipartite graphs: the basics

The dots split into two sides and edges go only across, like workers and jobs. A graph is bipartite if it has no odd circuit.

```mermaid
flowchart LR
A1[Asha] --- B1[Typing]
A1 --- B2[Accounts]
A2[Ravi] --- B2
A3[Meera] --- B3[Sales]
```

**Where it is used**

- Matching students to seats

### Trees and rooted trees

A tree with n dots has n − 1 edges, and there is exactly one path between two dots. A rooted tree has a top.

**Where it is used**

- Folders, family trees, organisation charts

### Prefix codes

No code is the beginning of another, so a message can be read without gaps. A Huffman tree makes the shortest one.

**Where it is used**

- ZIP and JPEG files

### Tree traversals

Orders of visiting: preorder (root first), inorder (left, root, right), postorder (root last).

```mermaid
flowchart TD
A --> B
A --> C
B --> D
B --> E
```

**Where it is used**

- Copying a tree, sorted output, evaluating expressions

### Spanning trees and cut-sets: the basics

A spanning tree joins all dots with the fewest edges. A cut-set is a smallest group of edges whose removal breaks the graph.

**Where it is used**

- Cheapest cable layout; finding weak points of a network

## Lesson

### First walk-through

A **graph** is dots (**vertices**) joined by lines (**edges**), like cities and roads. The **degree** of a dot is how many lines touch it.

- **Handshaking rule:** the sum of all degrees = 2 × edges, because every line has two ends.
- **Complete graph Kₙ:** every dot joins every other, with n(n−1)/2 edges.
- **Bipartite graph:** dots split into two teams, and lines only go between teams.
- **Tree:** connected with no loops. A tree with n dots has n − 1 edges.

**Euler path** uses every **edge** once, like drawing a shape without lifting the pen. An Euler circuit exists if the graph is connected and every degree is even. With exactly two odd dots there is a path but no circuit. **Hamilton path** visits every **vertex** once.

**Planar graph:** can be drawn with no crossing lines. Euler's formula for a connected one: V − E + F = 2, where F counts the regions, including the outside.

**Colouring:** neighbours need different colours. The fewest colours is the **chromatic number**. Kₙ needs n, a tree with an edge needs 2, and any planar graph needs at most 4.

A **cut set** is a smallest group of edges whose removal splits the graph.

**Worked example.** A connected planar graph has 6 vertices and 9 edges. Regions: F = 2 − 6 + 9 = 5.

**Exam tip.** K₅ and K₃,₃ are the two basic non-planar graphs. A simple planar graph has E ≤ 3V − 6.

**Quick check.** Can a graph have exactly three vertices of odd degree?

<details>
<summary>Show the answer</summary>

No. The degrees must add up to an even number, so the count of odd vertices is always even.

</details>

### Kinds of graphs

```mermaid
flowchart LR
  R["Graphs"] --> N0["Simple: no loops or double edges"]
  R --> N1["Multigraph: double edges allowed"]
  R --> N2["Directed: edges have arrows"]
  R --> N3["Weighted: edges have numbers"]
  R --> N4["Complete: every pair joined"]
```

- **Simple graph:** no loops and at most one line between two dots.
- **Multigraph:** several lines may join the same two dots.
- **Directed graph:** lines have arrows. **In-degree** counts arrows coming in, **out-degree** arrows going out. The two totals are equal.
- **Weighted graph:** each line has a number, such as distance or cost.
- **Regular graph:** every dot has the same degree.
- **Isomorphic graphs:** the same graph drawn differently. Their dots, lines and degrees must match, but matching these is not always enough.

A simple graph on n labelled dots can be made in 2^(n(n−1)/2) ways, since each possible line is in or out. For n = 3 that is 8.

### Edges from degrees, and crossing numbers

If n dots each have degree d, the number of lines is **nd/2**. Example: 8 dots of degree 5: 20 lines.

**Crossing number:** the fewest crossings when a graph is drawn on paper. Planar graphs have 0.

| Graph | Crossings |
|---|---|
| K₅ | 1 |
| K₆ | 3 |
| K₇ | 9 |
| K₃,₃ | 1 |
| K₄,₄ | 4 |
| K₅,₅ | 16 |

For Kₘ,ₙ (small cases) it is ⌊m/2⌋⌊(m−1)/2⌋⌊n/2⌋⌊(n−1)/2⌋.

**Ways to describe a tree:** connected with no loop; connected with n − 1 lines; no loop and n − 1 lines; connected, but any removal breaks it. All mean the same.

### Euler and Hamilton, side by side

```mermaid
flowchart TD
  A{"What must be used once?"} -->|"every edge"| E["Euler circuit: all degrees even"]
  A -->|"every vertex"| H["Hamilton circuit: no simple test"]
```

| | Euler | Hamilton |
|---|---|---|
| Uses once | Every edge | Every vertex |
| Circuit exists if | Connected, all degrees even | No simple exact test |
| Path only if | Exactly two odd degrees | No simple exact test |

**Dirac's rule:** a simple graph with n ≥ 3 dots, each of degree at least n/2, has a Hamilton circuit. The reverse need not hold: a 6-dot ring has a Hamilton circuit with degree only 2.

**Worked example.** K₅: each degree is 4, which is even, so it has an Euler circuit. K₄: each degree is 3, and there are four odd dots, so it has no Euler path.

### Sufficient conditions for a Hamilton circuit

| Name | Condition for a simple graph with n ≥ 3 dots |
|---|---|
| Dirac | Every degree ≥ n/2 |
| Ore | deg(u) + deg(v) ≥ n for every pair not joined |
| Edge count | At least (n − 1)(n − 2)/2 + 2 edges |

Each one guarantees a circuit, but none is **necessary**: a ring of 5 dots has a Hamilton circuit and fails all three.

**Number of Hamilton circuits in Kₙ:** (n − 1)!/2. For K₅ it is 12. **Perfect matching:** pairs that use every dot. K₂ₙ has (2n)!/(2ⁿ n!). For 4 dots: 3.

### Trees, rooted trees and traversals

A **rooted tree** has a starting dot. The **level** of a dot is its distance from the root. In a **full binary tree** every inner dot has exactly two children; with i inner dots there are i + 1 leaves.

```mermaid
flowchart TD
  A --> B
  A --> C
  B --> D
  B --> E
```

- Preorder (root first): A B D E C
- Inorder (root in the middle): D B E A C
- Postorder (root last): D E B C A

**Cayley's formula:** n labelled dots can form nⁿ⁻² different trees. For 4 dots: 4² = 16.

### Leaves from degrees, and ordering famous graphs

In a tree the degrees add up to 2(V − 1).

**Worked example.** 3 dots of degree 3, 2 dots of degree 2, L leaves: 9 + 4 + L = 2(5 + L − 1), so L = **5**.

| Graph | Lines | For n = 4 |
|---|---|---|
| Cycle Cₙ | n | 4 |
| Complete Kₙ | n(n − 1)/2 | 6 |
| Wheel Wₙ | 2n | 8 |
| Complete bipartite Kₙ,ₙ | n² | 16 |
| Cube Qₙ | n × 2ⁿ⁻¹ | 32 |

The order of Kₙ and Wₙ changes with n: they are equal at n = 5. A wheel is regular only when n = 3 (it is K₄).

**With k separate parts,** a simple graph has at least n − k lines and at most (n − k)(n − k + 1)/2.

**The handshake puzzle:** 3 couples meet, nobody greets their own partner, and one man hears 5 different answers from the others. The answers must be 0, 1, 2, 3, 4. The person with 4 is married to the one with 0, 3 goes with 1, so his partner shook **2** hands.

### Edge counts for forests and connected graphs

- A connected graph with n dots has at least **n − 1** edges.
- A forest with n dots and k separate trees has **n − k** edges.
- A simple graph with n dots and k parts has at most (n − k)(n − k + 1)/2 edges.
- If a simple graph has more than (n − 1)(n − 2)/2 edges, it must be connected.
- A tree with at least 2 dots has at least 2 leaves.

**Worked example.** 10 dots and 3 trees: 7 edges.

### Prefix codes and Huffman trees

In a **prefix code** no code begins another code, so a message can be read without gaps. {0, 10, 11} is a prefix code. {0, 01} is not, because 0 begins 01.

On a tree, put letters only at the leaves. Left is 0 and right is 1. **Huffman's method** joins the two rarest letters again and again, which gives short codes to common letters.

**Worked example.** Frequencies a 45, b 25, c 20, d 10. Join d + c = 30, then b + 30 = 55, then a + 55 = 100. Lengths: a 1, b 2, c 3, d 3. Average = 0.45 + 0.5 + 0.6 + 0.3 = **1.85 bits**.

### Shortest path and spanning trees

A **spanning tree** keeps all the dots and just enough lines to stay connected. The complete graph K₄ has 16 of them. The **minimum** spanning tree has the least total weight.

The **shortest path** between two dots is a different question: the best route between two places need not lie on the minimum spanning tree. The step-by-step methods (Dijkstra, Prim, Kruskal) are taught in [graph algorithms](/content/paper-2/unit-07/07-graph-algorithms.md).

### Cut sets, bridges and connectivity

A **bridge** is a single line whose removal splits the graph. A **cut vertex** is a dot whose removal does so. In a tree every line is a bridge.

A **cut set** is a set of lines that splits the graph, where no smaller part of it would. **Edge connectivity** is the size of the smallest cut set. It is never more than the smallest degree, because you can always cut off one dot by removing its own lines.

### Planar graphs and colouring

Euler's formula V − E + F = 2 works for connected planar graphs. From it come two quick tests for simple graphs with at least 3 dots:

- E ≤ 3V − 6
- If there are no triangles, E ≤ 2V − 4

**Worked example.** K₅ has V = 5 and E = 10. The limit is 9, so it is not planar. K₃,₃ has V = 6, E = 9 and no triangles. The limit is 8, so it is not planar.

**Kuratowski:** a graph is non-planar exactly when it contains a stretched copy of K₅ or K₃,₃.

**Colouring uses:** exam timetables. Subjects sharing a student get different slots. A ring with an even number of dots needs 2 colours, and with an odd number it needs 3.

## Examples

### Is this degree list possible?

Havel–Hakimi: remove the largest degree k, take 1 away from the next k numbers, sort, repeat.

**1.** Can a simple graph have the degrees 5, 5, 4, 4, 3, 3?

<details><summary>Show the working</summary>

- The sum is 24, which is even, so go on (Havel–Hakimi).
- Remove 5, take 1 from the next 5: 4, 3, 3, 2, 2
- Remove 4, take 1 from the next 4: 2, 2, 1, 1
- Remove 2, take 1 from the next 2: 1, 0, 1
- Sort again: 1, 1, 0
- Remove 1, take 1 from the next 1: 0, 0
- **Yes**, we reached all zeros

</details>

**2.** Can a simple graph have the degrees 2, 0, 0, 0?

<details><summary>Show the working</summary>

- The sum is 2, which is even, so go on (Havel–Hakimi).
- Remove 2, take 1 from the next 2: −1, −1, 0
- **No**

</details>

**3.** Can a simple graph have the degrees 6, 5, 4, 2, 2, 2, 1?

<details><summary>Show the working</summary>

- The sum is 22, which is even, so go on (Havel–Hakimi).
- Remove 6, take 1 from the next 6: 4, 3, 1, 1, 1, 0
- Remove 4, take 1 from the next 4: 2, 0, 0, 0, 0
- Remove 2, take 1 from the next 2: −1, −1, 0, 0
- **No**

</details>

**4.** Can a simple graph have the degrees 6, 6, 6, 6, 6, 5, 1?

<details><summary>Show the working</summary>

- The sum is 36, which is even, so go on (Havel–Hakimi).
- Remove 6, take 1 from the next 6: 5, 5, 5, 5, 4, 0
- Remove 5, take 1 from the next 5: 4, 4, 4, 3, −1
- **No**

</details>

**5.** Can a simple graph have the degrees 3, 1, 0, 0?

<details><summary>Show the working</summary>

- The sum is 4, which is even, so go on (Havel–Hakimi).
- Remove 3, take 1 from the next 3: 0, −1, −1
- **No**

</details>

**6.** Can a simple graph have the degrees 6, 4, 3, 3, 2, 1, 0?

<details><summary>Show the working</summary>

- The sum is 19, which is odd.
- **No.** The sum of degrees is always 2 × edges.

</details>

**7.** Can a simple graph have the degrees 5, 4, 3, 3, 3, 0?

<details><summary>Show the working</summary>

- The sum is 18, which is even, so go on (Havel–Hakimi).
- Remove 5, take 1 from the next 5: 3, 2, 2, 2, −1
- **No**

</details>

**8.** Can a simple graph have the degrees 3, 3, 0, 0?

<details><summary>Show the working</summary>

- The sum is 6, which is even, so go on (Havel–Hakimi).
- Remove 3, take 1 from the next 3: 2, −1, −1
- **No**

</details>

**9.** Can a simple graph have the degrees 3, 3, 2, 2?

<details><summary>Show the working</summary>

- The sum is 10, which is even, so go on (Havel–Hakimi).
- Remove 3, take 1 from the next 3: 2, 1, 1
- Remove 2, take 1 from the next 2: 0, 0
- **Yes**, we reached all zeros

</details>

**10.** Can a simple graph have the degrees 5, 5, 5, 4, 4, 3?

<details><summary>Show the working</summary>

- The sum is 26, which is even, so go on (Havel–Hakimi).
- Remove 5, take 1 from the next 5: 4, 4, 3, 3, 2
- Remove 4, take 1 from the next 4: 3, 2, 2, 1
- Remove 3, take 1 from the next 3: 1, 1, 0
- Remove 1, take 1 from the next 1: 0, 0
- **Yes**, we reached all zeros

</details>

**11.** Can a simple graph have the degrees 6, 5, 5, 3, 3, 2, 0?

<details><summary>Show the working</summary>

- The sum is 24, which is even, so go on (Havel–Hakimi).
- Remove 6, take 1 from the next 6: 4, 4, 2, 2, 1, −1
- **No**

</details>

**12.** Can a simple graph have the degrees 4, 4, 3, 2, 0, 0?

<details><summary>Show the working</summary>

- The sum is 13, which is odd.
- **No.** The sum of degrees is always 2 × edges.

</details>

**13.** Can a simple graph have the degrees 4, 3, 3, 2, 0, 0?

<details><summary>Show the working</summary>

- The sum is 12, which is even, so go on (Havel–Hakimi).
- Remove 4, take 1 from the next 4: 2, 2, 1, −1, 0
- **No**

</details>

**14.** Can a simple graph have the degrees 3, 1, 1, 1?

<details><summary>Show the working</summary>

- The sum is 6, which is even, so go on (Havel–Hakimi).
- Remove 3, take 1 from the next 3: 0, 0, 0
- **Yes**, we reached all zeros

</details>

**15.** Can a simple graph have the degrees 5, 4, 3, 1, 1, 0, 0?

<details><summary>Show the working</summary>

- The sum is 14, which is even, so go on (Havel–Hakimi).
- Remove 5, take 1 from the next 5: 3, 2, 0, 0, −1, 0
- **No**

</details>

**16.** Can a simple graph have the degrees 4, 3, 1, 1, 0?

<details><summary>Show the working</summary>

- The sum is 9, which is odd.
- **No.** The sum of degrees is always 2 × edges.

</details>

**17.** Can a simple graph have the degrees 2, 2, 2, 0, 0?

<details><summary>Show the working</summary>

- The sum is 6, which is even, so go on (Havel–Hakimi).
- Remove 2, take 1 from the next 2: 1, 1, 0, 0
- Remove 1, take 1 from the next 1: 0, 0, 0
- **Yes**, we reached all zeros

</details>

**18.** Can a simple graph have the degrees 4, 2, 1, 0, 0?

<details><summary>Show the working</summary>

- The sum is 7, which is odd.
- **No.** The sum of degrees is always 2 × edges.

</details>

**19.** Can a simple graph have the degrees 6, 5, 4, 3, 2, 2, 0?

<details><summary>Show the working</summary>

- The sum is 22, which is even, so go on (Havel–Hakimi).
- Remove 6, take 1 from the next 6: 4, 3, 2, 1, 1, −1
- **No**

</details>

**20.** Can a simple graph have the degrees 5, 4, 3, 2, 0, 0?

<details><summary>Show the working</summary>

- The sum is 14, which is even, so go on (Havel–Hakimi).
- Remove 5, take 1 from the next 5: 3, 2, 1, −1, −1
- **No**

</details>

### Counting edges, regions and colours

Most of these need one formula. The first step is to choose the right one.

**1.** Does K₃ have an Euler circuit?

<details><summary>Show the working</summary>

- Every vertex has degree 2.
- **Yes**, all degrees are even

</details>

**2.** How many edges does a forest with 11 vertices and 2 trees have?

<details><summary>Show the working</summary>

- Each tree has one edge less than its vertices.
- 11 − 2 = **9**

</details>

**3.** A graph has 10 vertices, each of degree 3. How many edges does it have?

<details><summary>Show the working</summary>

- Sum of degrees = 10 × 3 = 30
- Half of it: **15**

</details>

**4.** A graph has 16 vertices, each of degree 3. How many edges does it have?

<details><summary>Show the working</summary>

- Sum of degrees = 16 × 3 = 48
- Half of it: **24**

</details>

**5.** How many edges are there in the complete graph K₃?

<details><summary>Show the working</summary>

- 3 × 2 ÷ 2 = **3**

</details>

**6.** What is the largest number of edges in a simple planar graph with 3 vertices?

<details><summary>Show the working</summary>

- 3V − 6 = 3 × 3 − 6 = **3**

</details>

**7.** How many edges and vertices does K₄,₅ have?

<details><summary>Show the working</summary>

- Each of the 4 joins each of the 5.
- **20 edges, 9 vertices**

</details>

**8.** What is the largest number of edges in a simple planar graph with 6 vertices?

<details><summary>Show the working</summary>

- 3V − 6 = 3 × 6 − 6 = **12**

</details>

**9.** What is the largest number of edges in a simple planar graph with 10 vertices?

<details><summary>Show the working</summary>

- 3V − 6 = 3 × 10 − 6 = **24**

</details>

**10.** How many edges and vertices does K₈,₃ have?

<details><summary>Show the working</summary>

- Each of the 8 joins each of the 3.
- **24 edges, 11 vertices**

</details>

**11.** How many edges and vertices does K₈,₁₂ have?

<details><summary>Show the working</summary>

- Each of the 8 joins each of the 12.
- **96 edges, 20 vertices**

</details>

**12.** How many edges does a forest with 15 vertices and 4 trees have?

<details><summary>Show the working</summary>

- Each tree has one edge less than its vertices.
- 15 − 4 = **11**

</details>

**13.** A graph has 18 vertices, each of degree 3. How many edges does it have?

<details><summary>Show the working</summary>

- Sum of degrees = 18 × 3 = 54
- Half of it: **27**

</details>

**14.** Does K₄ have an Euler circuit?

<details><summary>Show the working</summary>

- Every vertex has degree 3.
- **No**, the degrees are odd

</details>

**15.** How many edges are there in the complete graph K₆?

<details><summary>Show the working</summary>

- 6 × 5 ÷ 2 = **15**

</details>

**16.** A connected planar graph has 11 vertices and 18 edges. How many regions does it have?

<details><summary>Show the working</summary>

- Euler’s formula: V − E + R = 2
- R = 2 − 11 + 18 = **9** (the outside counts too)

</details>

**17.** What is the largest number of edges in a simple planar graph with 5 vertices?

<details><summary>Show the working</summary>

- 3V − 6 = 3 × 5 − 6 = **9**

</details>

**18.** How many edges and vertices does K₃,₅ have?

<details><summary>Show the working</summary>

- Each of the 3 joins each of the 5.
- **15 edges, 8 vertices**

</details>

**19.** A graph has 24 vertices, each of degree 3. How many edges does it have?

<details><summary>Show the working</summary>

- Sum of degrees = 24 × 3 = 72
- Half of it: **36**

</details>

**20.** Does K₆ have an Euler circuit?

<details><summary>Show the working</summary>

- Every vertex has degree 5.
- **No**, the degrees are odd

</details>

## Remember

### Basic terms

**Start here.** A graph is a set of points (*vertices*) and the links between them (*edges*). Cities and roads, or services and the calls between them, are graphs.

| Kind | Parallel edges | Loops | Extra |
|---|---|---|---|
| Simple | No | No | – |
| Multigraph | Yes | No (some books allow them) | – |
| Pseudograph | Yes | Yes | – |
| Weighted | – | – | Each edge has a number |
| Directed | – | – | Each edge has a direction |

- **Degree** = number of edge ends at a vertex. A loop counts as 2.
- **Handshaking lemma:** the sum of degrees = 2E. So the number of odd-degree vertices is **even**.
- In a directed graph, the sum of in-degrees = the sum of out-degrees = E.

| Graph | Vertices | Edges |
|---|---|---|
| Complete Kₙ | n | n(n − 1)/2 |
| Complete bipartite Kₘ,ₙ | m + n | mn |
| Cycle Cₙ | n | n |
| Wheel (hub and rim of n) | n + 1 | 2n |
| Hypercube Qₙ | 2ⁿ | n·2ⁿ⁻¹ |

There are 2^(n(n − 1)/2) labelled simple graphs on n vertices.

**Degree sequence test (Havel-Hakimi).** Remove the largest degree d and subtract 1 from the next d numbers. Repeat. 3, 3, 2, 2, 2 → 2, 1, 1, 2 → sort 2, 2, 1, 1 → 1, 0, 1 → sort 1, 1, 0 → 0, 0. All zeros, so it is a **valid** simple graph.

### Paths, circuits and connection

| Term | Vertices may repeat | Edges may repeat |
|---|---|---|
| Walk | Yes | Yes |
| Trail | Yes | No |
| Path | No | No |
| Circuit | Yes, closed | No |
| Cycle | Only the first = the last | No |

- **Cut vertex** or **bridge:** removing it disconnects the graph.
- Vertex connectivity ≤ edge connectivity ≤ minimum degree.
- A simple graph with n vertices and k components has at most (n − k)(n − k + 1)/2 edges. So more than (n − 1)(n − 2)/2 edges forces a **connected** graph.
- In Aᵏ (the adjacency matrix to the power k), entry (i, j) counts the **walks** of length k.

### Shortest paths

**Dijkstra's idea.** Always settle the nearest unsettled vertex, then try to improve its neighbours. It needs weights that are not negative.

```mermaid
flowchart LR
  A((A)) ---|4| B((B))
  A ---|2| C((C))
  C ---|1| B
  B ---|5| D((D))
  C ---|8| D
  D ---|3| E((E))
```

| Settled | A | B | C | D | E |
|---|---|---|---|---|---|
| Start | 0 | ∞ | ∞ | ∞ | ∞ |
| A | 0 | 4 | 2 | ∞ | ∞ |
| C | 0 | **3** | 2 | 10 | ∞ |
| B | 0 | 3 | 2 | **8** | ∞ |
| D | 0 | 3 | 2 | 8 | 11 |

The shortest path from A to E is A, C, B, D, E with length **11**. The direct edge A to B (4) loses to A, C, B (3). Unit 7 covers Bellman-Ford and Floyd-Warshall.

### Eulerian and Hamiltonian

**Start here.** Euler = every **edge** once (a postman). Hamilton = every **vertex** once (a delivery van).

| | Euler | Hamilton |
|---|---|---|
| Visits once | Every edge | Every vertex |
| Circuit exists if | Connected and **all** degrees even | No simple exact test |
| Open path exists if | Exactly **two** odd vertices, which are the ends | – |
| Difficulty | Easy, O(E) | NP-complete |

- **Directed Euler circuit:** connected, and in-degree = out-degree at each vertex.
- **Dirac:** n ≥ 3 and every degree ≥ n/2 is *enough* for a Hamiltonian circuit. **Ore:** deg u + deg v ≥ n for each non-adjacent pair is enough. Neither is necessary: C₆ has a circuit but fails both.
- Kₙ has (n − 1)!/2 different Hamiltonian circuits for n ≥ 3. It has an Euler circuit if n is **odd**.
- Kₘ,ₙ has a Hamiltonian circuit if and only if m = n ≥ 2.

### Bipartite graphs

The vertices split into two groups, and edges only go *between* the groups. Workers and jobs are an example.

```mermaid
flowchart LR
  W1[Asha] --- J1[Testing]
  W1 --- J2[Design]
  W2[Ravi] --- J2
  W3[Meena] --- J2
  W3 --- J3[Coding]
```

- A graph is bipartite **if and only if it has no odd cycle**. It is the same as being 2-colourable. All trees are bipartite.
- Most edges on n vertices: ⌊n²/4⌋.
- **Hall's theorem:** every worker can get a separate job if and only if every group of k workers together knows at least k jobs.

### Planar graphs

**Start here.** A graph is planar if it *can* be drawn with no crossing edges. One messy drawing proves nothing.

![K4 drawn with a crossing and again without one](/assets/diagrams/k4-planar.svg)

> **Euler's formula** for a connected planar graph: V − E + F = 2, where F includes the outer region.

- With k components: V − E + F = k + 1.
- Simple planar with V ≥ 3: **E ≤ 3V − 6**. With no triangles: **E ≤ 2V − 4**.
- K₅ has 10 edges but 3·5 − 6 = 9. K₃,₃ has 9 but 2·6 − 4 = 8. So neither is planar.
- **Kuratowski:** a graph is planar if and only if it has no subdivision of K₅ or K₃,₃.

**Trap.** E ≤ 3V − 6 can only *disprove* planarity. K₃,₃ passes it (9 ≤ 12) and still is not planar.

**Dual graph:** one vertex for each region, one edge across each edge. Faces and vertices swap; E stays the same.

### Colouring

Adjacent vertices need different colours. The smallest number is the **chromatic number** χ. Exam timetables use this: subjects that share students need different slots.

| Graph | χ |
|---|---|
| No edges | 1 |
| Bipartite with an edge | 2 |
| Cycle, even / odd | 2 / 3 |
| Kₙ | n |
| Wheel, even / odd rim | 3 / 4 |
| Planar | ≤ 4 |

- **Bounds:** largest clique ≤ χ ≤ maximum degree + 1. **Brooks:** χ ≤ maximum degree for a connected graph that is not complete or an odd cycle.
- **Chromatic polynomial** (number of ways with k colours): a tree k(k − 1)ⁿ⁻¹; Kₙ k(k − 1)…(k − n + 1); a cycle (k − 1)ⁿ + (−1)ⁿ(k − 1).
- **Edge colouring (Vizing):** maximum degree or maximum degree + 1.

### Trees

A tree is connected and has no cycle. For a graph with n vertices these say the same thing:

- connected with n − 1 edges;
- no cycle and n − 1 edges;
- exactly one path between any two vertices.

**Rooted m-ary tree.** In a *full* m-ary tree with i internal vertices: n = mi + 1 and leaves = (m − 1)i + 1. A knockout with 64 players is a full binary tree with 64 leaves, so it has **63** matches.

**Traversals**

```mermaid
flowchart TD
  A((−)) --> B((×))
  A --> C((d))
  B --> D((+))
  B --> E((c))
  D --> F((a))
  D --> G((b))
```

| Order | Rule | Result |
|---|---|---|
| Preorder (prefix) | Root, left, right | − × + a b c d |
| Inorder (infix) | Left, root, right | ((a + b) × c) − d |
| Postorder (postfix) | Left, right, root | a b + c × d − |

### Prefix codes and Huffman

**Start here.** Give short codes to common letters. In a *prefix code* no code is the start of another, so no separator is needed.

**Worked example.** Frequencies a 5, b 3, c 2, d 1. Join the two smallest each time: d + c = 3, then b + 3 = 6, then a + 6 = 11.

```mermaid
flowchart TD
  R((11)) -->|0| A["a : 5"]
  R -->|1| X((6))
  X -->|0| B["b : 3"]
  X -->|1| Y((3))
  Y -->|0| C["c : 2"]
  Y -->|1| D["d : 1"]
```

Codes: a = 0, b = 10, c = 110, d = 111. Total bits = 5 + 6 + 6 + 3 = **20**, which is also 3 + 6 + 11. Two-bit fixed codes need 22.

**Kraft:** a binary prefix code with lengths l₁, l₂, … exists if and only if Σ 2^(−lᵢ) ≤ 1.

### Spanning trees and cut-sets

A **spanning tree** joins all vertices with n − 1 edges. A *minimum* one has the least total weight.

**Kruskal on the graph of the shortest-path section:** take 1 (B–C), 2 (A–C), 3 (D–E). Skip 4 (A–B), which makes a cycle. Take 5 (B–D). Total = **11**.

- **Cayley:** Kₙ has nⁿ⁻² labelled spanning trees. K₄ has **16**. Kₘ,ₙ has mⁿ⁻¹·nᵐ⁻¹.
- **Kirchhoff:** any cofactor of (degree matrix − adjacency matrix) counts the spanning trees.
- **Trap.** A minimum spanning tree does not give shortest paths.

A **cut-set** is a *smallest possible* set of edges whose removal disconnects the graph: no part of it does the job alone.

- Every cut-set shares at least one edge with every spanning tree.
- A cut-set and a cycle share an **even** number of edges.
- For a spanning tree: n − 1 *fundamental cut-sets* (one for each tree edge) and E − n + 1 *fundamental cycles* (one for each other edge).

### Expert notes

- **Isomorphism:** equal V, E and degree sequence are *necessary*, not enough. C₆ and two separate triangles agree on all three.
- A graph is **self-complementary** only if n mod 4 is 0 or 1.
- **König:** in a bipartite graph, maximum matching = minimum vertex cover.

## Recall

**A simple graph has 9 edges and every vertex has degree 3. How many vertices are there?**

**6**. 18/3.

---

**A connected planar graph has 10 vertices and 15 edges. How many regions are there?**

**7**. 2 − 10 + 15.

---

**Does K₄ have an Euler circuit?**

**No**. Each vertex has degree 3, which is odd.

---

**How many labelled spanning trees does K₅ have?**

**125**. 5³.

---

**A full binary tree has 20 internal vertices. How many leaves does it have?**

**21**.
