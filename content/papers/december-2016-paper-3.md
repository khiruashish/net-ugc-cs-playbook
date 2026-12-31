# December 2016, Paper 3 Computer Science: explained answers

**Step 1.** Open the [official question paper (PDF)](https://www.ugcnetonline.in/question_papers/Jan%202017/Paper%20III/JA-087-17-III.pdf) and answer it.

**Step 2.** Come back and open each answer. The numbers match the paper.

The line beside each number only reminds you of the topic. The full question and options are in the official PDF.

> **These are my worked answers, not the official key.** I found no official December 2016 key that could be opened when this page was written (26 December 2026). Answers marked "Check this one", "Disputed", "Judgement" or "Faulty" need extra care.

## Questions and answers

**1.** Interrupt classified by its timing with the system clock.

<details>
<summary>Show answer</summary>

**Option (4): Synchronous interrupt**

Maskable and non-maskable is a different classification.

</details>

**2.** Which is *incorrect* for virtual memory?

<details>
<summary>Show answer</summary>

**Option (2): "More I/O is required"**

Textbooks list *less* I/O to load or swap programs as a benefit, because only needed parts are loaded.

</details>

**3.** Blocks B and C of a microprogrammed control unit.

<details>
<summary>Show answer</summary>

**Option (2): Control address register and control memory**

The sequencer gives the next address to the CAR, which selects a word in control memory for the data register.

</details>

**4.** Match addressing modes.

<details>
<summary>Show answer</summary>

**Option (1): a-iv, b-iii, c-i, d-ii**

Implied: in the instruction definition. Immediate: operand in the instruction. (The paper's wording for immediate is poor, but no other matching works.)

</details>

**5.** What does the 5 in 8085 mean?

<details>
<summary>Show answer</summary>

**Option (2): +5 V supply only**

The older 8080 needed three supplies.

</details>

**6.** 8085: load a register pair with immediate data.

<details>
<summary>Show answer</summary>

**Option (3): LXI rp, data**

LDAX and LHLD read memory; INX increments a pair.

</details>

**7.** Conflict serializability of two schedules.

<details>
<summary>Show answer</summary>

**Option (3): Only S2**

The same item as July 2018, question 65. S1 has a cycle; S2 has only T2→T1.

</details>

**8.** Relation among keys.

<details>
<summary>Show answer</summary>

**Option (2): Primary ⊆ candidate ⊆ super**

The primary key is one of the candidate keys, and each candidate key is a minimal super key.

</details>

**9.** Many-to-one from R1 to R2.

<details>
<summary>Show answer</summary>

**Option (2): pk(R1) → pk(R2)**

One R1 tuple fixes one R2 tuple.

</details>

**10.** R(A, B, C, D), A→C, B→D.

<details>
<summary>Show answer</summary>

**Option (1): 1NF, not 2NF**

The key is AB, so both are partial dependencies.

</details>

**11.** Meaning of a correlated SQL query.

<details>
<summary>Show answer</summary>

**Option (4): Employees paid above their own company's average**

The inner query uses the company of the outer row.

</details>

**12.** B+ tree with 3 pointers after eight insertions.

<details>
<summary>Show answer</summary>

**Option (1): Root 5; then 3 and 7, 8**

Leaves: 1 3, 5, 6 7, 8, 9 12. A key equal to the separator is in the *left* subtree.

</details>

**13.** Statements on a CRT.

<details>
<summary>Show answer</summary>

**Option (4): All of the above**

Persistence, control electrode and electron gun are all described correctly.

</details>

**14.** Operations on GKS segments.

<details>
<summary>Show answer</summary>

**Option (4): Translation, rotation, panning, zooming**

**Check this one.** Segment transformations include shifting, rotating and scaling; panning and zooming are their viewing effects.

</details>

**15.** Match parts of an LCD.

<details>
<summary>Show answer</summary>

**Option (1): a-i, b-ii, c-iii, d-iv**

The glass holds the crystal, the coating conducts, the crystal acts on the light, the film polarises.

</details>

**16.** Which step of Bresenham's circle algorithm is wrong?

<details>
<summary>Show answer</summary>

**Option (4): The step with y = y + 1**

When d ≥ 0, y must *decrease*. (The steps should also read d = d + ...)

</details>

**17.** Side effects of scan conversion.

<details>
<summary>Show answer</summary>

**Option (4): a, b, c, d**

**Check this one.** Aliasing, unequal intensity and overstriking are standard; local and global aliasing are named in the picket-fence problem.

</details>

**18.** First four DDA points from (0,0) to (8,4).

<details>
<summary>Show answer</summary>

**Option (1): (0,0), (1,1), (2,1), (3,2)**

y = 0, 0.5, 1, 1.5, rounded to 0, 1, 1, 2.

</details>

**19.** Which are not regular?

<details>
<summary>Show answer</summary>

**Option (3): (B), (C), (D)**

Prime lengths, palindromes and perfect squares need more than finite memory. Even length needs two states.

</details>

**20.** `φ* ∪ {1}*φ*`

<details>
<summary>Show answer</summary>

**Option (4): `1*`**

`φ*` is {ε}, so the result is {ε} together with `1*`, which is `1*`.

</details>

**21.** Closure under union, complement and intersection.

<details>
<summary>Show answer</summary>

**Option (3): (A) true, (B) false**

De Morgan gives (A). For (B), recursively enumerable languages are closed under both but not under complement.

</details>

**22.** Height of a derivation tree with K symbols on each right side.

<details>
<summary>Show answer</summary>

**Option (4): log_K |W| ≤ h ≤ (|W| − 1)/(K − 1)**

A full tree is the shortest. A tree that grows one node at each level is the tallest, and each step adds K − 1 leaves.

</details>

**23.** aⁿbⁿ with n ≠ 100, and equal numbers of a, b, c.

<details>
<summary>Show answer</summary>

**Option (3): L1 yes, L2 no**

Removing one string (a regular set) keeps L1 context-free. L2 needs two comparisons.

</details>

**24.** h(4) = 88. Find h(0) = k.

<details>
<summary>Show answer</summary>

**Option (3): 2**

h(2) = 2 + 4k, h(3) = 8 + 8k, h(4) = 24 + 32k, so k = 2.

</details>

**25.** Exactly one of n stations transmits.

<details>
<summary>Show answer</summary>

**Option (1): nP(1 − P)ⁿ⁻¹**

Choose the station, it sends, the others do not. Option (4) has P as a power of n.

</details>

**26.** Window size: 32-byte packets, 40 ms, 64 kbps.

<details>
<summary>Show answer</summary>

**Option (2): 10**

64,000 × 0.04 = 2560 bits, divided by 256 bits per packet.

</details>

**27.** CRC condition for an odd number of errors.

<details>
<summary>Show answer</summary>

**Option (1): (1 + x) is a factor**

A multiple of (1 + x) has an even number of terms. CRC *detects* such errors; the paper says "correct".

</details>

**28.** 48-byte message in 24 packets with 3-byte headers.

<details>
<summary>Show answer</summary>

**Option (4): 5 bytes**

48/24 = 2 bytes of data, plus 3.

</details>

**29.** Correct RSA equations.

<details>
<summary>Show answer</summary>

**Option (2): I and III**

Encryption works modulo n, but ed ≡ 1 is modulo φ(n).

</details>

**30.** Token bucket: 16 Mb, fill 2 Mbps, output 10 Mbps.

<details>
<summary>Show answer</summary>

**Option (2): 2 seconds**

16/(10 − 2).

</details>

**31.** T(n) = 2T(n/2) + n/lg n

<details>
<summary>Show answer</summary>

**Option (3): O(n lg lg n)**

Level sums are n/lg n, n/(lg n − 1), ..., a harmonic series.

</details>

**32.** Height of a decision tree for sorting.

<details>
<summary>Show answer</summary>

**Option (3): Ω(n lg n)**

It needs n! leaves, and lg(n!) = Θ(n lg n).

</details>

**33.** Operations on a red-black tree.

<details>
<summary>Show answer</summary>

**Option (2): O(lg n)**

Its height is at most 2 lg(n + 1).

</details>

**34.** Matrix chain 5, 10, 3, 12, 5.

<details>
<summary>Show answer</summary>

**Option (4): 405**

(A₁A₂)(A₃A₄): 150 + 180 + 75.

</details>

**35.** Paradigm of Dijkstra's algorithm.

<details>
<summary>Show answer</summary>

**Option (3): Greedy approach**

It fixes the nearest unvisited vertex each time.

</details>

**36.** Match algorithms with paradigms.

<details>
<summary>Show answer</summary>

**Option (4): a-iii, b-ii, c-i, d-iv**

Merge sort divides, Huffman is greedy, triangulation uses dynamic programming, subset sum backtracking.

</details>

**37.** Abstraction and encapsulation.

<details>
<summary>Show answer</summary>

**Option (4): Only I**

II again describes abstraction. Encapsulation bundles data with methods and hides the internals.

</details>

**38.** Java arrays: copy the elements, then assign a reference.

<details>
<summary>Show answer</summary>

**Option (3): 18 : 20**

p has its own copy, so the original keeps 18. q refers to p, so q[4] is 20.

</details>

**39.** Recursive Java method called with 60.

<details>
<summary>Show answer</summary>

**Option (2): 95**

60→70→80→90→100. The last call returns 99, then 98, 97, 96, 95.

</details>

**40.** Abstract classes in Java.

<details>
<summary>Show answer</summary>

**Option (4): Both**

They cannot be instantiated and are meant to be extended.

</details>

**41.** HTML that sets vertical alignment.

<details>
<summary>Show answer</summary>

**Option (1): vertical-align: middle**

For the `valign` attribute the value is "middle", not "centre".

</details>

**42.** Statements on XML, JavaScript and CSS.

<details>
<summary>Show answer</summary>

**No printed option fits**

**Faulty question as printed.** I is false (XML is case-sensitive), II true, III false (CSS works with XML), IV false (a DTD is needed for *validity*, not for well-formedness). So I, III and IV are false. Option (3) is nearest.

</details>

**43.** Regression testing and equivalence partitioning.

<details>
<summary>Show answer</summary>

**Option (1): Only I**

Equivalence partitioning is **black-box**.

</details>

**44.** Top-down testing.

<details>
<summary>Show answer</summary>

**Option (1): Only I**

It needs stubs for lower modules. Drivers are for bottom-up testing.

</details>

**45.** Version, release, variant.

<details>
<summary>Show answer</summary>

**Option (2): I-C, II-A, III-B**

A release goes to customers; a variant does the same work on another platform.

</details>

**46.** 352 FP, 8 FP per person-month, four-person team.

<details>
<summary>Show answer</summary>

**Option (4): ₹27,50,000**

44 person-months. Average salary (80 + 60 + 60 + 50)/4 = 62.5 thousand.

</details>

**47.** Validation, verification, testing, debugging.

<details>
<summary>Show answer</summary>

**Option (4): I-D, II-B, III-A, IV-C**

Right system: validation. System built right: verification.

</details>

**48.** Basic COCOMO: 1000 FP, 50 LOC per FP, given constants.

<details>
<summary>Show answer</summary>

**Option (2): 12.2 months**

50 KLOC, effort 1.4 × 50 = 70. Time 3 × 70⁰·³³ = 12.2.

</details>

**49.** 64 pages and 32 frames of 512 bytes.

<details>
<summary>Show answer</summary>

**Option (3): 15 and 14**

Offset 9 bits; page number 6, frame number 5.

</details>

**50.** SCAN from cylinder 23, moving down, 150 cylinders.

<details>
<summary>Show answer</summary>

**Option (1): 172**

Down to 0 is 23, then up to the last cylinder 149. Stopping at the last request (128) would give 151, which is not offered.

</details>

**51.** Match blocks of the UNIX file system.

<details>
<summary>Show answer</summary>

**Option (2): a-iii, b-i, c-iv, d-ii**

Boot program; file-system information; file attributes; contents.

</details>

**52.** What does fair-share scheduling use?

<details>
<summary>Show answer</summary>

**Option (3): (a), (b), (c)**

It counts use by the process and by its group, and the weight of the group.

</details>

**53.** Disadvantage of user-level threads.

<details>
<summary>Show answer</summary>

**Option (1): One system call blocks all threads**

The kernel sees one process. The other statements are advantages or neutral.

</details>

**54.** Which is wrong about init?

<details>
<summary>Show answer</summary>

**Option (3): "It is the first process"**

Process 0 (swapper or idle) comes before it. init is the first *user* process, with PID 1.

</details>

**55.** Modus ponens and modus tollens.

<details>
<summary>Show answer</summary>

**Option (4): Neither**

The rules are sound but the names are exchanged: from α infer β is modus **ponens**.

</details>

**56.** AO\* graph with an OR arc and an AND arc.

<details>
<summary>Show answer</summary>

**Option (1): A**

Cost through A = 42 + 4 = 46. Through B and C together = 22 + 3 + 24 + 2 = 51.

</details>

**57.** What does a planning graph contain?

<details>
<summary>Show answer</summary>

**Option (1): Sequence of levels**

Levels of literals and actions alternate.

</details>

**58.** Best method for game playing.

<details>
<summary>Show answer</summary>

**Option (3): Heuristic search**

The tree is too large to search fully, so positions are estimated.

</details>

**59.** When is S a logical consequence of S₁ ... Sₙ?

<details>
<summary>Show answer</summary>

**Option (2): The implication is valid**

It must hold in every interpretation. In (4) the set must include ¬S, not S.

</details>

**60.** Equivalent of (R ∨ Q) ∧ (P ∨ ¬Q).

<details>
<summary>Show answer</summary>

**Option (2): Add (R ∨ P)**

R ∨ P is the resolvent. Adding a consequence changes nothing.

</details>

**61.** Statements on deterministic and linear languages.

<details>
<summary>Show answer</summary>

**Option (2): Both true**

Equal counts need one stack but no linear grammar. The union must guess between b and bb for each a.

</details>

**62.** Which pair differs in power?

<details>
<summary>Show answer</summary>

**Option (3): DPDA and NPDA**

Nondeterminism adds power for pushdown automata only.

</details>

**63.** Which is false?

<details>
<summary>Show answer</summary>

**Option (2): "Non-r.e. languages are countable"**

All languages are uncountable and r.e. languages countable, so the rest are uncountable.

</details>

**64.** Errors corrected with minimum distance 2t + 1.

<details>
<summary>Show answer</summary>

**Option (2): t**

Balls of radius t do not overlap.

</details>

**65.** Hamming bound for a t-error-correcting code.

<details>
<summary>Show answer</summary>

**Option (1): qⁿ**

M balls must fit in the space of all qⁿ words.

</details>

**66.** Which of MS-DOS, XENIX and OS/2 lack multi-user support?

<details>
<summary>Show answer</summary>

**No printed option fits**

**Faulty question as printed.** XENIX, a UNIX, is multi-user. MS-DOS and OS/2 are both single-user, although OS/2 is multitasking. "(a) and (c)" is not offered; option (1) names only MS-DOS.

</details>

**67.** Which is not in the LZ dictionary for abbaabbaab?

<details>
<summary>Show answer</summary>

**Option (4): b a a b**

Entries: a, b, ab, bb, ba, aa, abb, baa.

</details>

**68.** Which is wrong about a loop in the transportation table?

<details>
<summary>Show answer</summary>

**Option (1): "Odd number of cells, at least 5"**

A loop has an even number of cells, at least 4.

</details>

**69.** Where does degeneracy *not* occur?

<details>
<summary>Show answer</summary>

**Option (3): (a) and (d) (nearest)**

**Check this one.** Exactly m + n − 1 allocations (d) means no degeneracy, provided they are independent. But (a), failing to compute u and v, is really a *sign* of degeneracy.

</details>

**70.** Standard form of an LPP.

<details>
<summary>Show answer</summary>

**Option (1): Slack x₄, surplus x₅, no artificial variables**

≤ gets a slack, ≥ gets a surplus. Artificial variables are added later for the starting basis.

</details>

**71.** Max-min composition of two fuzzy relations.

<details>
<summary>Show answer</summary>

**Option (3): [0.6 0.5 0.4; 0.7 0.5 0.3]**

First entry: max(min(0.6, 0.8), min(0.4, 0)) = 0.6.

</details>

**72.** Net input of a neuron with three inputs.

<details>
<summary>Show answer</summary>

**Option (3): 0.02**

0.04 − 0.04 + 0.02.

</details>

**73.** Which network uses supervised learning?

<details>
<summary>Show answer</summary>

**Option (1): (A) only**

The perceptron learns from targets. SOM is unsupervised and Hopfield stores patterns directly.

</details>

**74.** Change the first three lines to capitals.

<details>
<summary>Show answer</summary>

**Option (2): `head -3 shortlist` piped to `tr`**

`tr` reads only standard input, so the file must go through `head` first.

</details>

**75.** Match vi commands.

<details>
<summary>Show answer</summary>

**Option (4): a-iii, b-i, c-iv, d-ii**

:w saves and stays, :x saves and leaves, :q leaves, :sh opens a shell.

</details>
