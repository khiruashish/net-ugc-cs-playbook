# Design techniques

Divide and conquer, greedy, dynamic programming, backtracking, branch and bound

## Start

### The idea in one minute

To give ₹70 back, a shopkeeper takes the biggest note first: 50, then 20. That is greedy. Not every problem can be solved so simply, so there are several ways of thinking.

### Words you need first

| Word | Meaning |
|---|---|
| **Subproblem** | a smaller problem of the same kind |
| **Overlap** | the same subproblem again |
| **Optimal** | best possible |
| **Prune** | cut off useless branches |
| **Bound** | a limit that helps to cut |

### The whole picture

```mermaid
flowchart TD
R["Design techniques"]
R --> A0["Divide and conquer"]
R --> A1["Dynamic programming"]
R --> A2["Greedy"]
R --> A3["Backtracking"]
R --> A4["Branch and bound"]
```

### Divide and conquer: the basics

Break into parts, solve each, join the answers.

**Advantages**

- Often fast
- Parts can run in parallel

**Disadvantages and limits**

- Recursion needs stack
- Wasteful if parts overlap

**Where it is used**

- Merge sort, quick sort, binary search, Strassen

### Dynamic programming: the basics

Solve each small problem once and write down the answer.

**Picture it:** You note that 1+1+1+1+1 = 5. Asked for one more, you say 6 without counting again.

**Advantages**

- Finds the true best
- Exponential work can become polynomial

**Disadvantages and limits**

- Needs memory
- Finding the formula is hard

**Where it is used**

- Shortest paths, knapsack, comparing texts, matrix chain

### Greedy algorithms

Take the best-looking choice now and never look back.

**Advantages**

- Simple and quick

**Disadvantages and limits**

- **Often wrong:** coins 1, 3, 4 and amount 6: greedy gives 4+1+1, best is 3+3

**Where it is used**

- Kruskal, Prim, Huffman, Dijkstra, fractional knapsack

### Backtracking: the basics

Try, go on, and return when it cannot work.

**Picture it:** A maze: at a dead end, go back to the last crossing.

```mermaid
flowchart TD
S[Start] --> A[Choice 1]
S --> B[Choice 2]
A --> X[Dead end: go back]
B --> C[Choice 2a: dead end]
B --> D[Choice 2b: solution]
```

**Advantages**

- Finds all answers
- Little memory

**Disadvantages and limits**

- Can take exponential time

**Where it is used**

- Sudoku, n queens, puzzles

### Branch and bound: the basics

Like backtracking for best-answer problems: skip a branch if even its best case is worse than what you have.

**Advantages**

- Exact answer, much is cut away

**Disadvantages and limits**

- Worst case still exponential

**Where it is used**

- Travelling salesman, integer programming

### Lower bounds: comparison trees

How good can any method be? Each comparison gives yes or no. Sorting has n! possible orders, so at least log₂(n!) questions, which is of order n log n.

**Advantages**

- You know when to stop searching for something better

**Disadvantages and limits**

- Holds only for methods that compare

### Lower bounds through reductions

If a hard problem can be turned quickly into yours, yours is at least as hard.

**Where it is used**

- Convex hull is at least as hard as sorting

## Lesson

### First walk-through

These are general ways to attack a problem.

- **Divide and conquer:** break into parts, solve each, join. Merge sort, quick sort, binary search, Strassen's matrix method (about n^2.81).
- **Greedy:** take the best-looking choice now and never go back. Works for some problems only: fractional knapsack, Huffman coding, Kruskal, Prim, Dijkstra, job sequencing.
- **Dynamic programming (DP):** when small parts repeat, solve each once and remember it. 0/1 knapsack, longest common subsequence, matrix chain, Floyd-Warshall.
- **Backtracking:** try, and step back when stuck, as in a maze. N-queens, graph colouring, Sudoku.
- **Branch and bound:** like backtracking for best-answer problems, dropping choices that cannot beat the best so far. Travelling salesman.

**DP needs two things:** **overlapping subproblems** and **optimal substructure** (best answers are built from best smaller answers).

**Worked example.** Fractional knapsack, capacity 50. Items (value, weight): (60,10), (100,20), (120,30). Value per kg: 6, 5, 4. Take the first two fully (30 kg, 160), then 20 of 30 kg of the third: 80. Total 240.

**Worked example.** The same with whole items only (0/1): best is the second and third: 220. Greedy would give 160, so 0/1 needs DP.

**Worked example.** Huffman with a:5, b:2, c:1, d:1: join c+d = 2, then b with it = 4, then a = 9. Bits: a 1, b 2, c 3, d 3. Total = 5 + 4 + 3 + 3 = 15 bits.

**Exam tip.** LCS and 0/1 knapsack take O(mn) and O(nW). Matrix chain takes O(n³).

**Quick check.** Why does DP beat plain recursion for Fibonacci numbers?

<details>
<summary>Show the answer</summary>

It stores each answer, so nothing is worked out twice.

</details>

### Divide and conquer, more examples

```mermaid
flowchart TD
  N0["Divide into smaller problems"] --> N1
  N1["Solve each one the same way"] --> N2
  N2["Combine the answers"]
```

- **Maximum and minimum together:** 3n/2 − 2 comparisons instead of 2n − 2. For 8 items 10, not 14.
- **Strassen:** multiplies 2 × 2 blocks with 7 multiplications, not 8.
- **Karatsuba:** multiplies long numbers in about n^1.58.
- **Closest pair of points:** O(n log n).

### Greedy: activity selection and job sequencing

**Activity selection:** the most meetings in one room. Always take the one that **ends first**.

**Worked example.** Meetings (1–4), (3–5), (0–6), (5–7), (8–9). Take 1–4, then 5–7, then 8–9: three.

**Job sequencing with deadlines:** sort by profit and put each job in the latest free slot before its deadline.

**Worked example.** Jobs (profit, deadline): A (100, 2), B (19, 1), C (27, 2), D (25, 1), E (15, 3). A in slot 2, C in slot 1, E in slot 3. Total = **142**.

**When is greedy right?** When a best first choice is always part of some best answer (**greedy choice property**).

