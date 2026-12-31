# November 2017, Paper 2 Computer Science: explained answers

**Step 1.** Open the [official question paper (PDF)](https://www.ugcnetonline.in/question_papers/Nov%202017/Paper%20II/N%2008717%20Paper%20II%20Computer%20Science.pdf) and answer it.

**Step 2.** Come back and open each answer. The numbers match the paper.

The line beside each number only reminds you of the topic. The full question and options are in the official PDF.

> **These are my worked answers, not the official key.** I found no official November 2017 key that could be opened when this page was written (26 December 2026). Answers marked "Check this one", "Disputed", "Judgement" or "Faulty" need extra care.

## Questions and answers

**1.** The time is 4. What is it after 101 hours?

<details>
<summary>Show answer</summary>

**Option (1): 9 o'clock**

101 mod 12 = 5, and 4 + 5 = 9.

</details>

**2.** Add 313 and 322 in base 4.

<details>
<summary>Show answer</summary>

**Option (4): 1301 (base 4)**

3 + 2 = 11₄, then 1 + 2 + 1 = 10₄, then 3 + 3 + 1 = 13₄. Check: 55 + 58 = 113.

</details>

**3.** Boolean product of a 4 × 3 and a 3 × 4 matrix.

<details>
<summary>Show answer</summary>

**Option (1): Rows 1110, 0110, 1110, 1011**

Each entry is the OR of ANDs. Row 1 of A picks rows 1 and 2 of B: 1000 OR 0110 = 1110.

</details>

**4.** Different arrangements of BANANA.

<details>
<summary>Show answer</summary>

**Option (3): 60**

6!/(3! × 2!) = 720/12.

</details>

**5.** Kruskal's algorithm on a seven-vertex graph.

<details>
<summary>Show answer</summary>

**Option (3): GC, AD, GB, GA, BF, AE**

Edges must be taken in non-decreasing weight: 2, 2, 3, 3, 4, 4. Only this list does so.

</details>

**6.** Simplify a four-variable K-map.

<details>
<summary>Show answer</summary>

**Option (1): (A + C)·D + B**

The B columns are all 1. The remaining 1s are covered by AD and CD.

</details>

**7.** Binary 1011101011 in octal.

<details>
<summary>Show answer</summary>

**Option (2): 1353**

1 011 101 011.

</details>

**8.** Equivalent of ¬(P ↔ Q).

<details>
<summary>Show answer</summary>

**Option (1): P ↔ ¬Q**

**Faulty question as printed.** Option (2), ¬P ↔ Q, is *also* equivalent. Negating either side of a biconditional negates the whole.

</details>

**9.** Negation of ∃x H(x).

<details>
<summary>Show answer</summary>

**Option (2): ∀x ¬H(x)**

"No x has H" means that every x lacks it.

</details>

**10.** Three OR gates feeding an AND gate.

<details>
<summary>Show answer</summary>

**Option (2): P₁ + P₂′P₃′**

(P₁+P₂′+P₃′)(P₁+P₂′+P₃)(P₁+P₂+P₃′) = (P₁+P₂′)(P₁+P₂+P₃′) = P₁ + P₂′P₃′.

</details>

**11.** How is `*ptrdata++` evaluated?

<details>
<summary>Show answer</summary>

**Option (1): `*(ptrdata++)`**

Postfix ++ binds before `*`. The old address is dereferenced and the pointer moves on.

</details>

**12.** Which C++ operator associates left to right?

<details>
<summary>Show answer</summary>

**Option (3): Array element access**

Postfix operators do. Unary operators, logical not and address-of go right to left.

</details>

**13.** What can a member function always access?

<details>
<summary>Show answer</summary>

**Option (1): The class of which it is a member**

All data of its class, private included.

</details>

**14.** Which is *not* correct for virtual functions?

<details>
<summary>Show answer</summary>

**Option (2): "Virtual function can be static"**

A static function has no `this` object, so run-time selection is impossible. The other statements are textbook advice, not strict rules.

</details>

**15.** Which statement on C++ templates is not correct?

<details>
<summary>Show answer</summary>

**Option (1): "Instantiated in the same way"**

In the C++ of that time, function templates deduced types from arguments, while class templates needed them written. C++17 later allowed deduction for classes too.

</details>

**16.** What is a view?

<details>
<summary>Show answer</summary>

**Option (2): Only (b)**

A view is a virtual table defined by a query. Statement (a) describes a trigger.

</details>

**17.** Which is an aggregate function?

<details>
<summary>Show answer</summary>

**Option (3): AVG**

Others are SUM, COUNT, MIN and MAX.

</details>

**18.** Match kinds of integrity.

<details>
<summary>Show answer</summary>

**Option (2): a-iv, b-iii, c-ii, d-i**

Entity: no duplicate rows. Domain: valid column values. Referential: used rows cannot be deleted. User-defined: business rules.

</details>

**19.** What prevents modification anomalies?

<details>
<summary>Show answer</summary>

**Option (4): Normal forms**

Normalisation splits relations by dependencies.

</details>

**20.** Which command changes fields of a record?

<details>
<summary>Show answer</summary>

**Option (3): MODIFY (intended)**

**Check this one.** The standard SQL command is **UPDATE**, which is not offered. MODIFY is the nearest in meaning.

</details>

**21.** Parent index in a heap stored from 1.

<details>
<summary>Show answer</summary>

**Option (3): floor(i/2)**

Children of i are 2i and 2i + 1.

</details>

**22.** Height of a BST from 10, 1, 3, 5, 15, 12, 16.

<details>
<summary>Show answer</summary>

**Option (1): 3**

The longest path is 10-1-3-5, which has 3 edges. (Counting nodes gives 4; the edge count is used.)

</details>

**23.** Which is false, with distinct weights?

<details>
<summary>Show answer</summary>

**Option (3): "No minimum spanning tree contains Emax"**

If Emax is a bridge, every spanning tree must contain it.

</details>

**24.** Merge sort of n strings of length n.

<details>
<summary>Show answer</summary>

**Option (2): O(n² log n)**

O(n log n) comparisons, each costing O(n).

</details>

**25.** In-order of a BST from its postorder.

<details>
<summary>Show answer</summary>

**Option (4): 3, 4, 5, 7, 9, 14, 15, 16, 17, 18, 20**

In-order traversal of any BST is sorted.

</details>

**26.** Which device forwards by MAC address?

<details>
<summary>Show answer</summary>

**Option (3): Switch**

A hub repeats to all ports.

</details>

**27.** Which routing ignores current traffic?

<details>
<summary>Show answer</summary>

**Option (3): Non-adaptive algorithms**

Also called static routing, so (1) is close, but the definition quoted is that of non-adaptive algorithms.

</details>

**28.** Address size in Gigabit Ethernet.

<details>
<summary>Show answer</summary>

**Option (2): 48 bits**

All Ethernet types use 48-bit MAC addresses.

</details>

**29.** Which is the end-to-end layer?

<details>
<summary>Show answer</summary>

**Option (4): Transport layer**

It connects processes at the two ends; lower layers work hop by hop.

</details>

**30.** Address used by a host while booting.

<details>
<summary>Show answer</summary>

**Option (1): 0.0.0.0**

It means "this host", for example in a DHCP request.

</details>

**31.** Loop that decrements ax ten times from 0.

<details>
<summary>Show answer</summary>

**Option (2): ax = FFF6h, cx = 0**

0Ah = 10 passes. −10 in 16 bits is FFF6h.

</details>

**32.** stc, rcl 3, rol 4, shr 2, mul 2 on 11010110.

<details>
<summary>Show answer</summary>

**Option (1): ax = 003Ch, CF = 0**

After rcl: B7h. After rol: 7Bh. After shr 2: 1Eh. Times 2: 3Ch. The high half is 0, so CF = 0.

</details>

**33.** Which expression gives only odd binary numbers?

<details>
<summary>Show answer</summary>

**Option (3): `0*1*0*1+`**

Odd numbers end in 1. Only this expression forces a final 1.

</details>

**34.** Three statements on grammars.

<details>
<summary>Show answer</summary>

**Option (4): All three**

(a) aaa has two trees. (b) 01 comes from 0S1 and from 01S. (c) S → U → yT, T → xSy, S → T → xy gives yxxyy.

</details>

**35.** Match parts of a compiler.

<details>
<summary>Show answer</summary>

**Option (1): a-iii, b-iv, c-ii, d-i**

Syntax: parser. Characters to words: scanner. Meaning: semantic analysis. IR to IR: optimizer.

</details>

**36.** Ability to adapt to increased load.

<details>
<summary>Show answer</summary>

**Option (2): Scalability**

Fault tolerance concerns failures.

</details>

**37.** Head goes to the end and returns without serving.

<details>
<summary>Show answer</summary>

**Option (4): C-SCAN**

C-LOOK returns from the last *request*, not from the end of the disk.

</details>

**38.** Best order of files on a sequential device.

<details>
<summary>Show answer</summary>

**Option (2): F4, F6, F3, F1, F2, F5**

Shortest first gives the smallest average access time: 60, 65, 75, 150, 225, 275.

</details>

**39.** Who hands the CPU to the chosen process?

<details>
<summary>Show answer</summary>

**Option (1): Dispatcher**

The scheduler *chooses*; the dispatcher switches context.

</details>

**40.** Two atomic semaphore operations.

<details>
<summary>Show answer</summary>

**Option (4): wait, signal**

Also written P and V.

</details>

**41.** Why does software deteriorate?

<details>
<summary>Show answer</summary>

**Option (3): Change requests introduce errors**

Each change can have side effects. Hardware wears out; software does not.

</details>

**42.** What is software re-engineering?

<details>
<summary>Show answer</summary>

**Option (3): Reorganise and modify to improve maintainability**

Recovering source from machine code is a reverse engineering task.

</details>

**43.** Which is *not* an agile idea?

<details>
<summary>Show answer</summary>

**Option (4): A separate testing phase after build**

Agile teams test continuously.

</details>

**44.** Normal order of testing.

<details>
<summary>Show answer</summary>

**Option (2): Unit, integration, validation, system**

Pressman's order: system testing, with hardware and people, comes last.

</details>

**45.** Which testing follows a maintenance change?

<details>
<summary>Show answer</summary>

**Option (4): Regression testing**

It repeats earlier tests to find side effects.

</details>

**46.** Fastest supercomputer (2017).

<details>
<summary>Show answer</summary>

**Option (1): Sunway TaihuLight**

It led the TOP500 list in 2017. **Dated question:** other machines have led since.

</details>

**47.** Which statement on ERP is true?

<details>
<summary>Show answer</summary>

**Option (2): A combination of separate applications**

ERP packages combine modules for finance, stock, staff and so on. "Fully achieve" and "only one way" are overstatements.

</details>

**48.** Which is not clustering?

<details>
<summary>Show answer</summary>

**Option (3): K-nearest neighbour**

K-NN is supervised classification.

</details>

**49.** Lowest-power IoT radio among the options.

<details>
<summary>Show answer</summary>

**Option (1): Zigbee**

It is designed for low data rate and long battery life. Bluetooth Low Energy, not listed, is also very low in power.

</details>

**50.** Amdahl's law with a 5% sequential part.

<details>
<summary>Show answer</summary>

**Option (3): 20**

The limit is 1/0.05.

</details>
