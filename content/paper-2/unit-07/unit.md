# Data Structures and Algorithms

### Syllabus checklist

- [ ] Data structures: arrays, stacks, queues, linked lists, trees, threaded and balanced trees, forests, B-trees, heaps, hashing, tries, graphs, sparse matrices
- [ ] Performance analysis: time and space complexity, asymptotic notation, recurrences
- [ ] Design techniques: divide and conquer, dynamic programming, greedy, backtracking, branch and bound
- [ ] Lower bound theory: comparison trees, reductions
- [ ] Graph algorithms: BFS, DFS, shortest paths, maximum flow, minimum spanning trees
- [ ] Complexity theory: P, NP, NP-hard, NP-complete, reductions
- [ ] Selected topics: number theoretic algorithms, polynomial arithmetic, FFT, string matching
- [ ] Advanced: parallel sorting, approximation, randomised algorithms
- [ ] Further topics named in the official syllabus

Compared with the official UGC NET syllabus PDF (code 87) on 26 December 2026.

### Concept notes

#### Asymptotic notation

| Notation | Meaning | Like |
|---|---|---|
| O | Upper bound | ≤ |
| Ω | Lower bound | ≥ |
| Θ | Both | = |
| o | Strictly smaller growth | < |
| ω | Strictly larger growth | > |

**Order:** 1 < log log n < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ.

log(n!) = Θ(n log n). O is about an upper bound; it is not the same as "worst case".

**Amortised analysis** averages over a *sequence* of operations (aggregate, accounting, potential method). Appending to a doubling dynamic array: O(n) once in a while, amortised O(1).

#### Recurrences

**Master theorem:** T(n) = aT(n/b) + f(n), a ≥ 1, b > 1. Compare f(n) with n^(log_b a):

1. f is polynomially smaller: Θ(n^(log_b a))
2. f = Θ(n^(log_b a) logᵏ n), k ≥ 0: Θ(n^(log_b a) logᵏ⁺¹ n)
3. f is polynomially larger (and regular): Θ(f(n))

| Recurrence | Solution | Example |
|---|---|---|
| T(n/2) + 1 | log n | Binary search |
| 2T(n/2) + 1 | n | Tree traversal |
| 2T(n/2) + n | n log n | Merge sort |
| T(n − 1) + n | n² | Quicksort, worst |
| 2T(n − 1) + 1 | 2ⁿ | Towers of Hanoi |
| 7T(n/2) + n² | n^2.81 | Strassen |
| T(√n) + 1 | log log n | |

#### Linear structures

- **Array:** O(1) access, O(n) insertion in the middle. **Linked list:** O(1) insertion at a known place, O(n) access.
- **Stack (LIFO):** recursion, expression conversion, DFS, balanced brackets. **Queue (FIFO):** BFS, scheduling. **Circular queue** full: (rear + 1) mod n = front (one slot is empty). **Deque:** both ends.
- n distinct items pushed in a fixed order have **Catalan** C(2n, n)/(n + 1) possible stack output orders.
- **Sparse matrix:** store (row, column, value) triples.

**Infix to postfix:** operands go to output; pop operators of higher or equal precedence (for left-associative) before pushing the new one.

#### Trees

- Binary tree of height h (edges): at most 2^(h+1) − 1 nodes, at most 2ʰ leaves. For any binary tree: **leaves = nodes with two children + 1**.
- **Traversals:** preorder (root, left, right), inorder (left, root, right), postorder (left, right, root), level order.
- Inorder with preorder or postorder gives a **unique** tree; preorder with postorder does not in general.
- Inorder of a **BST** is sorted. Shapes of a binary tree/BST with n nodes: **Catalan number**.
- **Threaded tree:** null pointers point to the inorder predecessor or successor. n nodes have n + 1 null links.

| Tree | Balance rule | Height |
|---|---|---|
| BST | None | O(n) worst |
| **AVL** | Heights of children differ by at most 1 | ≤ 1.44 log₂ n |
| **Red-black** | Colour rules; no two reds in a row; equal black height | ≤ 2 log₂(n + 1) |
| **B-tree** of order m | ⌈m/2⌉ to m children; all leaves at the same level | O(log n) |
| Splay | Moves accessed node to root | Amortised O(log n) |

**AVL rotations:** LL → right; RR → left; LR → left then right; RL → right then left. Minimum nodes: N(h) = N(h − 1) + N(h − 2) + 1 with N(0) = 1, N(1) = 2: 1, 2, 4, 7, 12, 20.