### Memoisation, and four ways to Fibonacci

**Memoisation:** work from the top, but write each answer in a table and look there first. **Tabulation:** fill the table from the bottom. Both are dynamic programming and need **overlapping** smaller problems.

| Fibonacci number n | Steps |
|---|---|
| Plain recursion | Θ(φⁿ), φ ≈ 1.618 |
| Memoisation or tabulation | Θ(n) |
| Powers of the matrix (1 1; 1 0) by squaring | Θ(log n) |

**Worked example.** Plain recursion for f(5) calls f(2) three times. With a table each value is worked out only once.

Merge sort gains nothing from a table, because its smaller problems are all different.

### Dynamic programming: LCS, worked

Longest common subsequence of ABCB and BDCB. If the letters match: diagonal + 1. Otherwise: the larger of up and left.

| | – | B | D | C | B |
|---|---|---|---|---|---|
| **–** | 0 | 0 | 0 | 0 | 0 |
| **A** | 0 | 0 | 0 | 0 | 0 |
| **B** | 0 | 1 | 1 | 1 | 1 |
| **C** | 0 | 1 | 1 | 2 | 2 |
| **B** | 0 | 1 | 1 | 2 | 3 |

Length **3**: BCB.

### Dynamic programming: 0/1 knapsack, worked

Capacity 5. Items (weight, value): (2, 3), (3, 4), (4, 5).

| Items used | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| None | 0 | 0 | 0 | 0 | 0 | 0 |
| First | 0 | 0 | 3 | 3 | 3 | 3 |
| First two | 0 | 0 | 3 | 4 | 4 | 7 |
| All | 0 | 0 | 3 | 4 | 5 | 7 |

Best value **7**, with the first two items. Rule: the larger of "skip it" and "take it + best for the room left".

### Dynamic programming: matrix chain, worked

A is 10 × 30, B is 30 × 5, C is 5 × 60.

- (AB)C: 10×30×5 + 10×5×60 = 1500 + 3000 = **4500**
- A(BC): 30×5×60 + 10×30×60 = 9000 + 18,000 = 27,000

The same answer with six times less work. The number of ways to bracket n matrices is the Catalan number of n − 1: 5 ways for 4 matrices.

### Backtracking: N queens

Put N queens so that none attacks another. Place one in each row; if a row has no safe place, go back and move the last queen. For 4 queens there are **2** solutions; for 8 queens there are 92. For 2 and 3 there are none.

```mermaid
flowchart TD
  A["Place a queen in the next row"] --> S{"Safe?"}
  S -->|Yes| N{"Last row?"}
  S -->|No| T["Try the next column, or go back a row"]
  T --> A
  N -->|No| A
  N -->|Yes| D["Solution"]
```

```text
. Q . .
. . . Q
Q . . .
. . Q .
```

**Other uses:** subset sum, graph colouring, Hamilton circuits, mazes.

### Branch and bound

It works like backtracking for "best" problems. For each branch, work out a **bound**: the best it could possibly give. If this is not better than the best answer found, cut it.

**Order of search:** FIFO (queue), LIFO (stack) or **least cost** (most promising first). **Uses:** 0/1 knapsack, travelling salesman, assignment, 15-puzzle.

| | Backtracking | Branch and bound |
|---|---|---|
| Finds | Any or all valid answers | The best answer |
| Search | Depth first | Often best first |
| Cuts by | Broken rules | Bounds |

### Which method is which paradigm?

| Paradigm | Problems |
|---|---|
| Greedy | Dijkstra, Prim, Kruskal, Huffman, fractional knapsack, job sequencing |
| Dynamic programming | Floyd-Warshall, Bellman-Ford, LCS, matrix chain, 0/1 knapsack, optimal BST |
| Divide and conquer | Merge sort, quick sort, binary search, Strassen |
| Backtracking | N queens, colouring, Hamilton circuit |
| Branch and bound | TSP, integer programming |

**Optimal BST:** put often-searched keys near the top. With n keys it takes O(n³), or O(n²) with Knuth's trick.

**Worked example.** Matrix chain with sizes 5, 10, 3, 12: (A₁A₂)A₃ = 5×10×3 + 5×3×12 = 150 + 180 = **330**. A₁(A₂A₃) = 360 + 600 = 960.

### Steps and limits of the methods

**Dynamic programming, in order:** describe the best answer → write it from smaller answers → compute from the bottom up → read off the choices. The first step (structure of the best answer) is shared with greedy.

**Weak points of greedy:** it chooses locally, never goes back, and may miss the best. It does not always fail for hard problems: it often gives a fair approximation.

**Bitonic tour:** a round trip that goes only left to right and then only right to left; dynamic programming solves it in O(n²), although the general travelling salesman problem is hard.

## Examples

### Knapsack: fractional and 0/1

Fractional: be greedy by value per unit weight. 0/1: greedy can fail, so use the table.

**1.** Fractional knapsack: room 9, weights 5, 6, 3, 1, values 10, 27, 14, 16. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 2, 4.5, 4.67, 16
- Take all of item 4: value 16, room left 8
- Take all of item 3: value 14, room left 5
- Take 5/6 of item 2: value 22.5, room left 0
- **52.5**

</details>

**2.** 0/1 knapsack: room 9, weights 5, 1, 5, values 40, 12, 28. Find the best value.

<details><summary>Show the working</summary>

- Best value for room 0, 1, 2, …, 9, adding one item at a time:
- With items 1 to 1: 0, 0, 0, 0, 0, 40, 40, 40, 40, 40
- With items 1 to 2: 0, 12, 12, 12, 12, 40, 52, 52, 52, 52
- With items 1 to 3: 0, 12, 12, 12, 12, 40, 52, 52, 52, 52
- **52**, by taking items 1, 2

</details>

**3.** Fractional knapsack: room 10, weights 7, 6, 2, values 19, 35, 15. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 2.71, 5.83, 7.5
- Take all of item 3: value 15, room left 8
- Take all of item 2: value 35, room left 2
- Take 2/7 of item 1: value 5.43, room left 0
- **55.43**

</details>

**4.** 0/1 knapsack: room 10, weights 3, 2, 7, 4, values 9, 9, 8, 15. Find the best value.

