# Complexity theory

Which problems are hard: P, NP, NP-complete, reductions, Cook’s theorem

## Start

### The idea in one minute

Solving a Sudoku may take an hour, but checking a finished one takes a minute. Is everything that is easy to check also easy to solve? Nobody knows. That is the P versus NP question.

### Words you need first

| Word | Meaning |
|---|---|
| **Polynomial time** | n, n², n³ steps: practical |
| **Exponential** | 2ⁿ steps: impractical for large n |
| **Decision problem** | answer yes or no |
| **Certificate** | a proof that is easy to check |
| **Reduction** | turning one problem into another |

### The whole picture

```mermaid
flowchart LR
P[P: easy to solve] --> N[NP: easy to check]
C[NP-complete: hardest in NP] --> N
C --> H[NP-hard: at least as hard]
```

### Class P

Problems with a polynomial-time solution: sorting, shortest path, primality test.

**Where it is used**

- Problems that computers solve every day, even for large inputs

### Class NP

Problems whose yes-answer can be checked in polynomial time.

**Where it is used**

- Timetables, packing, routes, puzzles

> **Common mistake:** NP does not mean "not polynomial". It means nondeterministic polynomial. P is inside NP.

### NP-hard and NP-complete

NP-hard: every NP problem can be reduced to it. NP-complete: NP-hard and also in NP.

**Example:** SAT, 3-SAT, clique, vertex cover, Hamiltonian circuit, subset sum.

**Advantages**

- Knowing it saves you from hunting for a perfect quick method

**Disadvantages and limits**

- No fast exact method is known

### Reducibility

Show A ≤ B: change each A question into a B question. Then B is at least as hard as A.

**Advantages**

- One proof carries over to many problems

> **Common mistake:** To prove B hard, reduce a known hard problem TO B, not from B.

### What to do with hard problems

Accept a nearly best answer, use randomness, solve small cases exactly, or use a special case.

**Where it is used**

- Airline plans, delivery routes, chip design

## Lesson

### First walk-through

Some problems can be solved quickly. For others nobody knows a quick way. **Complexity theory** sorts them.

- **P:** solvable quickly (in polynomial time, such as n²). Sorting, shortest path.
- **NP:** a given answer can be **checked** quickly. A filled Sudoku is easy to check, even if it is hard to solve.
- **NP-hard:** at least as hard as everything in NP.
- **NP-complete:** in NP **and** NP-hard. The hardest ones inside NP.

Every P problem is in NP. Whether **P = NP** is a famous open question.

**Reduction A ≤p B:** turn A into B quickly. Then B is at least as hard as A.

- If B is in P, then A is in P.
- If A is NP-hard, then B is NP-hard.

**Cook's theorem:** SAT (can a logic formula be made true?) is NP-complete. It was the first one.

**Other NP-complete problems:** 3-SAT, clique, vertex cover, Hamiltonian cycle, subset sum, graph 3-colouring, travelling salesman (yes/no form).

**Worked example.** To prove problem X is NP-complete: 1. Show an answer to X can be checked quickly, so X is in NP. 2. Take a known NP-complete problem and reduce it **to** X. The direction matters.

**Worked example.** n dots: a set S is independent (no edges inside) exactly when the other dots form a vertex cover. So with 10 dots and a largest independent set of 6, the smallest vertex cover is 4.

**Exam tip.** 2-SAT and 2-colouring are in P. 3-SAT and 3-colouring are NP-complete. The halting problem is NP-hard but not in NP.

**Quick check.** If one NP-complete problem is solved in polynomial time, what follows?

<details>
<summary>Show the answer</summary>

P = NP.

</details>

### Lower bounds and comparison trees

How quick can sorting ever be? Draw every comparison as a fork with two ways: a **decision tree**. It needs at least n! leaves, one for each possible order. A tree with that many leaves has height at least log₂(n!), which is about n log n.

**Worked example.** 3 items: 3! = 6 leaves, so at least ⌈log₂ 6⌉ = 3 comparisons. For 5 items: ⌈log₂ 120⌉ = 7.

**Worked example.** Searching a sorted list of n: at least ⌈log₂(n + 1)⌉ comparisons.

**Lower bound by reduction:** if a quick method for problem B would give a quick method for sorting, then B cannot be quicker than sorting. Example: finding the **convex hull** needs at least n log n.

### P, NP, NP-hard and NP-complete, with a picture

```mermaid
flowchart TD
  H[NP-hard: at least as hard as all of NP] --- C[NP-complete: in both]
  C --- N[NP: answers can be checked quickly]
  N --- P[P: can be solved quickly]
```

This picture assumes P ≠ NP, which most people believe but nobody has proved.

| Easy (P) | Similar but hard (NP-complete) |
|---|---|
| Shortest path | Longest simple path |
| Euler circuit | Hamilton circuit |
| 2-SAT | 3-SAT |
| 2-colouring | 3-colouring |
| Minimum spanning tree | Travelling salesman (yes/no form) |
| Fractional knapsack | 0/1 knapsack (yes/no form) |

### What NP does and does not say