**Heap:** complete tree in an array. For 1-based index i: parent ⌊i/2⌋, children 2i, 2i + 1. **Build heap is O(n)**; insert and delete-min O(log n). The minimum of a max-heap is in the leaves.

**Huffman tree:** greedy; merges the two smallest. n symbols give n − 1 internal nodes.

**Trie:** search time depends on key length, not on the number of keys.

#### Hashing

**Load factor** α = n/m.

| Collision method | Problem |
|---|---|
| Chaining | Extra pointers; α can exceed 1 |
| Linear probing | **Primary clustering** |
| Quadratic probing | **Secondary clustering** |
| Double hashing | Least clustering; h₂(k) must never be 0 |

Expected probes under uniform hashing: unsuccessful open addressing 1/(1 − α); unsuccessful chaining about α (plus the hash step).

#### Sorting and searching

| Sort | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Bubble (with flag) | n | n² | n² | 1 | Yes |
| Selection | n² | n² | n² | 1 | No |
| Insertion | n | n² | n² | 1 | Yes |
| Merge | n log n | n log n | n log n | n | Yes |
| Quick | n log n | n log n | n² | log n (average) | No |
| Heap | n log n | n log n | n log n | 1 | No |
| Counting | n + k | n + k | n + k | n + k | Yes |
| Radix | d(n + k) | d(n + k) | d(n + k) | n + k | Yes |

- Selection sort makes at most n − 1 swaps. Insertion sort is best for nearly sorted data; its time is O(n + inversions).
- Quicksort's worst case: sorted data with first or last pivot.
- **Lower bound:** comparison sorting needs at least ⌈log₂(n!)⌉ = Ω(n log n) comparisons.
- Min and max together: ⌈3n/2⌉ − 2 comparisons. Second largest: n + ⌈log₂ n⌉ − 2.
- Selection of the k-th item: quickselect O(n) expected; median of medians O(n) worst.

#### Design techniques

| Technique | Idea | Examples |
|---|---|---|
| Divide and conquer | Independent subproblems | Merge sort, binary search, Strassen |
| Dynamic programming | **Overlapping** subproblems + optimal substructure | LCS, matrix chain, 0/1 knapsack, Floyd-Warshall |
| Greedy | Best local choice, never undone | Fractional knapsack, Huffman, Kruskal, Prim, Dijkstra, activity selection |
| Backtracking | DFS of choices, abandon failures | N-queens, sudoku, graph colouring |
| Branch and bound | Search with bounds for optimisation | TSP, 0/1 knapsack |

| DP problem | Time |
|---|---|
| LCS (m, n) | O(mn) |
| Matrix chain | O(n³) |
| 0/1 knapsack (capacity W) | O(nW), *pseudo-polynomial* |
| Optimal BST | O(n³), or O(n²) with Knuth's idea |
| All-pairs shortest paths | O(n³) |

Greedy fails for 0/1 knapsack and for some coin systems.

#### Graph algorithms

| | Adjacency matrix | Adjacency list |
|---|---|---|
| Space | V² | V + E |
| Is (u, v) an edge? | O(1) | O(degree) |
| BFS/DFS | O(V²) | O(V + E) |

- **BFS:** queue; shortest paths in *unweighted* graphs. **DFS:** stack/recursion; cycles, topological order, strongly connected components, bridges, articulation points.
- DFS edges in directed graphs: tree, back, forward, cross. A directed graph has a cycle if and only if DFS finds a **back edge**.
- **Topological sort:** only for DAGs.

| Problem | Algorithm | Time | Note |
|---|---|---|---|
| Single source | Dijkstra | O((V + E) log V) binary heap | No negative edges |
| Single source | Bellman-Ford | O(VE) | Negative edges allowed; detects negative cycles |
| Single source, DAG | Relax in topological order | O(V + E) | |
| All pairs | Floyd-Warshall | O(V³) | DP |
| All pairs, sparse | Johnson | O(VE + V² log V) | Reweighting |
| MST | Kruskal | O(E log E) | Sort edges, union-find |
| MST | Prim | O(E log V) | Grows a tree |
| Max flow | Ford-Fulkerson | O(E·f) | Integer capacities |
| Max flow | Edmonds-Karp | O(VE²) | BFS augmenting paths |

**MST facts:** the lightest edge across any cut is in some MST. The heaviest edge of a cycle (if unique) is in none. Distinct weights give a unique MST. Adding a constant to all edges keeps the MST but may change shortest paths.

**Union-find** with union by rank and path compression: nearly constant, O(α(n)) amortised.