<details><summary>Show the working</summary>

- Best value for room 0, 1, 2, …, 10, adding one item at a time:
- With items 1 to 1: 0, 0, 0, 9, 9, 9, 9, 9, 9, 9, 9
- With items 1 to 2: 0, 0, 9, 9, 9, 18, 18, 18, 18, 18, 18
- With items 1 to 3: 0, 0, 9, 9, 9, 18, 18, 18, 18, 18, 18
- With items 1 to 4: 0, 0, 9, 9, 15, 18, 24, 24, 24, 33, 33
- **33**, by taking items 1, 2, 4

</details>

**5.** 0/1 knapsack: room 11, weights 2, 6, 6, 5, values 14, 39, 10, 21. Find the best value.

<details><summary>Show the working</summary>

- Best value for room 0, 1, 2, …, 11, adding one item at a time:
- With items 1 to 1: 0, 0, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14
- With items 1 to 2: 0, 0, 14, 14, 14, 14, 39, 39, 53, 53, 53, 53
- With items 1 to 3: 0, 0, 14, 14, 14, 14, 39, 39, 53, 53, 53, 53
- With items 1 to 4: 0, 0, 14, 14, 14, 21, 39, 39, 53, 53, 53, 60
- **60**, by taking items 2, 4

</details>

**6.** Fractional knapsack: room 10, weights 5, 1, 5, 1, values 24, 40, 6, 31. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 4.8, 40, 1.2, 31
- Take all of item 2: value 40, room left 9
- Take all of item 4: value 31, room left 8
- Take all of item 1: value 24, room left 3
- Take 3/5 of item 3: value 3.6, room left 0
- **98.6**

</details>

**7.** Fractional knapsack: room 7, weights 1, 1, 5, 4, values 13, 37, 24, 39. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 13, 37, 4.8, 9.75
- Take all of item 2: value 37, room left 6
- Take all of item 1: value 13, room left 5
- Take all of item 4: value 39, room left 1
- Take 1/5 of item 3: value 4.8, room left 0
- **93.8**

</details>

**8.** 0/1 knapsack: room 10, weights 1, 5, 3, 5, values 22, 16, 32, 26. Find the best value.

<details><summary>Show the working</summary>

- Best value for room 0, 1, 2, …, 10, adding one item at a time:
- With items 1 to 1: 0, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22
- With items 1 to 2: 0, 22, 22, 22, 22, 22, 38, 38, 38, 38, 38
- With items 1 to 3: 0, 22, 22, 32, 54, 54, 54, 54, 54, 70, 70
- With items 1 to 4: 0, 22, 22, 32, 54, 54, 54, 54, 58, 80, 80
- **80**, by taking items 1, 3, 4

</details>

**9.** Fractional knapsack: room 8, weights 4, 1, 3, 5, values 27, 7, 5, 10. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 6.75, 7, 1.67, 2
- Take all of item 2: value 7, room left 7
- Take all of item 1: value 27, room left 3
- Take 3/5 of item 4: value 6, room left 0
- **40**

</details>

**10.** Fractional knapsack: room 7, weights 6, 4, 2, 2, values 14, 32, 38, 14. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 2.33, 8, 19, 7
- Take all of item 3: value 38, room left 5
- Take all of item 2: value 32, room left 1
- Take 1/2 of item 4: value 7, room left 0
- **77**

</details>

**11.** 0/1 knapsack: room 9, weights 7, 4, 2, 3, values 29, 35, 17, 30. Find the best value.

<details><summary>Show the working</summary>

- Best value for room 0, 1, 2, …, 9, adding one item at a time:
- With items 1 to 1: 0, 0, 0, 0, 0, 0, 0, 29, 29, 29
- With items 1 to 2: 0, 0, 0, 0, 35, 35, 35, 35, 35, 35
- With items 1 to 3: 0, 0, 17, 17, 35, 35, 52, 52, 52, 52
- With items 1 to 4: 0, 0, 17, 30, 35, 47, 52, 65, 65, 82
- **82**, by taking items 2, 3, 4

</details>

**12.** Fractional knapsack: room 7, weights 5, 7, 4, values 16, 9, 27. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 3.2, 1.29, 6.75
- Take all of item 3: value 27, room left 3
- Take 3/5 of item 1: value 9.6, room left 0
- **36.6**

</details>

**13.** Fractional knapsack: room 12, weights 6, 2, 6, values 10, 14, 20. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 1.67, 7, 3.33
- Take all of item 2: value 14, room left 10
- Take all of item 3: value 20, room left 4
- Take 4/6 of item 1: value 6.67, room left 0
- **40.67**

</details>

**14.** 0/1 knapsack: room 11, weights 6, 2, 3, 2, values 18, 21, 25, 23. Find the best value.

<details><summary>Show the working</summary>

- Best value for room 0, 1, 2, …, 11, adding one item at a time:
- With items 1 to 1: 0, 0, 0, 0, 0, 0, 18, 18, 18, 18, 18, 18
- With items 1 to 2: 0, 0, 21, 21, 21, 21, 21, 21, 39, 39, 39, 39
- With items 1 to 3: 0, 0, 21, 25, 25, 46, 46, 46, 46, 46, 46, 64
- With items 1 to 4: 0, 0, 23, 25, 44, 48, 48, 69, 69, 69, 69, 69
- **69**, by taking items 2, 3, 4

</details>

**15.** Fractional knapsack: room 8, weights 6, 3, 1, 7, values 28, 27, 38, 13. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 4.67, 9, 38, 1.86
- Take all of item 3: value 38, room left 7
- Take all of item 2: value 27, room left 4
- Take 4/6 of item 1: value 18.67, room left 0
- **83.67**

</details>

**16.** Fractional knapsack: room 12, weights 6, 5, 7, 2, values 39, 14, 13, 16. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 6.5, 2.8, 1.86, 8
- Take all of item 4: value 16, room left 10
- Take all of item 1: value 39, room left 4
- Take 4/5 of item 2: value 11.2, room left 0
- **66.2**

</details>