If a problem is in NP, it can be solved in **non-deterministic polynomial** time, in **exponential** time and with **polynomial memory**. Whether it can be solved in deterministic polynomial time is **not known** in general.

**co-NP** holds the opposites of NP problems. P lies inside both. If P = NP, then NP = co-NP.

### Reducibility, worked

**Clique to vertex cover.** A **clique** is a group where all know each other. The **complement graph** joins those who were not joined.

```mermaid
flowchart TD
  N0["Problem A"] --> N1
  N1["Change quickly into problem B"] --> N2
  N2["Solve B"] --> N3
  N3["Answer for A. So B is at least as hard as A"]
```

G has a clique of size k exactly when its complement has a vertex cover of size n − k.

**Worked example.** n = 6 and a largest clique of 4: the complement has a smallest vertex cover of 2.

So a quick method for vertex cover would give one for clique. **Direction:** known hard problem → new problem.

**co-NP:** problems where a "no" answer can be checked quickly, such as "is this formula always true?".

**Pseudo-polynomial:** knapsack takes O(nW). It looks quick, but W may be a huge number written in a few digits, so it is not truly polynomial.

### SAT versions, and the circle of reductions

| Problem | Class |
|---|---|
| 2-SAT, Horn-SAT | P |
| SAT, 3-SAT, circuit SAT | NP-complete |
| "Is a DNF formula satisfiable?" | P: check each group |
| "Is a formula always true?" | co-NP-complete |

Deciding whether a Boolean function of n variables can be 1 needs up to 2ⁿ rows by trying all; no quick general method is known.

**NP-complete and NP-hard:** every NP-complete problem is NP-hard, but not the other way round. If P = NP, all NP-complete problems are in P.

## Examples

### Which class, and what follows?

P: solved quickly. NP: a given answer is checked quickly. NP-complete: the hardest in NP.

**1.** Sorting a list.

<details><summary>Show the working</summary>

- O(n log n) is polynomial.
- **P**

</details>

**2.** Finding the shortest path with weights that are not negative.

<details><summary>Show the working</summary>

- Dijkstra’s method is polynomial.
- **P**

</details>

**3.** Finding an Euler circuit.

<details><summary>Show the working</summary>

- Check that the graph is connected and all degrees are even.
- **P**

</details>

**4.** Is there a Hamiltonian cycle?

<details><summary>Show the working</summary>

- No polynomial method is known.
- **NP-complete**

</details>

**5.** 2-SAT.

<details><summary>Show the working</summary>

- It is solved with strongly connected components.
- **P**

</details>

**6.** 3-SAT.

<details><summary>Show the working</summary>

- SAT stays hard even with 3 letters in each clause.
- **NP-complete**

</details>

**7.** Can the graph be coloured with 2 colours?

<details><summary>Show the working</summary>

- It is the same as testing for a bipartite graph.
- **P**

</details>

**8.** Can the graph be coloured with 3 colours?

<details><summary>Show the working</summary>

- One more colour makes it hard.
- **NP-complete**

</details>

**9.** The halting problem.

<details><summary>Show the working</summary>

- It cannot be decided at all.
- **NP-hard, but not in NP**

</details>

**10.** Is this number prime?

<details><summary>Show the working</summary>

- The AKS test of 2002 is polynomial.
- **P**

</details>

**11.** Travelling salesman: is there a tour of length at most k?

<details><summary>Show the working</summary>

- This is the yes-or-no form.
- **NP-complete**

</details>

**12.** Travelling salesman: find the shortest tour.

<details><summary>Show the working</summary>

- It is not a yes-or-no problem, so it is not itself in NP.
- **NP-hard**

</details>

**13.** Minimum spanning tree.

<details><summary>Show the working</summary>

- Kruskal and Prim are polynomial.
- **P**

</details>

**14.** 0/1 knapsack, yes-or-no form.

<details><summary>Show the working</summary>

- O(nW) is only pseudo-polynomial, because W is written in few bits.
- **NP-complete**

</details>

**15.** A is in P, and B reduces to A in polynomial time. What about B?

<details><summary>Show the working</summary>

- Change B to A, then solve A.
- **B is in P**

</details>

**16.** A is NP-complete, and A reduces to B in polynomial time. What about B?

<details><summary>Show the working</summary>

- B is at least as hard as A.
- **B is NP-hard**

</details>

**17.** A is NP-complete and is solved in polynomial time. What follows?

<details><summary>Show the working</summary>

- Every problem in NP reduces to A.
- **P = NP**

</details>

**18.** B is NP-hard and is in NP. What is B?

<details><summary>Show the working</summary>

- This is the definition.
- **NP-complete**

</details>

**19.** A graph with 10 vertices has a largest clique of 4. What is the largest independent set of its complement?

<details><summary>Show the working</summary>

- A clique in G is an independent set in the complement.
- **4**

</details>

**20.** A graph with 10 vertices has a smallest vertex cover of 6. What is its largest independent set?

<details><summary>Show the working</summary>

- The two sizes add up to the number of vertices.
- **4**

</details>

## Remember

### Lower bound theory

**Start here.** An algorithm shows that a problem is *not harder* than something. A lower bound shows that **no** algorithm can do better. When the two meet, the algorithm is optimal.