#### Complexity classes

- **P:** solvable in polynomial time. **NP:** a "yes" answer can be *verified* in polynomial time. P ⊆ NP; whether P = NP is unknown. **co-NP:** complement is in NP.
- **NP-hard:** every NP problem reduces to it in polynomial time. It need not be in NP. **NP-complete:** NP-hard and in NP.
- To prove X NP-hard, reduce a *known* NP-hard problem **to X**.
- If A ≤p B and B is in P, then A is in P. If A is NP-hard, so is B.

**NP-complete (decision versions):** SAT (Cook-Levin), 3-SAT, clique, vertex cover, independent set, Hamiltonian cycle, TSP, subset sum, 0/1 knapsack, graph 3-colouring, set cover.
**In P:** 2-SAT, 2-colouring, shortest path, MST, matching, Euler circuit, primality (AKS), linear programming.

S is an independent set if and only if V − S is a vertex cover.

#### Selected topics

- **Euclid's GCD:** gcd(a, b) = gcd(b, a mod b), O(log min(a, b)) steps. **Modular exponentiation:** O(log n) multiplications.
- **FFT:** multiplies polynomials of degree n in O(n log n): evaluate, multiply point by point, interpolate.
- **Strassen:** 7 multiplications in place of 8.

| String matching (text n, pattern m) | Preprocessing | Matching |
|---|---|---|
| Naive | 0 | O(nm) |
| Rabin-Karp | O(m) | O(n + m) expected, O(nm) worst |
| Finite automaton | O(m·alphabet) | O(n) |
| **KMP** | O(m) | O(n) |
| Boyer-Moore | O(m + alphabet) | Often sublinear in practice |

#### Advanced algorithms

- **Approximation ratio:** vertex cover **2**; metric TSP 2 (MST) and 1.5 (Christofides); set cover ln n; bin packing first-fit decreasing 11/9 asymptotically. General TSP has no constant ratio unless P = NP.
- **Randomised:** *Las Vegas*, always right, time varies (randomised quicksort); *Monte Carlo*, time fixed, may err (Miller-Rabin).
- **Parallel:** speedup S = T₁/T_p; efficiency S/p. Bitonic sort: O(log² n) time with n processors; odd-even transposition sort: O(n) with n processors. **PRAM:** EREW, CREW, CRCW.

#### Further topics named in the official syllabus

**Priority queue:** a heap gives insert and extract in O(log n) and find in O(1). A Fibonacci heap gives amortised O(1) insert and decrease-key, so Dijkstra becomes O(E + V log V).

**B, B+, B\* trees:** a B* tree keeps non-root nodes at least **two thirds** full. Before splitting, it shares keys with a sibling; then two full nodes become three.

*Bounds for a B-tree of order m* with root at height 0: at most mʰ⁺¹ − 1 keys in total; at least 2⌈m/2⌉ʰ − 1 keys. *Example:* m = 5, h = 2: from 2·9 − 1 = **17** to 125 − 1 = **124** keys.

**Forest to binary tree:** left child = first child; right child = next sibling.

**Sets:** bit vector (small universe), hash table, balanced tree. **Disjoint sets:** MAKE-SET, FIND, UNION.

**Sparse matrix:** triples are better than a full array when 3 × (non-zero count + 1) is less than rows × columns.

**Lower bounds:** *comparison (decision) tree:* a problem with L possible answers needs height ≥ ⌈log₂ L⌉. Searching a sorted array of n items by comparisons: ⌈log₂(n + 1)⌉. *By reduction:* if sorting reduces to problem X in linear time, X needs Ω(n log n). Example: convex hull.

**Recurrence methods:** substitution (guess and prove), recursion tree, master theorem. **Akra-Bazzi** handles unequal parts, such as T(n/3) + T(2n/3) + n = Θ(n log n).

**Number theory**

- *Extended Euclid* finds x, y with ax + by = gcd(a, b); it gives modular inverses.
- **Fermat:** aᵖ⁻¹ ≡ 1 (mod p) for prime p not dividing a. **Euler:** a^φ(n) ≡ 1 (mod n) for gcd(a, n) = 1.
- **Chinese remainder theorem:** a unique solution modulo the product of pairwise coprime moduli.
- *Example.* 7⁻¹ mod 26: 26 = 3·7 + 5, 7 = 5 + 2, 5 = 2·2 + 1. Back: 1 = 5 − 2·2 = 3·5 − 2·7 = 3·26 − 11·7, so the inverse is −11 = **15**. Check: 105 = 4·26 + 1.

