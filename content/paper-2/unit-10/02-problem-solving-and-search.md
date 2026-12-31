# Problem solving and search

## Start

### The idea in one minute

You lost your keys. You may search room by room, or first where you usually put them. The second is heuristic search: a good hint saves work.

### Words you need first

| Word | Meaning |
|---|---|
| **State** | one situation |
| **Goal** | the wanted situation |
| **Operator** | a possible action |
| **Heuristic h(n)** | a guess of the remaining cost |
| **g(n)** | the cost so far |

### The whole picture

```mermaid
flowchart TD
S[Start] --> A[A: h = 4]
S --> B[B: h = 2]
B --> C[C: h = 1]
B --> D[D: h = 3]
C --> G[Goal: h = 0]
```

### State space representation

Describe a problem by start, actions, goal and cost. Solving means finding a way.

**Example:** 8-puzzle: a state is one arrangement and an action moves the empty place.

**Advantages**

- One method for many problems

**Disadvantages and limits**

- The number of states explodes

### Uninformed search: the basics

Without a hint: breadth-first, depth-first, iterative deepening, uniform cost.

**Advantages**

- Works for every problem

**Disadvantages and limits**

- Slow

### Heuristic search techniques

Use a hint to go first where it looks good.

**Advantages**

- Much less searching

**Disadvantages and limits**

- A poor hint misleads

**Where it is used**

- Maps, puzzles, planning

### Greedy best-first and hill climbing

Greedy: go to the smallest h. Hill climbing: always to the best neighbour.

**Advantages**

- Quick, little memory (hill climbing)

**Disadvantages and limits**

- May miss the best way
- Hill climbing stops on a small hill

### A-star search

Choose the smallest f = g + h: the way so far plus the guess.

**Example:** f of a node with g = 3 and h = 4 is 7.

**Advantages**

- Finds the best way if h never guesses too high (tree search)

**Disadvantages and limits**

- Needs much memory

**Where it is used**

- Maps, games, robots

### Game playing

Two players with opposite wishes. We draw a tree of moves and counter-moves.

**Disadvantages and limits**

- Chess has far too many positions to look at all of them

**Where it is used**

- Chess, draughts; also trade and defence questions with an opponent

### Min-max search

I choose the largest value; I expect my opponent to choose the smallest.

```mermaid
flowchart TD
A["MAX: 3"] --> B["MIN: 3"]
A --> C["MIN: 2"]
B --> D[3]
B --> E[5]
C --> F[2]
C --> G[9]
```

**Example:** My moves lead to (3, 5) and (2, 9). The opponent would give 3 and 2, so I take the first.

**Disadvantages and limits**

- The tree is too large for whole games, so we stop at some depth and estimate

### Alpha-beta cut-off

Do not look at branches that cannot change the decision.

**Picture it:** One shop offers ₹100. In the second shop, once you hear "at least ₹120", you need not ask for the exact price.

**Advantages**

- Same answer, much less work

**Disadvantages and limits**

- Saves most only with a good order of moves

## Lesson

### First walk-through

Many AI problems are a **search**: start here, reach the goal, choose steps between. A **state space** is all possible situations.

**Blind (uninformed) search** has no hint. b = choices per step, d = depth of the goal, m = greatest depth.

- **BFS:** level by level. Finds the shortest number of steps. Uses much memory, O(b^d).
- **DFS:** goes deep first. Little memory, O(bm), but may miss the best answer.
- **Iterative deepening:** DFS with a slowly growing limit. Has the good points of both.
- **Uniform cost:** cheapest path so far first.

**Informed search** uses a **heuristic h(n)**: a guess of the remaining cost, like straight-line distance to a city.

- **Greedy best-first:** smallest h.
- **A\*:** smallest **f(n) = g(n) + h(n)**, cost so far + guess.

**Worked example.** From S: A has g = 1, h = 5, f = 6. B has g = 4, h = 1, f = 5. A\* opens B first.

A\* finds the best answer if h never guesses too high (**admissible**). For repeated states, h should also be **consistent**. **AO\*** is for AND-OR graphs.

**Local search:** **hill climbing** always steps up; it can get stuck on a **local maximum**, **plateau** or **ridge**. **Simulated annealing** sometimes steps down to escape.