#### Comparison trees

Each comparison has two results, so an algorithm is a binary tree. Each possible answer needs a leaf.

```mermaid
flowchart TD
  A{"a < b?"} -->|Yes| B{"b < c?"}
  A -->|No| C{"a < c?"}
  B -->|Yes| D["a b c"]
  B -->|No| E{"a < c?"}
  E -->|Yes| F["a c b"]
  E -->|No| G["c a b"]
  C -->|Yes| H["b a c"]
  C -->|No| I{"b < c?"}
  I -->|Yes| J["b c a"]
  I -->|No| K["c b a"]
```

Sorting 3 items has 3! = 6 answers, so the height is at least ⌈log₂ 6⌉ = **3**.

| Problem | Answers | Bound |
|---|---|---|
| Sort n items | n! | ⌈log₂ n!⌉ = Ω(n log n) |
| Search a sorted list | n + 1 | ⌈log₂(n + 1)⌉ |
| Merge two lists of n | C(2n, n) | about 2n; exactly 2n − 1 |
| Find the maximum | – | n − 1, since every other item must lose once |

**Trap.** Counting and radix sort do not break the bound. They do not work by *comparing* items.

#### Lower bounds by reduction

If a hard problem A can be solved with the help of B plus little extra work, then B is at least as hard.

**Example.** To sort x₁, …, xₙ, make points (xᵢ, xᵢ²) on a parabola and find their convex hull. Reading round the hull gives the sorted order. So the convex hull needs **Ω(n log n)**. Element uniqueness and closest pair have the same bound.

### P and NP

**Start here.** A sudoku can be hard to solve but is quick to check. **P** = quick to *solve*. **NP** = a "yes" is quick to *check* if someone gives you the solution.

| Class | Meaning |
|---|---|
| P | Solved in polynomial time |
| NP | A yes-answer has a proof that is checked in polynomial time |
| co-NP | A no-answer has such a proof |
| NP-hard | At least as hard as everything in NP |
| NP-complete | In NP **and** NP-hard |

The picture if P ≠ NP, as most people believe:

```mermaid
flowchart LR
  subgraph NP
    P["P: shortest path, MST, 2-SAT"]
    C["NP-complete: SAT, clique, TSP decision"]
  end
  C --- H["NP-hard outside NP: halting problem"]
```

- P ⊆ NP and P ⊆ co-NP are **proved**. P = NP is an **open** question.
- If *one* NP-complete problem is in P, then P = NP.
- NP means *nondeterministic polynomial*, not "non-polynomial".

### Reductions

A ≤ₚ B: turn any case of A into a case of B in polynomial time, with the same yes/no answer. So **B is at least as hard as A**.

| Known | Conclusion |
|---|---|
| A ≤ₚ B and B in P | A in P |
| A ≤ₚ B and A NP-hard | B NP-hard |
| A ≤ₚ B and B NP-hard | **Nothing** about A |

**To prove X NP-complete:** (1) show X is in NP; (2) reduce a *known* NP-complete problem **to X**. The wrong direction is the most common mistake.

```mermaid
flowchart LR
  S["SAT (Cook-Levin)"] --> T[3-SAT]
  T --> C[Clique]
  C --> V[Vertex cover]
  V --> H[Hamiltonian cycle]
  H --> TSP
  T --> SS[Subset sum]
  T --> G[3-colouring]
```

**Worked reduction: independent set and vertex cover.** In a graph, S is *independent* if no edge joins two of its members. Then every edge has an end outside S, so V − S is a *vertex cover*. The reverse also holds. So a graph with 10 vertices has an independent set of size 4 if and only if it has a vertex cover of size **6**.

**Clique.** A clique in G is an independent set in the complement of G.

### Near neighbours

Small changes jump the border:

| In P | NP-complete |
|---|---|
| 2-SAT | 3-SAT |
| 2-colouring | 3-colouring |
| Euler circuit | Hamiltonian cycle |
| Shortest path | Longest simple path |
| Fractional knapsack | 0/1 knapsack |
| Minimum spanning tree | Travelling salesman |
| Linear programming | Integer programming |
| 2-D matching | 3-D matching |

### What to do with a hard problem

Use small inputs, special cases, approximation, heuristics, randomisation or branch and bound.

**Expert note**

- **Weakly** NP-complete problems (knapsack, subset sum) have pseudo-polynomial algorithms. **Strongly** NP-complete ones (TSP, 3-partition, bin packing) do not, unless P = NP.
- If P ≠ NP, there are problems in NP that are neither in P nor NP-complete (Ladner). Factoring and graph isomorphism are candidates.
- P ⊆ NP ⊆ PSPACE = NPSPACE ⊆ EXPTIME.

## Recall

**What is the least worst-case number of comparisons that the tree argument gives for sorting 5 items?**

**7**. log₂ 120 = 6.9.

---

**A is NP-complete, and A ≤ₚ B. B is in NP. What is B?**

**NP-complete**.

---

**A graph has 12 vertices and its smallest vertex cover has 7. How large is its largest independent set?**

**5**.

---

**Is every problem in P also in co-NP?**

**Yes**. P is closed under complement.