**17.** Fractional knapsack: room 10, weights 7, 6, 2, values 11, 35, 6. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 1.57, 5.83, 3
- Take all of item 2: value 35, room left 4
- Take all of item 3: value 6, room left 2
- Take 2/7 of item 1: value 3.14, room left 0
- **44.14**

</details>

**18.** Fractional knapsack: room 9, weights 6, 7, 5, values 10, 13, 19. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 1.67, 1.86, 3.8
- Take all of item 3: value 19, room left 4
- Take 4/7 of item 2: value 7.43, room left 0
- **26.43**

</details>

**19.** 0/1 knapsack: room 6, weights 5, 3, 3, 5, values 6, 13, 8, 38. Find the best value.

<details><summary>Show the working</summary>

- Best value for room 0, 1, 2, …, 6, adding one item at a time:
- With items 1 to 1: 0, 0, 0, 0, 0, 6, 6
- With items 1 to 2: 0, 0, 0, 13, 13, 13, 13
- With items 1 to 3: 0, 0, 0, 13, 13, 13, 21
- With items 1 to 4: 0, 0, 0, 13, 13, 38, 38
- **38**, by taking item 4

</details>

**20.** Fractional knapsack: room 11, weights 7, 7, 5, 1, values 16, 34, 14, 19. Find the best value.

<details><summary>Show the working</summary>

- Value per unit: 2.29, 4.86, 2.8, 19
- Take all of item 4: value 19, room left 10
- Take all of item 2: value 34, room left 3
- Take 3/5 of item 3: value 8.4, room left 0
- **61.4**

</details>

### Longest common subsequence

The letters must keep their order but need not be side by side. There can be more than one answer of the same length.

**1.** Find the longest common subsequence of ACCDA and DCCDCA.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- A: 0 0 0 0 0 1
- C: 0 1 1 1 1 1
- C: 0 1 2 2 2 2
- D: 1 1 2 3 3 3
- A: 1 1 2 3 3 4
- **Length 4**, for example CCDA

</details>

**2.** Find the longest common subsequence of ADCDCB and ADDBCB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- A: 1 1 1 1 1 1
- D: 1 2 2 2 2 2
- C: 1 2 2 2 3 3
- D: 1 2 3 3 3 3
- C: 1 2 3 3 4 4
- B: 1 2 3 4 4 5
- **Length 5**, for example ADDCB

</details>

**3.** Find the longest common subsequence of CDCAC and CAACB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- C: 1 1 1 1 1
- D: 1 1 1 1 1
- C: 1 1 1 2 2
- A: 1 2 2 2 2
- C: 1 2 2 3 3
- **Length 3**, for example CAC

</details>

**4.** Find the longest common subsequence of DCBCB and BDBD.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- D: 0 1 1 1
- C: 0 1 1 1
- B: 1 1 2 2
- C: 1 1 2 2
- B: 1 1 2 2
- **Length 2**, for example DB

</details>

**5.** Find the longest common subsequence of BACAB and BBBADB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- B: 1 1 1 1 1 1
- A: 1 1 1 2 2 2
- C: 1 1 1 2 2 2
- A: 1 1 1 2 2 2
- B: 1 2 2 2 2 3
- **Length 3**, for example BAB

</details>

**6.** Find the longest common subsequence of BBDBD and CCDB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- B: 0 0 0 1
- B: 0 0 0 1
- D: 0 0 1 1
- B: 0 0 1 2
- D: 0 0 1 2
- **Length 2**, for example DB

</details>

**7.** Find the longest common subsequence of AAAAD and ADCACD.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- A: 1 1 1 1 1 1
- A: 1 1 1 2 2 2
- A: 1 1 1 2 2 2
- A: 1 1 1 2 2 2
- D: 1 2 2 2 2 3
- **Length 3**, for example AAD

</details>

**8.** Find the longest common subsequence of DABDCD and AAABB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- D: 0 0 0 0 0
- A: 1 1 1 1 1
- B: 1 1 1 2 2
- D: 1 1 1 2 2
- C: 1 1 1 2 2
- D: 1 1 1 2 2
- **Length 2**, for example AB

</details>

**9.** Find the longest common subsequence of DDCDAD and CBAA.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- D: 0 0 0 0
- D: 0 0 0 0
- C: 1 1 1 1
- D: 1 1 1 1
- A: 1 1 2 2
- D: 1 1 2 2
- **Length 2**, for example CA

</details>

**10.** Find the longest common subsequence of ABBDCB and DCBCCB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- A: 0 0 0 0 0 0
- B: 0 0 1 1 1 1
- B: 0 0 1 1 1 2
- D: 1 1 1 1 1 2
- C: 1 2 2 2 2 2
- B: 1 2 3 3 3 3
- **Length 3**, for example BCB

</details>

**11.** Find the longest common subsequence of CDBDD and BABBD.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- C: 0 0 0 0 0
- D: 0 0 0 0 1
- B: 1 1 1 1 1
- D: 1 1 1 1 2
- D: 1 1 1 1 2
- **Length 2**, for example BD

</details>

**12.** Find the longest common subsequence of BBCAAB and BCADD.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- B: 1 1 1 1 1
- B: 1 1 1 1 1
- C: 1 2 2 2 2
- A: 1 2 3 3 3
- A: 1 2 3 3 3
- B: 1 2 3 3 3
- **Length 3**, for example BCA

</details>

**13.** Find the longest common subsequence of DADAD and DDBDB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- D: 1 1 1 1 1
- A: 1 1 1 1 1
- D: 1 2 2 2 2
- A: 1 2 2 2 2
- D: 1 2 2 3 3
- **Length 3**, for example DDD

</details>

**14.** Find the longest common subsequence of CABABB and ADDBC.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- C: 0 0 0 0 1
- A: 1 1 1 1 1
- B: 1 1 1 2 2
- A: 1 1 1 2 2
- B: 1 1 1 2 2
- B: 1 1 1 2 2
- **Length 2**, for example AB

</details>

**15.** Find the longest common subsequence of CDCAD and BCBDCA.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- C: 0 1 1 1 1 1
- D: 0 1 1 2 2 2
- C: 0 1 1 2 3 3
- A: 0 1 1 2 3 4
- D: 0 1 1 2 3 4
- **Length 4**, for example CDCA