**Games:** **min-max:** I choose the largest, my opponent the smallest. **Alpha-beta pruning** skips branches that cannot matter, with the same answer.

**Worked example.** Max has two moves; Min replies. Left leaves 3, 5 → 3. Right leaves 2, 9 → 2. Max takes 3. After seeing 2 on the right, 9 can be skipped.

**Exam tip.** Alpha-beta with perfect ordering looks at about b^(d/2) leaves instead of b^d.

**Quick check.** If h(n) = 0 for all n, A\* becomes which search?

<details>
<summary>Show the answer</summary>

Uniform cost.

</details>

### State space representation, worked

**Water jugs:** a 4-litre and a 3-litre jug; get exactly 2 litres. A state is (x, y).

(0,0) → fill 3: (0,3) → pour: (3,0) → fill 3: (3,3) → pour until full: (4,2). The small jug holds **2 litres** after 4 steps.

**A problem has five parts:** start state, actions, result of actions, goal test, path cost.

**Worked example.** The 8-puzzle has 9! = 362,880 arrangements, but only half, 181,440, can be reached.

### Blind search compared

```mermaid
flowchart LR
  R["Blind search"] --> N0["BFS: level by level"]
  R --> N1["DFS: deep first"]
  R --> N2["Iterative deepening: DFS with a growing limit"]
  R --> N3["Uniform cost: cheapest first"]
```

| | BFS | DFS | Depth-limited | Iterative deepening | Uniform cost |
|---|---|---|---|---|---|
| Always finds an answer | Yes | No | No | Yes | Yes |
| Best answer | If steps cost the same | No | No | If steps cost the same | Yes |
| Memory | b^d | bm | bl | bd | Large |

**Bidirectional search** starts from both ends and meets in the middle: about 2 × b^(d/2).

**Worked example.** b = 10, d = 6: BFS makes about 1.1 million nodes; bidirectional about 2200.

### Heuristics, worked with the 8-puzzle

- **h1:** number of tiles in the wrong place.
- **h2 (Manhattan):** total steps each tile is from home.

Neither guesses too high, so both are admissible. h2 is never smaller than h1, so it is better informed (**dominates**).

### A\* step by step

Edges: S–A 1, S–B 4, A–B 2, A–G 12, B–G 5. Guesses h: S 7, A 6, B 4, G 0.

| Open | f = g + h | Note |
|---|---|---|
| S | 0 + 7 = 7 | Adds A (1 + 6 = 7), B (4 + 4 = 8) |
| A | 7 | Improves B: 3 + 4 = 7. Adds G: 13 |
| B | 7 | Improves G: 3 + 5 = 8 |
| G | 8 | Done |

Best path **S-A-B-G**, cost 8.

### Joining heuristics, and what A\* expands

If you have several admissible heuristics and none is always best, use **h(n) = max(h₁(n), h₂(n), …)**. It never guesses too high and is at least as good as each. (Adding them may guess too high.)

Let C\* be the best cost. A\* expands **all** nodes with f &lt; C\*, **some** with f = C\*, and **none** with f > C\*.

### AND-OR graphs, worked

Node A can be solved by B **alone**, or by C **and** D **together**. Costs to finish: B 12, C 4, D 5. Each arrow costs 1.

- Through B: 12 + 1 = 13.
- Through C and D: (4 + 1) + (5 + 1) = 11.

Choose C and D: **11**. **AO\*** repeats this, updating costs upwards whenever a node is opened.

**For game playing** use min-max with alpha-beta; not hill climbing or plain best-first search.

### Local search and its traps

```mermaid
flowchart TD
  N0["Start anywhere"] --> N1
  N1["Look at the neighbours"] --> N2
  N2["Move to a better one"] --> N3
  N3["No better one? Stop: it may be a local maximum"]
```

| Trap | Meaning | Cure |
|---|---|---|
| Local maximum | Top of a small hill | Random restart |
| Plateau | Flat ground | Jump further |
| Ridge | Narrow rising edge | Move in several directions together |

**Simulated annealing:** accept a worse step with chance e^(−Δ/T). The "temperature" T falls slowly, so it wanders at first and settles later.

**Worked example.** Δ = 2, T = 10: e^(−0.2) ≈ 0.82. T = 1: e^(−2) ≈ 0.14.

