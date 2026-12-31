# December 2016, Paper 2 Computer Science: explained answers

**Step 1.** Open the [official question paper (PDF)](https://www.ugcnetonline.in/question_papers/Jan%202017/Paper%20II/JA-087-17-II.pdf) and answer it.

**Step 2.** Come back and open each answer. The numbers match the paper.

The line beside each number only reminds you of the topic. The full question and options are in the official PDF.

> **These are my worked answers, not the official key.** I found no official December 2016 key that could be opened when this page was written (26 December 2026). Answers marked "Check this one", "Disputed", "Judgement" or "Faulty" need extra care.

## Questions and answers

**1.** Values of a recursive sequence F(n) = (10F(n−1) + 100)/F(n−2).

<details>
<summary>Show answer</summary>

**Option (1): (1, 110, 1200)**

1, 1, 110, 1200, 110, 1, 1, ... The sequence repeats with these three values.

</details>

**2.** Match absurd, ambiguous, axiom, conjecture.

<details>
<summary>Show answer</summary>

**Option (1): a-i, b-ii, c-iii, d-iv**

An axiom is accepted without proof; a conjecture is an informed guess.

</details>

**3.** Compositions of three functions.

<details>
<summary>Show answer</summary>

**Option (4): (x²+1)⁻⁴ and [(x³−4x)²+1]⁻⁴**

h(g(x)) = (1/(x²+1))⁴. Then put f(x) in place of x.

</details>

**4.** Multiples of 6 between 0 and 100, and −6 and 34.

<details>
<summary>Show answer</summary>

**Option (3): 17 and 7**

**Check this one.** Counting the end points gives 17 and 7. Excluding them gives 16 and 6, which is option (1). I take "between" as inclusive.

</details>

**5.** Conditions on a Hamiltonian graph.

<details>
<summary>Show answer</summary>

**Option (4): All of the above (likely intended)**

**Faulty question.** These are *sufficient* conditions (Dirac, edge count, Ore), not necessary ones: the 5-cycle is Hamiltonian and satisfies none of them.

</details>

**6.** (P→Q) ∧ (R→S), P ∨ R.

<details>
<summary>Show answer</summary>

**Option (4): Q ∨ S**

This rule is constructive dilemma.

</details>

**7.** Why is ECL fast?

<details>
<summary>Show answer</summary>

**Option (2): Saturation**

Transistors that never saturate have no storage delay to recover from.

</details>

**8.** JK inputs of a 3-bit down counter.

<details>
<summary>Show answer</summary>

**Option (4): II, IV, VI**

Q₀ always toggles. Q₁ toggles when Q₀ = 0. Q₂ toggles when Q₁ = Q₀ = 0.

</details>

**9.** Octal 0.4051 in decimal.

<details>
<summary>Show answer</summary>

**Option (1): 0.5100098**

2089/4096.

</details>

**10.** Octal 2357 in hexadecimal.

<details>
<summary>Show answer</summary>

**Option (3): 4EF**

010 011 101 111 = 0100 1110 1111.

</details>

**11.** What cannot be passed to a C++ function?

<details>
<summary>Show answer</summary>

**Option (4): Header file**

A header is text included before compilation, not a value.

</details>

**12.** How does C++ treat overloaded functions?

<details>
<summary>Show answer</summary>

**Option (1): A separate function for each definition**

The compiler gives each one its own (mangled) name. They may have the same number of arguments with different types.

</details>

**13.** Storage class with global visibility.

<details>
<summary>Show answer</summary>

**Option (2): Extern**

A file-level static name is limited to its file.

</details>

**14.** Operator that cannot be overloaded.

<details>
<summary>Show answer</summary>

**Option (4): Structure reference (.)**

`.`, `.*`, `::`, `?:` and `sizeof` cannot be.

</details>

**15.** X & (X − 1) for a power of 2.

<details>
<summary>Show answer</summary>

**Option (2): All zeros**

A power of 2 has a single 1; subtracting 1 clears it and sets the lower bits.

</details>

**16.** Space for varchar(20) 'Ram' and char(20) 'Sita'.

<details>
<summary>Show answer</summary>

**Option (2): 3 and 20**

CHAR is padded to full length. VARCHAR stores only what is used (plus a small length field).

</details>

**17.** Examples of integrity constraints.

<details>
<summary>Show answer</summary>

**Option (3): (A), (B) true; (C) false**

A budget of zero is not a sensible rule.

</details>

**18.** Tables for M, N, a 1-to-many and a many-to-many relationship.

<details>
<summary>Show answer</summary>

**Option (4): 3**

M, N and one table for the many-to-many. The 1-to-many becomes a foreign key.

</details>

**19.** R(MNPQ), M→N, P→Q, split into MN and PQ.

<details>
<summary>Show answer</summary>

**Option (1): Dependency preserving, not lossless**

Both dependencies survive, but the parts share no attribute.

</details>

**20.** Order of a B+ tree leaf: 1 KB block, 7-byte pointer, 14-byte key.

<details>
<summary>Show answer</summary>

**No printed option follows**

**Faulty question as printed.** Each entry needs 21 bytes, so about 48 fit. The option 63 matches a well-known version with a **9-byte** key and a 6-byte block pointer: (1024 − 6)/16 = 63.

</details>

**21.** Costs in a sorted array.

<details>
<summary>Show answer</summary>

**Option (3): O(n), O(n), O(1), O(1)**

Insertion and deletion shift elements. The extremes are at the ends.

</details>

**22.** Stack, queue and back.

<details>
<summary>Show answer</summary>

**Option (2): B**

The queue holds A, B, C, D, E. A then B go back to the stack, so B is on top.

</details>

**23.** Which tree is a valid max-heap?

<details>
<summary>Show answer</summary>

**Option (2): B**

Each parent must be at least as large as its children. In A, 4 has child 8; in C, 1 has child 7; in D, 3 has children 9 and 10.

</details>

**24.** Expected collisions of one key under universal hashing, n ≤ m.

<details>
<summary>Show answer</summary>

**Option (1): 1**

It is (n − 1)/m, which is below 1.

</details>

**25.** Which statement on algorithms is false?

<details>
<summary>Show answer</summary>

**Option (2): B**

BFS *can* find connected components. Prefix and postfix walks alone do not fix a binary tree.

</details>

**26.** Match layers and protocols.

<details>
<summary>Show answer</summary>

**Option (1): a-iv, b-i, c-ii, d-iii**

HTTP, TCP, IP, PPP from top to bottom.

</details>

**27.** Largest data the application can pass to TCP.

<details>
<summary>Show answer</summary>

**Option (3): 2¹⁶ bytes − TCP header (nearest)**

**Disputed question.** TCP takes a byte stream, so an application may pass data of *any* size. The options describe the limit of one *segment*, for which (3) is nearest.

</details>

**28.** Where does a packet for another network go?

<details>
<summary>Show answer</summary>

**Option (4): Default gateway**

The router then forwards it.

</details>

**29.** How are distance vector tables updated?

<details>
<summary>Show answer</summary>

**Option (3): Exchanging information with neighbours**

Each router sends its vector to its neighbours from time to time.

</details>

**30.** How does link state routing find routes?

<details>
<summary>Show answer</summary>

**Option (2): Dijkstra's algorithm**

Each router runs it on the full map.

</details>

**31.** Strings matching `p+[3-5]*[xyz]`.

<details>
<summary>Show answer</summary>

**Option (4): I, IV, V**

One or more p, then digits 3 to 5, then one of x, y, z. 6 is not allowed, and "ppp5" lacks the last letter.

</details>

**32.** Assembly: xor, shift by 3, add 90H, adc.

<details>
<summary>Show answer</summary>

**Option (1): 0270H**

AX = 0F00H; after the shift 01E0H. E0 + 90 = 170H, so AL = 70H with carry. AH = 1 + 0 + 1 = 2.

</details>

**33.** Which tool specifies lexical and syntax analysis?

<details>
<summary>Show answer</summary>

**Option (4): Neither**

The two are exchanged. Lexical: regular expressions and finite automata. Syntax: CFG and PDA.

</details>

**34.** 3AH − 49H in 8 bits.

<details>
<summary>Show answer</summary>

**Option (3): F1H, CF = 1, SF = 1**

The result is −15 = F1H, with a borrow and a negative sign. (AL and BL are 8086 registers, although the paper says 8085.)

</details>

**35.** Functions of a linker.

<details>
<summary>Show answer</summary>

**Option (1): Only I**

It replaces *symbolic* references by addresses, the reverse of II.

</details>

**36.** Semaphore 1; three waits, two signals.

<details>
<summary>Show answer</summary>

**Option (1): 0**

1 − 3 + 2 = 0.

</details>

**37.** TLB 30 ns, memory 90 ns, hit ratio 70%.

<details>
<summary>Show answer</summary>

**Option (2): 147 ns**

0.7 × 120 + 0.3 × 210 = 84 + 63.

</details>

**38.** Match I/O components.

<details>
<summary>Show answer</summary>

**Option (1): a-iii, b-iv, c-i, d-ii**

The controller transfers data, the driver processes the request, the handler reads the controller registers, the kernel schedules.

</details>

**39.** Which scheduling can cause starvation?

<details>
<summary>Show answer</summary>

**Option (2): c, d, e**

Priority and shortest-first methods. FCFS and round robin serve everyone.

</details>

**40.** What is a distributed operating system?

<details>
<summary>Show answer</summary>

**Option (3): Tight software on loose hardware**

Separate machines (loose hardware) look like one system (tight software).

</details>

**41.** What does software engineering cover?

<details>
<summary>Show answer</summary>

**Option (3): All aspects of software production**

Theories belong to computer science; hardware is included in *system* engineering.

</details>

**42.** Which is not in McCall's model?

<details>
<summary>Show answer</summary>

**Option (4): Production costs and scheduling**

The three groups are operation, revision and transition.

</details>

**43.** Statements on coupling and cohesion.

<details>
<summary>Show answer</summary>

**Option (2): Only S3**

S1 defines cohesion and S2 defines coupling: the names are exchanged.

</details>

**44.** When is prototyping useful?

<details>
<summary>Show answer</summary>

**Option (2): When the customer cannot define requirements clearly**

A prototype helps users see what they want.

</details>

**45.** Pattern that adds behaviour at run time.

<details>
<summary>Show answer</summary>

**Option (2): Decorator**

It wraps the object. A proxy controls access.

</details>

**46.** Match e-commerce models.

<details>
<summary>Show answer</summary>

**Option (1): a-i, b-ii, c-iii, d-iv**

Affiliate: partner links. Viral: word of mouth. Group purchase: joint demand. Barter: exchange.

</details>

**47.** Finding useful patterns in large databases.

<details>
<summary>Show answer</summary>

**Option (1): Data mining**

A warehouse stores the data; mining analyses it.

</details>

**48.** Uses of mobile computing.

<details>
<summary>Show answer</summary>

**Option (2): Both true**

Travelling sales staff and location services are standard examples.

</details>

**49.** Minimum spectrum for W-CDMA.

<details>
<summary>Show answer</summary>

**Option (4): 5 MHz**

Each carrier is 5 MHz wide.

</details>

**50.** Statements on ERP.

<details>
<summary>Show answer</summary>

**Option (3): (A), (B) true; (C) false**

ERP integrates processes in real time but is costly to introduce.

</details>