</details>

**16.** Find the longest common subsequence of BCAAC and AADBDC.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- B: 0 0 0 1 1 1
- C: 0 0 0 1 1 2
- A: 1 1 1 1 1 2
- A: 1 2 2 2 2 2
- C: 1 2 2 2 2 3
- **Length 3**, for example AAC

</details>

**17.** Find the longest common subsequence of BACACD and AABCBB.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- B: 0 0 1 1 1 1
- A: 1 1 1 1 1 1
- C: 1 1 1 2 2 2
- A: 1 2 2 2 2 2
- C: 1 2 2 3 3 3
- D: 1 2 2 3 3 3
- **Length 3**, for example AAC

</details>

**18.** Find the longest common subsequence of CBCDB and DDBC.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- C: 0 0 0 1
- B: 0 0 1 1
- C: 0 0 1 2
- D: 1 1 1 2
- B: 1 1 2 2
- **Length 2**, for example BC

</details>

**19.** Find the longest common subsequence of ABADAB and CCADC.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- A: 0 0 1 1 1
- B: 0 0 1 1 1
- A: 0 0 1 1 1
- D: 0 0 1 2 2
- A: 0 0 1 2 2
- B: 0 0 1 2 2
- **Length 2**, for example AD

</details>

**20.** Find the longest common subsequence of DDDCA and DCCACD.

<details><summary>Show the working</summary>

- Same letter: diagonal + 1. Otherwise: the larger of up and left. Row by row:
- D: 1 1 1 1 1 1
- D: 1 1 1 1 1 2
- D: 1 1 1 1 1 2
- C: 1 2 2 2 2 2
- A: 1 2 2 3 3 3
- **Length 3**, for example DCA

</details>

### Matrix chain multiplication

Multiplying p×q by q×r costs p × q × r. Add the costs for each way to place the brackets.

**1.** Matrices A, B, C, D have sizes 20×20, 20×4, 4×15, 15×2. What is the smallest number of multiplications for the product ABCD?

<details><summary>Show the working</summary>

- A(B(CD)): 1,080
- (AB)(CD): 1,880
- A((BC)D): 2,600
- ((AB)C)D: 3,400
- (A(BC))D: 7,800
- **1,080**, as A(B(CD))

</details>

**2.** Matrices A, B, C have sizes 2×3, 3×6, 6×5. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- (AB)C: 96
- A(BC): 120
- **96**, as (AB)C

</details>

**3.** Matrices A, B, C have sizes 20×5, 5×3, 3×8. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- (AB)C: 780
- A(BC): 920
- **780**, as (AB)C

</details>

**4.** Matrices A, B, C have sizes 10×8, 8×4, 4×4. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- A(BC): 448
- (AB)C: 480
- **448**, as A(BC)

</details>

**5.** Matrices A, B, C have sizes 10×8, 8×4, 4×10. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- (AB)C: 720
- A(BC): 1,120
- **720**, as (AB)C

</details>

**6.** Matrices A, B, C, D have sizes 6×20, 20×4, 4×3, 3×3. What is the smallest number of multiplications for the product ABCD?

<details><summary>Show the working</summary>

- (AB)(CD): 588
- ((AB)C)D: 606
- A(B(CD)): 636
- (A(BC))D: 654
- A((BC)D): 780
- **588**, as (AB)(CD)

</details>

**7.** Matrices A, B, C, D have sizes 8×15, 15×6, 6×2, 2×2. What is the smallest number of multiplications for the product ABCD?

<details><summary>Show the working</summary>

- A(B(CD)): 444
- (A(BC))D: 452
- A((BC)D): 480
- (AB)(CD): 840
- ((AB)C)D: 848
- **444**, as A(B(CD))

</details>

**8.** Matrices A, B, C have sizes 20×20, 20×8, 8×6. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- A(BC): 3,360
- (AB)C: 4,160
- **3,360**, as A(BC)

</details>

**9.** Matrices A, B, C have sizes 5×10, 10×10, 10×3. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- A(BC): 450
- (AB)C: 650
- **450**, as A(BC)

</details>

**10.** Matrices A, B, C have sizes 3×2, 2×2, 2×5. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- (AB)C: 42
- A(BC): 50
- **42**, as (AB)C

</details>

**11.** Matrices A, B, C, D have sizes 10×5, 5×20, 20×15, 15×4. What is the smallest number of multiplications for the product ABCD?

<details><summary>Show the working</summary>

- A(B(CD)): 1,800
- A((BC)D): 2,000
- (A(BC))D: 2,850
- (AB)(CD): 3,000
- ((AB)C)D: 4,600
- **1,800**, as A(B(CD))

</details>

**12.** Matrices A, B, C, D have sizes 10×15, 15×4, 4×3, 3×15. What is the smallest number of multiplications for the product ABCD?

<details><summary>Show the working</summary>

- (A(BC))D: 1,080
- ((AB)C)D: 1,170
- (AB)(CD): 1,380
- A((BC)D): 3,105
- A(B(CD)): 3,330
- **1,080**, as (A(BC))D

</details>

**13.** Matrices A, B, C have sizes 5×8, 8×6, 6×10. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- (AB)C: 540
- A(BC): 880
- **540**, as (AB)C

</details>

**14.** Matrices A, B, C, D have sizes 5×6, 6×4, 4×5, 5×3. What is the smallest number of multiplications for the product ABCD?

<details><summary>Show the working</summary>

- A(B(CD)): 222
- (AB)(CD): 240
- ((AB)C)D: 295
- A((BC)D): 300
- (A(BC))D: 345
- **222**, as A(B(CD))

</details>

**15.** Matrices A, B, C have sizes 20×5, 5×3, 3×2. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- A(BC): 230
- (AB)C: 420
- **230**, as A(BC)

</details>

**16.** Matrices A, B, C have sizes 15×2, 2×8, 8×6. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- A(BC): 276
- (AB)C: 960
- **276**, as A(BC)

</details>

**17.** Matrices A, B, C have sizes 10×5, 5×5, 5×20. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- (AB)C: 1,250
- A(BC): 1,500
- **1,250**, as (AB)C