**Polynomials:** Horner's rule evaluates degree n with n multiplications. Coefficient form multiplies in O(n²), point-value form in O(n). The FFT converts between them in O(n log n), using complex roots of unity.

**Parallel searching and merging**

- Searching a sorted list with p processors (CREW): O(log n / log p) steps by (p + 1)-way search.
- **Odd-even merge** (Batcher): O(log n) depth; sorting by it O(log² n) depth, O(n log² n) comparators.
- *Merge by ranking* on a CREW PRAM: each element finds its rank in the other list by binary search, O(log n) time with n processors.
- **Cost** = processors × time. *Cost-optimal* if equal to the best sequential time in order.
- **Brent:** T_p ≤ W/p + D, where W is work and D depth.

**0-1 principle:** a comparison network that sorts all 0-1 inputs sorts everything.

### Comparison to remember

| Greedy | Dynamic programming |
|---|---|
| One choice, no return | Considers all subproblem choices |
| Fast | More time and memory |
| Needs proof of greedy choice | Needs overlapping subproblems |

### Formulas

- Sum 1..n = n(n + 1)/2; Σ2ⁱ (0..n) = 2ⁿ⁺¹ − 1; harmonic Hₙ = Θ(log n)
- Hanoi: 2ⁿ − 1 moves
- Matrix chain: m[i,j] = min over k of m[i,k] + m[k+1,j] + p(i−1)·p(k)·p(j)
- Different parenthesisations of n matrices: Catalan C(n − 1)
- 0/1 knapsack: V[i,w] = max(V[i−1,w], vᵢ + V[i−1,w−wᵢ])

### Solved examples

**1. Master.** T(n) = 4T(n/2) + n. n^(log₂4) = n², larger than n: **Θ(n²)**. T(n) = 3T(n/4) + n log n: **Θ(n log n)**.

**2. Postfix.** A + B × (C − D) / E gives **A B C D − × E / +**.

**3. Evaluate postfix** 6 2 3 + − 3 8 2 / + ×: 2+3 = 5; 6−5 = 1; 8/2 = 4; 3+4 = 7; 1×7 = **7**.

**4. Rebuild a tree.** Preorder A B D E C F; inorder D B E A F C. Root A; left {D,B,E}, right {F,C}. Postorder: **D E B F C A**.

**5. Linear probing.** m = 7, h = k mod 7; insert 50, 700, 76, 85, 92, 73, 101. 50→1, 700→0, 76→6, 85→1→**2**, 92→1→2→**3**, 73→3→**4**, 101→3→4→**5**.

**6. Matrix chain.** A₁ 10×30, A₂ 30×5, A₃ 5×60. (A₁A₂)A₃: 1500 + 3000 = **4500**. A₁(A₂A₃): 9000 + 18000 = 27000.

**7. Fractional knapsack.** Capacity 50; (value, weight): (60,10), (100,20), (120,30). Ratios 6, 5, 4: take 10, 20, then 20 of 30: 60 + 100 + 80 = **240**. The 0/1 optimum is **220**.

**8. Huffman.** a 45, b 13, c 12, d 16, e 9, f 5 (thousands). Merges: 14, 25, 30, 55, 100. Total = **224** thousand bits, against 300 with a 3-bit fixed code.

**9. LCS** of ABCBDAB and BDCABA has length **4** (for example BCBA).

**10. AVL.** Insert 30, 10, 20: left-right case. Double rotation makes the root **20**.

**11. MST.** Edges AB 1, BC 2, AC 3, CD 4, BD 5: choose AB, BC, CD: **7**.

### Common traps

- "O(n²)" may also describe a linear algorithm, since O is an upper bound.
- Dijkstra may fail with a negative edge even if there is no negative cycle.
- Heap is not a sorted structure. Searching it is O(n).
- NP does not mean "non-polynomial"; it means nondeterministic polynomial.
- The knapsack O(nW) is not polynomial in input size.
- Height may be counted in edges or nodes. Read the question.

### Memory aids

- **Unstable** sorts: **Q**uick, **S**election, **H**eap ("**Q**ui**S**h").
- DFS: stack. BFS: queue.

### Quick revision

- Leaves = two-child nodes + 1.
- Build heap O(n).
- Comparison sort Ω(n log n).
- Bellman-Ford handles negative edges.
- DAG if and only if no back edge.
- To prove hardness, reduce *from* a known hard problem.
- KMP O(n + m); FFT O(n log n).
- Vertex cover approximation: 2.