**Beam search** keeps the best k states only.

### Constraint satisfaction and means-ends analysis

**Constraint satisfaction:** give values to variables without breaking rules: Sudoku, map colouring, timetables. Helpful tricks: choose the variable with the fewest options (**MRV**), and remove impossible values early (**forward checking**, **arc consistency**).

**Means-ends analysis:** find the biggest difference between now and the goal, and choose an action that reduces it.

**AO\*:** for problems that split into parts that must **all** be solved.

### Min-max with alpha-beta, worked

Max to move; leaves from left to right: [3, 12, 8], [2, 4, 6], [14, 5, 2].

1. First group: Min takes 3. So alpha = 3.
2. Second group: sees 2. Min will give at most 2, less than 3. **Skip 4 and 6.**
3. Third group: 14, then 5, then 2. Min gives 2.

Max chooses **3**. Two leaves were never looked at.

**Alpha:** best so far for Max. **Beta:** best so far for Min. Cut when alpha ≥ beta. Real games stop at some depth and use an **evaluation function**.

## Examples

### Minimax and alpha–beta

Work upwards from the leaves. MAX takes the largest child and MIN the smallest.

**1.** A game tree has 3 branches at each node, and the root is MIN. The leaves from left to right are 13, 1, 5, 1, 9, 3, 17, 0, 7. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 13, 9, 17
- MIN level: 9
- **Value = 9**
- Alpha–beta, left to right, skips 2 leaves: 0, 7

</details>

**2.** A game tree has 3 branches at each node, and the root is MIN. The leaves from left to right are 14, 5, 18, 12, 7, 15, 19, 17, 19. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 18, 15, 19
- MIN level: 15
- **Value = 15**
- Alpha–beta, left to right, skips 2 leaves: 17, 19

</details>

**3.** A game tree has 3 branches at each node, and the root is MAX. The leaves from left to right are 6, 2, 17, 1, 19, 11, 16, 2, 18. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 2, 1, 2
- MAX level: 2
- **Value = 2**
- Alpha–beta, left to right, skips 3 leaves: 19, 11, 18

</details>

**4.** A game tree has 3 branches at each node, and the root is MIN. The leaves from left to right are 9, 8, 11, 4, 20, 1, 15, 7, 3. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 11, 20, 15
- MIN level: 11
- **Value = 11**
- Alpha–beta, left to right, skips 3 leaves: 1, 7, 3

</details>

**5.** A game tree has 2 branches at each node, and the root is MIN. The leaves from left to right are 18, 18, 1, 10, 11, 12, 2, 2. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 18, 1, 11, 2
- MAX level: 18, 11
- MIN level: 11
- **Value = 11**
- Alpha–beta, left to right, skips 2 leaves: 10, 2

</details>

**6.** A game tree has 2 branches at each node, and the root is MAX. The leaves from left to right are 15, 4, 12, 20, 20, 4, 6, 4. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 15, 20, 20, 6
- MIN level: 15, 6
- MAX level: 15
- **Value = 15**
- Alpha–beta skips nothing here.

</details>

**7.** A game tree has 2 branches at each node, and the root is MIN. The leaves from left to right are 19, 7, 0, 15, 20, 17, 12, 5. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 7, 0, 17, 5
- MAX level: 7, 17
- MIN level: 7
- **Value = 7**
- Alpha–beta, left to right, skips 3 leaves: 15, 12, 5

</details>

**8.** A game tree has 3 branches at each node, and the root is MAX. The leaves from left to right are 4, 0, 7, 3, 0, 15, 12, 18, 12. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 0, 0, 12
- MAX level: 12
- **Value = 12**
- Alpha–beta, left to right, skips 1 leaf: 15

</details>

**9.** A game tree has 3 branches at each node, and the root is MAX. The leaves from left to right are 6, 16, 14, 3, 11, 5, 5, 4, 9. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 6, 3, 4
- MAX level: 6
- **Value = 6**
- Alpha–beta, left to right, skips 4 leaves: 11, 5, 4, 9

</details>

**10.** A game tree has 2 branches at each node, and the root is MIN. The leaves from left to right are 15, 10, 16, 2, 19, 1, 3, 16. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 10, 2, 1, 3
- MAX level: 10, 3
- MIN level: 3
- **Value = 3**
- Alpha–beta skips nothing here.