</details>

**18.** Matrices A, B, C have sizes 8×20, 20×4, 4×2. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- A(BC): 480
- (AB)C: 704
- **480**, as A(BC)

</details>

**19.** Matrices A, B, C, D have sizes 6×10, 10×8, 8×10, 10×15. What is the smallest number of multiplications for the product ABCD?

<details><summary>Show the working</summary>

- ((AB)C)D: 1,860
- (A(BC))D: 2,300
- (AB)(CD): 2,400
- A((BC)D): 3,200
- A(B(CD)): 3,300
- **1,860**, as ((AB)C)D

</details>

**20.** Matrices A, B, C have sizes 20×15, 15×15, 15×15. What is the smallest number of multiplications for the product ABC?

<details><summary>Show the working</summary>

- A(BC): 7,875
- (AB)C: 9,000
- **7,875**, as A(BC)

</details>

### Huffman coding

Always join the two smallest. The code lengths matter; 0 and 1 may be exchanged.

**1.** Letters A, B, C, D, E appear 23, 46, 28, 16, 9 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join E (9) and D (16) = 25
- Join A (23) and ED (25) = 48
- Join C (28) and B (46) = 74
- Join AED (48) and CB (74) = 122
- Codes (0 for the smaller side): A = 00, B = 11, C = 10, D = 011, E = 010
- Bits = 23×2 + 46×2 + 28×2 + 16×3 + 9×3 = **269**
- Average = 2.2 bits for each letter

</details>

**2.** Letters A, B, C, D, E appear 5, 47, 4, 13, 29 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join C (4) and A (5) = 9
- Join CA (9) and D (13) = 22
- Join CAD (22) and E (29) = 51
- Join B (47) and CADE (51) = 98
- Codes (0 for the smaller side): A = 1001, B = 0, C = 1000, D = 101, E = 11
- Bits = 5×4 + 47×1 + 4×4 + 13×3 + 29×2 = **180**
- Average = 1.84 bits for each letter

</details>

**3.** Letters A, B, C, D, E, F appear 23, 8, 19, 24, 25, 20 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join B (8) and C (19) = 27
- Join F (20) and A (23) = 43
- Join D (24) and E (25) = 49
- Join BC (27) and FA (43) = 70
- Join DE (49) and BCFA (70) = 119
- Codes (0 for the smaller side): A = 111, B = 100, C = 101, D = 00, E = 01, F = 110
- Bits = 23×3 + 8×3 + 19×3 + 24×2 + 25×2 + 20×3 = **308**
- Average = 2.59 bits for each letter

</details>

**4.** Letters A, B, C, D appear 35, 3, 39, 33 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join B (3) and D (33) = 36
- Join A (35) and BD (36) = 71
- Join C (39) and ABD (71) = 110
- Codes (0 for the smaller side): A = 10, B = 110, C = 0, D = 111
- Bits = 35×2 + 3×3 + 39×1 + 33×3 = **217**
- Average = 1.97 bits for each letter

</details>

**5.** Letters A, B, C, D, E, F appear 33, 31, 23, 18, 25, 36 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join D (18) and C (23) = 41
- Join E (25) and B (31) = 56
- Join A (33) and F (36) = 69
- Join DC (41) and EB (56) = 97
- Join AF (69) and DCEB (97) = 166
- Codes (0 for the smaller side): A = 00, B = 111, C = 101, D = 100, E = 110, F = 01
- Bits = 33×2 + 31×3 + 23×3 + 18×3 + 25×3 + 36×2 = **429**
- Average = 2.58 bits for each letter

</details>

**6.** Letters A, B, C, D, E, F appear 23, 4, 13, 6, 10, 31 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join B (4) and D (6) = 10
- Join E (10) and BD (10) = 20
- Join C (13) and EBD (20) = 33
- Join A (23) and F (31) = 54
- Join CEBD (33) and AF (54) = 87
- Codes (0 for the smaller side): A = 10, B = 0110, C = 00, D = 0111, E = 010, F = 11
- Bits = 23×2 + 4×4 + 13×2 + 6×4 + 10×3 + 31×2 = **204**
- Average = 2.34 bits for each letter

</details>

**7.** Letters A, B, C, D, E, F appear 16, 26, 7, 11, 40, 10 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join C (7) and F (10) = 17
- Join D (11) and A (16) = 27
- Join CF (17) and B (26) = 43
- Join DA (27) and E (40) = 67
- Join CFB (43) and DAE (67) = 110
- Codes (0 for the smaller side): A = 101, B = 01, C = 000, D = 100, E = 11, F = 001
- Bits = 16×3 + 26×2 + 7×3 + 11×3 + 40×2 + 10×3 = **264**
- Average = 2.4 bits for each letter

</details>

**8.** Letters A, B, C, D, E, F appear 22, 39, 44, 19, 46, 15 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join F (15) and D (19) = 34
- Join A (22) and FD (34) = 56
- Join B (39) and C (44) = 83
- Join E (46) and AFD (56) = 102
- Join BC (83) and EAFD (102) = 185
- Codes (0 for the smaller side): A = 110, B = 00, C = 01, D = 1111, E = 10, F = 1110
- Bits = 22×3 + 39×2 + 44×2 + 19×4 + 46×2 + 15×4 = **460**
- Average = 2.49 bits for each letter

</details>

**9.** Letters A, B, C, D, E appear 29, 41, 6, 20, 35 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join C (6) and D (20) = 26
- Join CD (26) and A (29) = 55
- Join E (35) and B (41) = 76
- Join CDA (55) and EB (76) = 131
- Codes (0 for the smaller side): A = 01, B = 11, C = 000, D = 001, E = 10
- Bits = 29×2 + 41×2 + 6×3 + 20×3 + 35×2 = **288**
- Average = 2.2 bits for each letter

</details>

**10.** Letters A, B, C, D, E appear 44, 40, 30, 29, 8 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join E (8) and D (29) = 37
- Join C (30) and ED (37) = 67
- Join B (40) and A (44) = 84
- Join CED (67) and BA (84) = 151
- Codes (0 for the smaller side): A = 11, B = 10, C = 00, D = 011, E = 010
- Bits = 44×2 + 40×2 + 30×2 + 29×3 + 8×3 = **339**
- Average = 2.25 bits for each letter

