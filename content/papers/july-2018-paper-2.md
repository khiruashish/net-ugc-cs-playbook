# July 2018, Paper 2 Computer Science: explained answers

**Step 1.** Open the [official question paper (PDF)](https://www.ugcnetonline.in/question_papers/July%202018/Paper%20II/08072018/J%2008718%20Paper%20II%20Computer%20Science.pdf) and answer it.

**Step 2.** Come back and open each answer. The numbers match the paper.

The line beside each number only reminds you of the topic. The full question and options are in the official PDF.

> **These are my worked answers, not the official key.** I found no official July 2018 key that could be opened when this page was written (26 December 2026). Answers marked "Check this one", "Disputed", "Judgement" or "Faulty" need extra care.

## Questions and answers

**1.** What is an XML document called when it follows its DTD?

<details>
<summary>Show answer</summary>

**Option (3): Valid**

*Well-formed* means only that the syntax is right. *Valid* means well-formed and matching the DTD or schema.

</details>

**2.** JavaScript: a global y, a local y, `this.y`, and an inner function that alerts y.

<details>
<summary>Show answer</summary>

**Option (4): Two alerts: 12, then 6**

In a plain (non-strict) call `this` is the global object, so `this.y` is 12. The inner function finds the nearest y by lexical scope, which is 6.

</details>

**3.** Java: a method changes one element of an array parameter and returns it.

<details>
<summary>Show answer</summary>

**Option (4): 15 : 15**

The reference is copied, not the array. P and Q are the same array {3, 7, 5}, so both sums are 15.

</details>

**4.** C union of a short and two chars, little-endian, bytes 5 and 2.

<details>
<summary>Show answer</summary>

**Option (4): 5, 2, 517**

The low byte is 5 and the high byte 2: 2 × 256 + 5 = 517.

</details>

**5.** Which of three C++ swap functions really swaps?

<details>
<summary>Show answer</summary>

**Option (2): (b) only**

(a) swaps copies. (c) swaps the local *pointers*, not the values. (b) uses references.

</details>

**6.** Java: `final` class, single inheritance with interfaces, replacing an inherited method.

<details>
<summary>Show answer</summary>

**Option (1): S1 and S2**

S3 describes *overriding*, not overloading.

</details>

**7.** C as weak and static; Java as strong and static.

<details>
<summary>Show answer</summary>

**Option (3): Both P and Q**

Both check types at compile time. C allows many unsafe conversions; Java does not.

</details>

**8.** 640 × 480 pixels, 200 ns each. Refresh rate?

<details>
<summary>Show answer</summary>

**Option (1): 16 frames per second**

307,200 × 200 ns = 61.44 ms per frame, and 1/0.06144 is about 16.3.

</details>

**9.** Painter's algorithm and back-face culling.

<details>
<summary>Show answer</summary>

**Option (2): S2 only**

The painter's algorithm starts with the **farthest** polygon. S2 is the definition of culling.

</details>

**10.** What does the given 3 × 3 homogeneous matrix do?

<details>
<summary>Show answer</summary>

**Option (2): Translate by (1, 1), then scale by (2, 1)**

With column vectors, S·T gives the translation part (2 × 1, 1 × 1) = (2, 1), as in the matrix. Scaling first would leave it as (1, 1).

</details>

**11.** 33,480 LOC, 620 LOC per person-month, 6 developers, ₹50,000 a month.

<details>
<summary>Show answer</summary>

**Option (2): (54, 9, 27)**

Effort = 33480/620 = 54. Time = 54/6 = 9 months. Cost = 54 × 0.5 lakh = 27 lakh.

</details>

**12.** Match software engineering terms.

<details>
<summary>Show answer</summary>

**Option (3): a-iv, b-i, c-ii, d-iii**

Product complexity affects cost estimation, structured analysis defines requirements, coupling and cohesion judge design, symbolic execution is for validation.

</details>

**13.** What does source code management *not* usually provide?

<details>
<summary>Show answer</summary>

**Option (3): Syntax highlighting**

Highlighting is an editor feature. Versioning, synchronising and forking belong to SCM.

</details>

**14.** 20 crashes in a year, 2 minutes each. Availability?

<details>
<summary>Show answer</summary>

**Option (4): 99.9924%**

Down 40 minutes of 525,600, which is 0.0076%.

</details>

**15.** Match the five CMM levels with their descriptions.

<details>
<summary>Show answer</summary>

**Option (4): a-iv, b-v, c-ii, d-iii, e-i**

Initial: no reliable plan. Repeatable: a plan is followed. Defined: plans come from a standard template. Managed: measured. Optimizing: continual improvement.

</details>

**16.** Which statements on common, data and stamp coupling are right?

<details>
<summary>Show answer</summary>

**No printed option fits**

**Faulty question as printed.** P describes *control* coupling. Q describes *stamp* coupling, since data coupling passes only simple items. Only R is right, and "R only" is not offered. Learn the definitions.

</details>

**17.** Which design pattern restricts access to an object?

<details>
<summary>Show answer</summary>

**Option (4): Proxy**

A proxy stands in for the object and controls access. An adapter changes an interface; a decorator adds behaviour.

</details>

**18.** Why re-engineer software?

<details>
<summary>Show answer</summary>

**Option (4): P, Q, R**

Re-engineering improves maintainability, adaptability and technology. Changing the *functionality* is not its usual aim.

</details>

**19.** Which is not a cleanroom strategy?

<details>
<summary>Show answer</summary>

**Option (2): Dynamic verification**

Cleanroom uses formal specification, incremental development, **static** verification and statistical testing.

</details>

**20.** Two statements on refactoring.

<details>
<summary>Show answer</summary>

**Option (1): P only**

Refactoring keeps external behaviour the same. Adding a feature is not refactoring.

</details>

**21.** T(m) = T(3m/4) + 1

<details>
<summary>Show answer</summary>

**Option (1): Θ(lg m)**

Master theorem: a = 1, so m⁰ = 1 matches f(m) = 1 and gives Θ(lg m). The base 4/3 affects only the constant.

</details>

**22.** Build a max-heap from ten given numbers. Depth, and the root's right child?

<details>
<summary>Show answer</summary>

**Option (2): 3 and 10**

The heap is 16, 14, 10, 8, 7, 9, 3, 2, 4, 1. Ten nodes give depth ⌊log₂10⌋ = 3.

</details>

**23.** Hashing mod 7 with linear probing. Where does 18 go?

<details>
<summary>Show answer</summary>

**Option (3): 5**

44→2, 45→3, 79→2 moves to 4, 55→6, 91→0. 18→4 is full, so it goes to 5.

</details>

**24.** Which algorithm solves single-source shortest paths?

<details>
<summary>Show answer</summary>

**Option (4): Dijkstra**

Prim builds a spanning tree. Floyd-Warshall and Johnson solve all pairs.

</details>

**25.** Average Huffman length for 0.08, 0.40, 0.25, 0.15, 0.12.

<details>
<summary>Show answer</summary>

**Option (4): 2.15**

Add the merged weights: 0.20 + 0.35 + 0.60 + 1.00 = 2.15.

</details>

**26.** Strictly binary tree with 19 leaves. Nodes?

<details>
<summary>Show answer</summary>

**Option (2): Exactly 37**

A tree with L leaves has L − 1 internal nodes: 19 + 18 = 37.

</details>

**27.** Match problems with algorithm design methods.

<details>
<summary>Show answer</summary>

**Option (4): a-iv, b-iii, c-ii, d-i**

8-queens: backtracking. Shortest path (Dijkstra): greedy. Strassen: divide and conquer. Optimal BST: dynamic programming.

</details>

**28.** Radix sort of 9 items with 5 octal digits.

<details>
<summary>Show answer</summary>

**Option (3): 360**

Digits × items × base = 5 × 9 × 8 = 360. The paper calls these comparisons, although radix sort does not compare keys with each other.

</details>

**29.** 5-ary tree with 8 internal nodes. Leaves?

<details>
<summary>Show answer</summary>

**Option (2): 33**

Leaves = (5 − 1) × 8 + 1 = 33. ("Left nodes" in the paper should be leaf nodes.)

</details>

**30.** Cost of deciding whether an n-variable Boolean function can be 1.

<details>
<summary>Show answer</summary>

**Option (4): Exponential**

Checking the whole truth table takes 2ⁿ rows. This is the satisfiability problem; no polynomial algorithm is known.

</details>

**31.** When are two finite state machines equivalent?

<details>
<summary>Show answer</summary>

**Option (3): They recognise the same set of tokens**

Equivalence is about the language, not about the number of states or edges.

</details>

**32.** Four-state machine; what does it accept?

<details>
<summary>Show answer</summary>

**Option (4): Odd number of a's and odd number of b's**

Each a moves horizontally and each b vertically. The final state is diagonally opposite the start, so both counts must be odd.

</details>

**33.** How many auxiliary memories (stacks) make a PDA equal to a Turing machine?

<details>
<summary>Show answer</summary>

**Option (4): 2 or more**

Two stacks can hold the tape to the left and right of the head.

</details>

**34.** Which grammars' languages can a PDA recognise?

<details>
<summary>Show answer</summary>

**Option (3): Context-free or regular grammar**

Every regular language is also context-free.

</details>

**35.** Productions needed to derive n terminals in Chomsky normal form.

<details>
<summary>Show answer</summary>

**Option (1): 2n − 1**

n − 1 steps create n variables and n steps turn them into terminals.

</details>

**36.** S → SbS | a, and S → aB | ab with B → b possible.

<details>
<summary>Show answer</summary>

**Option (3): Both are ambiguous**

G1 gives ababa two trees. In G2, "ab" comes from S → ab and from S → aB → ab.

</details>

**37.** Which machine recognises context-sensitive languages?

<details>
<summary>Show answer</summary>

**Option (4): Linear bounded automaton**

An LBA is a Turing machine limited to tape in proportion to its input.

</details>

**38.** 0ⁿ1ⁿ2ⁿ

<details>
<summary>Show answer</summary>

**Option (1): Context-sensitive**

One stack cannot match three equal counts.

</details>

**39.** What does a bottom-up parser produce?

<details>
<summary>Show answer</summary>

**Option (2): Rightmost derivation in reverse**

Each reduction undoes one rightmost step.

</details>

**40.** Equality of Turing machines, and halting.

<details>
<summary>Show answer</summary>

**Option (1): Both correct**

Both problems are undecidable.

</details>

**41.** Slotted ALOHA: 200-bit frames, 200 kbps, 250 frames per second in total.

<details>
<summary>Show answer</summary>

**Option (1): 49**

Frame time 1 ms, so G = 0.25. S = 0.25 × e⁻⁰·²⁵ = 0.195. 250 × 0.195 is about 49 successful frames.

</details>

**42.** Frequency for a period of 100 ms.

<details>
<summary>Show answer</summary>

**Option (2): 10⁻² kHz**

1/0.1 s = 10 Hz = 0.01 kHz.

</details>

**43.** Binary IPv4 address to dotted decimal.

<details>
<summary>Show answer</summary>

**Option (3): 129.11.11.239**

10000001 = 129, 00001011 = 11 (twice), 11101111 = 239.

</details>

**44.** Which statements about AMPS, IS-95 and 3G are true?

<details>
<summary>Show answer</summary>

**Option (2): (b) and (c)**

AMPS is a *first*-generation analogue system.

</details>

**45.** Match DES, IDEA, Blowfish and AES with their sizes.

<details>
<summary>Show answer</summary>

**Option (2): a-ii, b-iv, c-i, d-iii**

DES 64/64 (56 key bits are effective), IDEA 64/128, Blowfish 64/32 to 448, AES 128/128, 192 or 256.

</details>

**46.** Circuit, packet and message switching.

<details>
<summary>Show answer</summary>

**Option (3): (a) and (c)**

Circuit switching **does** reserve resources during set-up, so (b) is false.

</details>

**47.** What does the claimant do in challenge-response?

<details>
<summary>Show answer</summary>

**Option (1): Proves knowledge without revealing it**

The *verifier* sends the challenge. The claimant answers using the secret, which is never sent.

</details>

**48.** Decrypt WTAAD, Caesar key 15.

<details>
<summary>Show answer</summary>

**Option (2): HELLO**

Go back 15: W→H, T→E, A→L, A→L, D→O.

</details>

**49.** Minimum Hamming distance to correct t errors.

<details>
<summary>Show answer</summary>

**Option (4): 2t + 1**

To *detect* t errors, t + 1 is enough.

</details>

**50.** Transposition with plaintext order 2, 4, 1, 3.

<details>
<summary>Show answer</summary>

**Option (3): ELHL MDOY AZER**

Blocks HELL, OMYD, EARZ. Take letters 2, 4, 1, 3 of each: ELHL, MDOY, AZER.

</details>

**51.** Semaphore 10, then 12 P and x V, final value 7.

<details>
<summary>Show answer</summary>

**Option (2): 9**

10 − 12 + x = 7.

</details>

**52.** Hit ratio 0.40, memory 15 ns, secondary 120 ns.

<details>
<summary>Show answer</summary>

**Option (4): 78 ns**

0.4 × 15 + 0.6 × 120 = 6 + 72 = 78. (Adding the memory access on a miss gives 87, which is not offered.)

</details>

**53.** Poisson arrivals, 30 an hour. Probability of none in 40 minutes.

<details>
<summary>Show answer</summary>

**Option (4): e⁻²⁰**

The mean for 40 minutes is 20, and P(0) = e⁻²⁰.

</details>

**54.** How is I/O protected with memory-mapped I/O?

<details>
<summary>Show answer</summary>

**Option (1): Operating system routines**

There is no I/O instruction to make privileged. The OS keeps device addresses out of user address spaces, helped by memory protection hardware.

</details>

**55.** Make a directory tree executable by all.

<details>
<summary>Show answer</summary>

**Option (1): chmod -R a+x progs**

`-R` is recursive and `a+x` adds execute for all. 222 is write permission.

</details>

**56.** Statements about fragmentation.

<details>
<summary>Show answer</summary>

**Option (3): (b) and (c)**

(a) is wrong because in external fragmentation the free space is **not** contiguous.

</details>

**57.** What must a page table entry contain?

<details>
<summary>Show answer</summary>

**Option (3): Page frame number**

The virtual page number is the index into the table, so it need not be stored.

</details>

**58.** LRU, 3 frames: 1, 2, 3, 2, 4, 2, 5, 2, 3, 4.

<details>
<summary>Show answer</summary>

**Option (2): 7**

Faults at 1, 2, 3, 4, 5, 3 and 4. Page 2 stays in memory because it is used often.

</details>

**59.** Preemptive SJF for three processes.

<details>
<summary>Show answer</summary>

**Option (2): P1 0-1, P2 1-5, P1 5-11, P3 11-19**

At time 1, P2 needs 4 and P1 still needs 6, so P2 runs. Then P1 (6) goes before P3 (8).

</details>

**60.** Where does (forced) context switching never happen?

<details>
<summary>Show answer</summary>

**Option (3): Non-preemptive SJF**

A running process is never interrupted. There is still a switch between processes when one ends.

</details>

**61.** Which join returns the rows that satisfy the condition?

<details>
<summary>Show answer</summary>

**Option (1): Inner join**

An outer join also returns unmatched rows. Semi and anti joins return columns of one table only.

</details>

**62.** Query counting dearer books, condition "less than 7".

<details>
<summary>Show answer</summary>

**Option (3): The seven most expensive books**

A title is listed if 0 to 6 books cost more, which gives seven titles.

</details>

**63.** In a hierarchical database, hashing locates what?

<details>
<summary>Show answer</summary>

**Option (2): Root**

Hashing finds the root record; the rest is reached through the tree.

</details>

**64.** Which normal form do relations from an E-R model have?

<details>
<summary>Show answer</summary>

**Option (3): 3NF**

**Check this one.** 3NF is the usual textbook answer for a *well-designed* E-R model. Strictly, a poor model can give a lower form, and only 1NF is guaranteed.

</details>

**65.** Are two schedules conflict serializable?

<details>
<summary>Show answer</summary>

**Option (4): Only S2**

S1: r1(Y) before w2(Y) gives T1→T2, and r2(X) before w1(X) gives T2→T1, a cycle. S2 has only T2→T1.

</details>

**66.** R(a, b, c, d) with a → c and b → d.

<details>
<summary>Show answer</summary>

**Option (1): 1NF, not 2NF**

The key is ab. Both dependencies are partial.

</details>

**67.** Many-to-one from r1 to r2 as a functional dependency.

<details>
<summary>Show answer</summary>

**Option (1): Pk(r1) → Pk(r2)**

Each r1 entity has at most one r2 entity.

</details>

**68.** Which is *false* when a DBMS uses the operating system's authorisation?

<details>
<summary>Show answer</summary>

**Option (1): More control on the grant option**

The database administrator has *less* fine control, not more. The others are real effects.

</details>

**69.** Which operations can violate a foreign key from R1 to R2?

<details>
<summary>Show answer</summary>

**Option (4): (d) and (a)**

Inserting in the referencing table (no match) and deleting in the referenced table (orphans).

</details>

**70.** h = (7x + 3) mod 4, insert 1, 3, 8, 10.

<details>
<summary>Show answer</summary>

**Option (1): 3, 10, 1, 8, then empty**

1→2, 3→0, 8→3, 10→1. No collisions.

</details>

**71.** When is an AI environment uncertain?

<details>
<summary>Show answer</summary>

**Option (2): Not fully observable or not deterministic**

Either condition alone is enough.

</details>

**72.** How does a simple reflex agent choose?

<details>
<summary>Show answer</summary>

**Option (1): The current percept only**

It has no memory of earlier percepts.

</details>

**73.** Several admissible heuristics, none dominating. Which to use?

<details>
<summary>Show answer</summary>

**Option (1): The maximum**

The maximum never overestimates and is at least as informed as each one.

</details>

**74.** Statements about A* and C*.

<details>
<summary>Show answer</summary>

**Option (2): (a) and (c)**

A\* expands all nodes with f < C* and prunes the rest. It may also expand some nodes with f **equal to** C*, so (b), read with ≥, is false.

</details>

**75.** Models of B ∨ C with four propositions.

<details>
<summary>Show answer</summary>

**Option (2): 12**

B ∨ C is true in 3 of 4 cases; A and D are free: 3 × 4 = 12.

</details>

**76.** False entails True; α ⊨ β ∧ γ gives α ⊨ β and α ⊨ γ.

<details>
<summary>Show answer</summary>

**Option (4): Both true**

False has no models, so it entails everything. A conjunction entails each part.

</details>

**77.** "Agra and Gwalior are in India" written with ∨.

<details>
<summary>Show answer</summary>

**Option (1): Valid syntax, wrong meaning**

"Both" needs ∧. With ∨ one of them would be enough.

</details>

**78.** Planning graphs, and dropping negative effects.

<details>
<summary>Show answer</summary>

**Option (2): Both true**

Both are standard sources of planning heuristics; ignoring delete lists gives a relaxed problem.

</details>

**79.** Existential instantiation of ∃x AsHighAs(x, Everest).

<details>
<summary>Show answer</summary>

**Option (4): (a) unsound, (b) sound**

The new constant must not already occur. Everest occurs; Kilimanjaro is a fresh name here.

</details>

**80.** Number of five-card hands.

<details>
<summary>Show answer</summary>

**Option (1): 2,598,960**

C(52, 5). Order does not matter.

</details>

**81.** Ford-Fulkerson with integer capacities.

<details>
<summary>Show answer</summary>

**Option (1): O(E × f)**

Each augmentation costs O(E) and adds at least 1 to the flow.

</details>

**82.** Which is false for convex minimisation?

<details>
<summary>Show answer</summary>

**Option (3): The minima form a concave set**

The set of global minima is *convex*. The other statements are standard properties.

</details>

**83.** LPP with three constraints and x ≥ 0.

<details>
<summary>Show answer</summary>

**Option (2): Unbounded**

Take x₁ = x₂ = 0, x₃ = t, x₄ = (7 + 6t)/3. All constraints hold for every t ≥ 0 and z = 5t has no limit.

</details>

**84.** p(i) = (33 − i)/561 for i = 0 to 32. Probability of an even number.

<details>
<summary>Show answer</summary>

**Option (1): 0.515**

33 + 31 + ... + 1 = 17² = 289, and 289/561 = 0.515.

</details>

**85.** Equivalent of ¬∃x Q(x).

<details>
<summary>Show answer</summary>

**Option (2): ∀x ¬Q(x)**

"None has Q" means "each lacks Q".

</details>

**86.** Union of {−i, ..., i} for all i ≥ 1.

<details>
<summary>Show answer</summary>

**Option (1): Z**

Every integer is in some Aᵢ, and nothing else is.

</details>

**87.** Match conditions with injective, surjective and constant.

<details>
<summary>Show answer</summary>

**Option (4): a-ii, b-iii, c-i**

Equal images force equal inputs: injective. Every y is reached: surjective. One value: constant.

</details>

**88.** Which relation on {0, 1, 2, 3} is an equivalence?

<details>
<summary>Show answer</summary>

**Option (2): The four pairs (0,0), (1,1), (2,2), (3,3)**

Equality is reflexive, symmetric and transitive. (1) and (3) lack reflexive pairs; (4) is not symmetric.

</details>

**89.** Which relation on functions Z to Z is an equivalence?

<details>
<summary>Show answer</summary>

**Option (4): f(x) − g(x) = k for some integer k**

k = 0 gives reflexive, −k symmetric, k₁ + k₂ transitive. Option (2) fails transitivity.

</details>

**90.** Which statement on orderings is true?

<details>
<summary>Show answer</summary>

**Option (2): ⊆ is a partial order on a power set**

(Z, ≤) *is* totally ordered. ≠ is not reflexive. The graph with loops at a and b and one edge *is* a partial order.

</details>

**91.** What kind of chip is the motherboard's "CMOS"?

<details>
<summary>Show answer</summary>

**Option (1): RAM**

It is a small battery-backed RAM holding set-up values.

</details>

**92.** RS flip-flop: when is the state unchanged?

<details>
<summary>Show answer</summary>

**Option (4): S = R = 0**

S = 1 sets, R = 1 resets, both 1 is not allowed.

</details>

**93.** Match decoder, multiplexer and demultiplexer.

<details>
<summary>Show answer</summary>

**Option (2): a-ii, b-iii, c-i**

Decoder: n to 2ⁿ. Multiplexer: 2ⁿ to 1. Demultiplexer: 1 to 2ⁿ.

</details>

**94.** Two JK flip-flops, the first one's output clocking the second.

<details>
<summary>Show answer</summary>

**Option (2): Ripple counter**

The clock is not common, so the change ripples. In a synchronous counter all share the clock.

</details>

**95.** 110101101 in hexadecimal.

<details>
<summary>Show answer</summary>

**Option (4): 1AD**

1 1010 1101 = 1, A, D.

</details>

**96.** (−14) + (−15) in 8 bits.

<details>
<summary>Show answer</summary>

**Option (1): 11100011**

−29 in 2's complement: 29 = 00011101, invert, add 1.

</details>

**97.** Match kinds of interrupt.

<details>
<summary>Show answer</summary>

**Option (4): a-iii, b-iv, c-ii**

Can be delayed: maskable. Unplanned during execution: exception. In step with the clock: synchronous.

</details>

**98.** Which is not a cache mapping?

<details>
<summary>Show answer</summary>

**Option (4): Segmented-page mapping**

It belongs to virtual memory.

</details>

**99.** K-map: Σ(0, 1, 2, 8, 9, 12, 13), d(10, 11, 14, 15).

<details>
<summary>Show answer</summary>

**Option (2): A + B′D′ + B′C′**

8 to 15 form A. 0, 2, 8, 10 form B′D′. 0, 1, 8, 9 form B′C′.

</details>

**100.** 8085: LDA, MVI B 30H, ADD B, STA.

<details>
<summary>Show answer</summary>

**Option (3): Memory 8000H to memory 8001H**

LDA and STA use memory, not ports. The program also **adds 30H** (for example 05H becomes 35H, ASCII "5"), which the option does not mention.

</details>