</details>

**11.** A game tree has 2 branches at each node, and the root is MIN. The leaves from left to right are 12, 16, 16, 16, 15, 6, 11, 3. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 12, 16, 6, 3
- MAX level: 16, 6
- MIN level: 6
- **Value = 6**
- Alpha–beta skips nothing here.

</details>

**12.** A game tree has 3 branches at each node, and the root is MIN. The leaves from left to right are 10, 5, 3, 15, 6, 3, 3, 14, 17. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 10, 15, 17
- MIN level: 10
- **Value = 10**
- Alpha–beta, left to right, skips 3 leaves: 6, 3, 17

</details>

**13.** A game tree has 3 branches at each node, and the root is MAX. The leaves from left to right are 2, 14, 2, 9, 3, 19, 10, 7, 20. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 2, 3, 7
- MAX level: 7
- **Value = 7**
- Alpha–beta skips nothing here.

</details>

**14.** A game tree has 3 branches at each node, and the root is MIN. The leaves from left to right are 1, 2, 5, 3, 1, 6, 1, 15, 1. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 5, 6, 15
- MIN level: 5
- **Value = 5**
- Alpha–beta, left to right, skips 1 leaf: 1

</details>

**15.** A game tree has 2 branches at each node, and the root is MIN. The leaves from left to right are 0, 10, 12, 8, 0, 8, 19, 16. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 0, 8, 0, 16
- MAX level: 8, 16
- MIN level: 8
- **Value = 8**
- Alpha–beta skips nothing here.

</details>

**16.** A game tree has 2 branches at each node, and the root is MIN. The leaves from left to right are 4, 14, 14, 1, 11, 17, 7, 16. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 4, 1, 11, 7
- MAX level: 4, 11
- MIN level: 4
- **Value = 4**
- Alpha–beta, left to right, skips 2 leaves: 7, 16

</details>

**17.** A game tree has 2 branches at each node, and the root is MAX. The leaves from left to right are 2, 8, 19, 11, 14, 20, 12, 11. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 8, 19, 20, 12
- MIN level: 8, 12
- MAX level: 12
- **Value = 12**
- Alpha–beta, left to right, skips 1 leaf: 11

</details>

**18.** A game tree has 2 branches at each node, and the root is MAX. The leaves from left to right are 16, 3, 4, 7, 4, 9, 2, 17. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MAX level: 16, 7, 9, 17
- MIN level: 7, 9
- MAX level: 9
- **Value = 9**
- Alpha–beta skips nothing here.

</details>

**19.** A game tree has 3 branches at each node, and the root is MAX. The leaves from left to right are 9, 3, 3, 18, 19, 4, 1, 2, 20. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 3, 4, 1
- MAX level: 4
- **Value = 4**
- Alpha–beta, left to right, skips 2 leaves: 2, 20

</details>

**20.** A game tree has 2 branches at each node, and the root is MIN. The leaves from left to right are 8, 18, 12, 7, 0, 5, 6, 5. Find the value of the root, and the leaves that alpha–beta skips.

<details><summary>Show the working</summary>

- MIN level: 8, 7, 0, 5
- MAX level: 8, 5
- MIN level: 5
- **Value = 5**
- Alpha–beta skips nothing here.

</details>

## Remember

### State space

**Start here.** Many puzzles are journeys. Describe the start, the allowed moves and the goal, and the problem becomes finding a path in a graph.

**Water jugs** of 4 and 3 litres; goal: 2 litres in the 4-litre jug.

(0, 0) → (0, 3) → (3, 0) → (3, 3) → (4, 2) → (0, 2) → **(2, 0)**: 6 moves.

The 8-puzzle has 9! = 362,880 arrangements, but only **half** (181,440) can be reached from a given start.

**Production system:** rules + working memory + control strategy.

### Uninformed search

b = branching, d = depth of the goal, m = greatest depth.

| | Complete | Finds the cheapest | Time | Space |
|---|---|---|---|---|
| Breadth-first | Yes | If step costs are equal | bᵈ | **bᵈ** |
| Uniform cost | Yes, if costs > 0 | **Yes** | – | – |
| Depth-first | No | No | bᵐ | **bm** |
| **Iterative deepening** | Yes | If step costs are equal | bᵈ | **bd** |
| Bidirectional | Yes | If step costs are equal | b^(d/2) | b^(d/2) |