</details>

**11.** Letters A, B, C, D appear 39, 22, 11, 17 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join C (11) and D (17) = 28
- Join B (22) and CD (28) = 50
- Join A (39) and BCD (50) = 89
- Codes (0 for the smaller side): A = 0, B = 10, C = 110, D = 111
- Bits = 39×1 + 22×2 + 11×3 + 17×3 = **167**
- Average = 1.88 bits for each letter

</details>

**12.** Letters A, B, C, D, E, F appear 14, 21, 30, 4, 34, 11 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join D (4) and F (11) = 15
- Join A (14) and DF (15) = 29
- Join B (21) and ADF (29) = 50
- Join C (30) and E (34) = 64
- Join BADF (50) and CE (64) = 114
- Codes (0 for the smaller side): A = 010, B = 00, C = 10, D = 0110, E = 11, F = 0111
- Bits = 14×3 + 21×2 + 30×2 + 4×4 + 34×2 + 11×4 = **272**
- Average = 2.39 bits for each letter

</details>

**13.** Letters A, B, C, D appear 7, 3, 32, 20 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join B (3) and A (7) = 10
- Join BA (10) and D (20) = 30
- Join BAD (30) and C (32) = 62
- Codes (0 for the smaller side): A = 001, B = 000, C = 1, D = 01
- Bits = 7×3 + 3×3 + 32×1 + 20×2 = **102**
- Average = 1.65 bits for each letter

</details>

**14.** Letters A, B, C, D, E, F appear 3, 13, 46, 6, 25, 14 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join A (3) and D (6) = 9
- Join AD (9) and B (13) = 22
- Join F (14) and ADB (22) = 36
- Join E (25) and FADB (36) = 61
- Join C (46) and EFADB (61) = 107
- Codes (0 for the smaller side): A = 11100, B = 1111, C = 0, D = 11101, E = 10, F = 110
- Bits = 3×5 + 13×4 + 46×1 + 6×5 + 25×2 + 14×3 = **235**
- Average = 2.2 bits for each letter

</details>

**15.** Letters A, B, C, D, E, F appear 43, 7, 35, 20, 16, 11 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join B (7) and F (11) = 18
- Join E (16) and BF (18) = 34
- Join D (20) and EBF (34) = 54
- Join C (35) and A (43) = 78
- Join DEBF (54) and CA (78) = 132
- Codes (0 for the smaller side): A = 11, B = 0110, C = 10, D = 00, E = 010, F = 0111
- Bits = 43×2 + 7×4 + 35×2 + 20×2 + 16×3 + 11×4 = **316**
- Average = 2.39 bits for each letter

</details>

**16.** Letters A, B, C, D appear 3, 10, 16, 24 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join A (3) and B (10) = 13
- Join AB (13) and C (16) = 29
- Join D (24) and ABC (29) = 53
- Codes (0 for the smaller side): A = 100, B = 101, C = 11, D = 0
- Bits = 3×3 + 10×3 + 16×2 + 24×1 = **95**
- Average = 1.79 bits for each letter

</details>

**17.** Letters A, B, C, D, E appear 46, 8, 38, 49, 23 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join B (8) and E (23) = 31
- Join BE (31) and C (38) = 69
- Join A (46) and D (49) = 95
- Join BEC (69) and AD (95) = 164
- Codes (0 for the smaller side): A = 10, B = 000, C = 01, D = 11, E = 001
- Bits = 46×2 + 8×3 + 38×2 + 49×2 + 23×3 = **359**
- Average = 2.19 bits for each letter

</details>

**18.** Letters A, B, C, D, E appear 8, 17, 42, 40, 13 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join A (8) and E (13) = 21
- Join B (17) and AE (21) = 38
- Join BAE (38) and D (40) = 78
- Join C (42) and BAED (78) = 120
- Codes (0 for the smaller side): A = 1010, B = 100, C = 0, D = 11, E = 1011
- Bits = 8×4 + 17×3 + 42×1 + 40×2 + 13×4 = **257**
- Average = 2.14 bits for each letter

</details>

**19.** Letters A, B, C, D, E, F appear 5, 9, 35, 33, 24, 29 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join A (5) and B (9) = 14
- Join AB (14) and E (24) = 38
- Join F (29) and D (33) = 62
- Join C (35) and ABE (38) = 73
- Join FD (62) and CABE (73) = 135
- Codes (0 for the smaller side): A = 1100, B = 1101, C = 10, D = 01, E = 111, F = 00
- Bits = 5×4 + 9×4 + 35×2 + 33×2 + 24×3 + 29×2 = **322**
- Average = 2.39 bits for each letter

</details>

**20.** Letters A, B, C, D appear 5, 15, 4, 30 times. Find a Huffman code and the total number of bits.

<details><summary>Show the working</summary>

- Join C (4) and A (5) = 9
- Join CA (9) and B (15) = 24
- Join CAB (24) and D (30) = 54
- Codes (0 for the smaller side): A = 001, B = 01, C = 000, D = 1
- Bits = 5×3 + 15×2 + 4×3 + 30×1 = **87**
- Average = 1.61 bits for each letter

</details>

## Remember

### Choosing a technique

```mermaid
flowchart TD
  A[Problem splits into smaller copies] --> B{Do the parts repeat?}
  B -->|No| C[Divide and conquer]
  B -->|Yes| D{Is the best local choice always safe?}
  D -->|Yes, proved| E[Greedy]
  D -->|No| F[Dynamic programming]
  G[Search among many combinations] --> H{Any solution, or the best?}
  H -->|Any or all| I[Backtracking]
  H -->|Best| J[Branch and bound]
```

### Divide and conquer

**Start here.** To sort 1,000 papers, give 500 each to two people, then merge the piles. Split, solve, combine.

| Algorithm | Recurrence | Time |
|---|---|---|
| Binary search | T(n/2) + 1 | log n |
| Merge sort | 2T(n/2) + n | n log n |
| Closest pair of points | 2T(n/2) + n | n log n |
| Karatsuba | 3T(n/2) + n | n^1.585 |
| Strassen | 7T(n/2) + n² | n^2.807 |

**Karatsuba's trick.** (10a + b)(10c + d) needs ac, bd and ad + bc. But ad + bc = (a + b)(c + d) − ac − bd, so **three** products are enough. For 23 × 14: ac = 2, bd = 12, (5)(5) − 2 − 12 = 11. Answer 200 + 110 + 12 = **322**.

### Greedy

**Start here.** Take the best-looking option now and never look back. It is fast, but right only for some problems.

Two properties are needed: the **greedy choice** is safe, and there is **optimal substructure**.

**Activity selection.** Choose the most meetings for one room. Sort by **finish time**; take each meeting that starts after the last one ends.

| Meeting | Start–finish | Take? |
|---|---|---|
| A | 1–3 | Yes |
| B | 2–5 | No, overlaps A |
| C | 4–7 | Yes |
| D | 6–8 | No, overlaps C |
| E | 8–10 | Yes |

Answer: **3**. Sorting by start time or by shortest length can fail.

**Fractional knapsack:** sort by value ÷ weight; take whole items, then a part of the next.

**Job sequencing with deadlines:** sort by profit; put each job in the *latest* free slot before its deadline.

**Greedy fails** for coins 1, 3, 4 and amount 6. Greedy gives 4 + 1 + 1 (3 coins). The best is 3 + 3 (**2 coins**).

### Dynamic programming

**Start here.** If you must answer the same small question many times, write the answer down. Naive Fibonacci takes about 1.6ⁿ calls; with a table it takes n.

**Steps:** define the state in words, write the recurrence, set the base cases, choose the order, then trace back the choices.

| Style | How |
|---|---|
| Memoisation (top-down) | Recursion with a cache |
| Tabulation (bottom-up) | Fill a table in order |

#### 0/1 knapsack

Capacity 5; items (weight, value): (2, 3), (3, 4), (4, 5).

> V[i, w] = max(V[i − 1, w], vᵢ + V[i − 1, w − wᵢ])

| Items used \ w | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| None | 0 | 0 | 0 | 0 | 0 | 0 |
| First | 0 | 0 | 3 | 3 | 3 | 3 |
| First two | 0 | 0 | 3 | 4 | 4 | 7 |
| All three | 0 | 0 | 3 | 4 | 5 | **7** |

The best is 7, with the first two items. Time O(nW) is *pseudo-polynomial*: W needs only log W bits, so the time is exponential in the input length.

#### Longest common subsequence

If the last letters match, 1 + the diagonal. If not, the larger of up and left. For ABCB and BDCB:

| | – | B | D | C | B |
|---|---|---|---|---|---|
| – | 0 | 0 | 0 | 0 | 0 |
| A | 0 | 0 | 0 | 0 | 0 |
| B | 0 | 1 | 1 | 1 | 1 |
| C | 0 | 1 | 1 | 2 | 2 |
| B | 0 | 1 | 1 | 2 | **3** |

The answer is BCB, length **3**. A *subsequence* may skip letters; a *substring* may not.

#### Matrix chain multiplication

A p × q matrix times a q × r matrix costs pqr. Brackets change the cost, not the result.

> m[i, j] = min over k of m[i, k] + m[k + 1, j] + pᵢ₋₁·pₖ·pⱼ

Sizes 5 × 4, 4 × 6, 6 × 2: (A₁A₂)A₃ = 120 + 60 = 180. A₁(A₂A₃) = 48 + 40 = **88**.

#### Others to know

| Problem | Time |
|---|---|
| Edit distance | O(mn) |
| Optimal binary search tree | O(n³), O(n²) with Knuth's idea |
| Coin change | O(n × amount) |
| Travelling salesman (Held-Karp) | O(n²·2ⁿ) |
| Floyd-Warshall | O(V³) |

**Trap.** *Longest simple path* has no optimal substructure in general, so this approach fails. Shortest path has it.

### Backtracking

**Start here.** In a maze, walk until you are blocked, go back to the last junction and try another way. It is a depth-first search of choices that gives up early.

**4 queens.** Place one queen in each row with none attacking another.

```mermaid
flowchart TD
  S[Start] --> A["Row 1: col 1"]
  S --> B["Row 1: col 2"]
  A --> A1["Row 2: col 3, dead end"]
  A --> A2["Row 2: col 4, dead end later"]
  B --> B1["Row 2: col 4"]
  B1 --> B2["Row 3: col 1"]
  B2 --> B3["Row 4: col 3, solved"]
```

The solutions are (2, 4, 1, 3) and (3, 1, 4, 2): **2** in all. For 8 queens there are **92**.

Others: sum of subsets, graph colouring, Hamiltonian cycle, sudoku.

### Branch and bound

**Start here.** It is backtracking for the *best* answer. For each partial choice, calculate an optimistic bound. If even that is worse than the best answer found, drop the whole branch.

| | Backtracking | Branch and bound |
|---|---|---|
| Problem | Find feasible solutions | Optimise |
| Order | Depth first | FIFO, LIFO or **least cost** |
| Cuts a branch when | It breaks a rule | The bound is no better |

For a **maximum** (0/1 knapsack) the bound is an *upper* bound, from the fractional knapsack. For a **minimum** (travelling salesman) it is a *lower* bound, from the reduced cost matrix.

### Expert notes

- Greedy is always right on a **matroid**. Kruskal's algorithm is the example.
- Dynamic programming needs a state that forgets the past safely. If the answer depends on *how* you arrived, add that to the state.

## Recall

**Which technique: Huffman coding, Floyd-Warshall, quicksort, sudoku?**

Greedy; dynamic programming; divide and conquer; backtracking.

---

**Find the best 0/1 knapsack value: capacity 6; (1, 1), (2, 6), (3, 10), (5, 16).**

**17**. Weights 1 + 2 + 3 and 1 + 5 both give 17.

---

**In how many ways can a product of 5 matrices be bracketed?**

**14**, the fourth Catalan number.

---

**Find the length of the LCS of AGGTAB and GXTXAYB.**

**4**: GTAB.