Iterative deepening repeats the upper levels, but these are few. For b = 10, d = 5 it makes 123,456 nodes against 111,111.

### Heuristic search

**Start here.** A heuristic is a good guess of the distance that remains, as the straight line on a map.

| Method | Chooses the least | Note |
|---|---|---|
| Greedy best-first | h(n) | Fast, may be wrong |
| **A\*** | **g(n) + h(n)** | Cost so far + guess |
| AO\* | – | For AND-OR graphs |

**Admissible:** h never **over**estimates. Then A* tree search finds the cheapest path. **Consistent:** h(n) ≤ cost(n, n′) + h(n′); it implies admissible, and is what graph search needs.

```mermaid
flowchart LR
  S["S (h 6)"] ---|1| A["A (h 5)"]
  S ---|4| B["B (h 3)"]
  A ---|2| B
  A ---|5| C["C (h 2)"]
  B ---|1| C
  C ---|3| G["G (h 0)"]
```

| Expanded | Open list with f = g + h |
|---|---|
| S | A: 1 + 5 = 6, B: 4 + 3 = 7 |
| A | B: **3** + 3 = 6 (better), C: 6 + 2 = 8 |
| B | C: **4** + 2 = 6 (better) |
| C | G: 7 + 0 = 7 |
| G | Path S, A, B, C, G with cost **7** |

- h = 0 turns A* into uniform cost. If h is exact, it goes straight to the goal.
- **Dominance:** if h₂ ≥ h₁ and both are admissible, h₂ is better. For the 8-puzzle, *Manhattan distance* beats *misplaced tiles*.
- A* keeps all nodes in memory; **IDA\*** needs little.

#### Local search

| Method | Idea |
|---|---|
| Hill climbing | Always step up; stuck at a *local maximum*, *plateau* or *ridge* |
| **Simulated annealing** | Sometimes accept a worse step, with probability e^(−ΔE/T); T falls slowly |
| Beam search | Keep the best k |
| Tabu | Remember recent moves |

*Example.* Worse by 2 at T = 4: e^(−0.5) = **0.61**.

**Constraint satisfaction** (map colouring, sudoku): choose the variable with the *fewest* values left; *forward checking*; arc consistency (AC-3). **Means-ends analysis** (GPS): find the difference between now and the goal, and reduce it.

### Games

**Start here.** In a game the opponent wants the opposite. **MAX** (you) wants a high score, **MIN** a low one. Assume that both play their best.

```mermaid
flowchart TD
  R["MAX: 3"] --> A["MIN: 3"]
  R --> B["MIN: ≤ 2"]
  R --> C["MIN: ≤ 0"]
  A --> A1[3]
  A --> A2[5]
  B --> B1[2]
  B --> B2["9, cut"]
  C --> C1[0]
  C --> C2["7, cut"]
```

**Minimax:** values travel up; MIN takes the least, MAX the greatest. Time bᵐ, space bm.

#### Alpha-beta

- **α** = the best already sure for MAX. **β** = the best already sure for MIN.
- **Cut if α ≥ β.**

In the tree above, after A we have α = 3. At B the first leaf is 2, so B ≤ 2 < 3, and MAX will never choose B: the leaf 9 is not looked at. In the same way 7 is cut. **2 leaves** are saved.

- The result is **the same** as with minimax.
- Best order: O(b^(m/2)), so twice the depth in the same time. Worst order: nothing is saved.

**In practice:** stop at a depth and use an *evaluation function*. *Horizon effect:* a danger just beyond the depth is not seen; *quiescence search* helps. Games with dice use **expectiminimax**. Go programs use *Monte Carlo tree search* with neural networks.

## Recall

**Which search has the memory of depth-first but the completeness of breadth-first?**

**Iterative deepening**.

---

**h₁(n) = 4 and h₂(n) = 6; the true cost is 7. Which is better for A*?**

**h₂**: admissible and larger.

---

**b = 30, depth 4. How many leaves does minimax see, and alpha-beta at best (about)?**

**810,000** and about 2 × 30² = **1,800**.

---

**Is hill climbing complete?**

**No**.
