# Query processing and optimization

How the database finds the fastest way to answer

## Start

### The idea in one minute

To meet a friend you can take three roads to the same place. A route planner compares them before you start. A query optimiser does that for your SQL.

### Words you need first

| Word | Meaning |
|---|---|
| **Plan** | the chosen way to get the answer |
| **Cost** | mainly the number of disk blocks read |
| **Index** | a quick finding list |
| **Selectivity** | the share of rows that pass |

### The whole picture

```mermaid
flowchart LR
N0["SQL"]
N1["Check and parse"]
N2["Relational algebra"]
N3["Optimiser"]
N4["Best plan"]
N5["Result"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

### Steps of query processing: the basics

Parse, translate to algebra, optimise, run.

**Where it is used**

- Reading the plan with EXPLAIN when a query is slow

> **Common mistake:** Disk reads take most of the time, so cost counts blocks.

### Selection

Read the whole table, or use an index.

**Advantages**

- **Index:** excellent when few rows match

**Disadvantages and limits**

- **Index:** slower than a full read when most rows match

### Sorting

If the data does not fit in memory, sort pieces and merge them (external merge sort).

**Where it is used**

- ORDER BY, removing doubles, merge join

### Join algorithms: the basics

Three common ways.

**Main points**

- **Nested loop:** compare each with each; any condition, but slow
- **Merge join:** both sorted, walk together
- **Hash join:** put one in buckets, look up the other; only for equality

**Advantages**

- **Hash join:** quick for large tables
- **Merge join:** excellent if already sorted

**Disadvantages and limits**

- **Nested loop:** slow for large tables
- **Hash join:** needs memory

### Optimisation rules

Do selections and projections early, so that later steps carry less. Do the smallest joins first.

**Picture it:** Throw out bad vegetables before washing the whole basket.

**Advantages**

- Smaller tables at each step

**Disadvantages and limits**

- Rules alone do not know the real sizes of the tables

### Cost-based optimisation: the basics

The system estimates sizes from statistics and takes the cheapest plan.

**Advantages**

- Adapts to the data

**Disadvantages and limits**

- Old statistics give bad plans
- Trying every order takes too long

### Files and indexes

Primary index: on the ordering key. Clustering index: on an ordering non-key. Secondary: on any other column. B+ trees keep sorted keys; hashing finds one key at once.

**Advantages**

- **B+ tree:** ranges and equality
- **Hash:** fastest equality

**Disadvantages and limits**

- Every index slows inserts and takes space
- **Hash:** no ranges

## Lesson

### First walk-through

The same question can be answered in many ways. **Query processing** finds and runs a good one, like a map app choosing a route.

**Steps:** check and parse the SQL, change it to relational algebra, find the cheapest plan (**optimization**), run it.

**Simple rules that save work (heuristics):**

- Pick rows (σ) as early as possible, so fewer rows move on.
- Pick columns (π) early too.
- Replace × followed by a condition with a join.
- Do the smallest join first.

**Cost-based optimization** estimates disk reads using table sizes and counts, because the disk is the slow part.

**Join methods:**

- **Nested loop:** for each row of one table, scan the other.
- **Block nested loop:** the same, but block by block.
- **Sort-merge:** sort both, then walk together.
- **Hash join:** put matching keys in the same bucket.

**Worked example.** Tables R of 100 blocks and S of 400 blocks. Block nested loop with 3 buffer pages and R outside: 100 + 100 × 400 = 40,100 reads. With S outside: 400 + 400 × 100 = 40,400. The smaller table should be outside.

**Indexes** help find rows quickly. A **primary index** is on the ordering key, a **clustering index** on an ordering non-key, and a **secondary index** on anything else. **B+ trees** keep all data pointers in the leaves, which are linked, so range searches are fast.

**Exam tip.** A **dense** index has an entry for every search value. A **sparse** index has one per block and needs sorted data.

**Quick check.** Why push selections down the query tree?

<details>
<summary>Show the answer</summary>

To make the intermediate results smaller, so later steps cost less.

</details>

### Steps of query processing

```mermaid
flowchart LR
  Q[SQL] --> P[Parser] --> A[Relational algebra] --> O[Optimiser] --> E[Execution plan] --> R[Result]
```

The optimiser uses facts from the catalogue: number of rows, number of blocks, number of different values, and which indexes exist.

### Heuristic optimisation, worked

Question: names of students in CS who take course C1.

**Slow:** Student × Enrols, then pick rows. With 1000 students and 5000 enrolments, that makes 5,000,000 pairs.

**Quick:** first pick CS students (say 100) and C1 enrolments (say 50), then join: 100 × 50 = 5000 comparisons at most.

Same answer, a thousand times less work.

### Indexes: dense, sparse and multilevel

**Worked example.** A file has 30,000 records of 100 bytes and blocks of 1024 bytes. Records per block = 10, so 3000 blocks. An index entry is 15 bytes, so 68 fit in a block. A **sparse** primary index has 3000 entries = 45 blocks. Binary search: ⌈log₂ 45⌉ = 6, plus 1 for the data = **7** reads, against 12 without an index.

```mermaid
flowchart LR
  R["Indexes"] --> N0["Dense: an entry for every key value"]
  R --> N1["Sparse: an entry for each block"]
  R --> N2["Multilevel: an index on the index"]
```

**Hash index:** instant for "equals", useless for "between". **B+ tree:** good for both.

### Clustered and unclustered index cost

In a **clustered** index the rows lie in the same order as the index, so a range reads few blocks. In an **unclustered** one each row may lie in another block.

**Worked example.** Read 1000 matching rows, 50 rows to a block. Clustered: 1000/50 = 20 blocks. Unclustered: up to 1000 blocks. A full scan of a 400-block table would be cheaper than that.

**Index facts:** it is separate from the data file, can be made and dropped at any time, can enforce a unique key, speeds up reading and slows down writing.

### How many pointers fit in one index block?

**Worked example.** Block 1024 bytes, key 12, block pointer 8. A node with P pointers has P − 1 keys: 8P + 12(P − 1) ≤ 1024, so 20P ≤ 1036 and P = **51**.

**B+ tree leaf:** it holds pairs (key, record pointer) and one pointer to the next leaf. Example: Key 12, record pointer 8, next 8: 20 × n + 8 ≤ 1024: n = 50.

**Kinds of index:** primary (ordering key field), clustering (ordering **non-key** field), secondary (field that does not order the file).

**Binary search** in a sorted file of B blocks: log₂ B block reads.

### Hash files that can grow

Plain hashing uses a fixed number of buckets. When the file grows, chains of overflow blocks make it slow.

**Extendible hashing:** a **directory** uses the first (or last) few bits of the hash value. The number of bits is the **global depth**. When a bucket is full, only that bucket is split; sometimes the directory doubles.

**Worked example.** Global depth 2: the directory has 2² = 4 entries: 00, 01, 10, 11. If a full bucket needs a third bit, it grows to 8 entries.

**Linear hashing** needs no directory: it splits the buckets one after another, in a fixed order.

**Hashing or B+ tree?** Hashing is good for "key = 25". Only a tree helps with "key between 20 and 30".

### Cost of selections and joins

| Method | Blocks read |
|---|---|
| Linear search of b blocks | b (b/2 on average for a key) |
| Binary search on a sorted file | ⌈log₂ b⌉ |
| B+ tree of height h on a key | h + 1 |
| Block nested loop, 3 buffers | bR + bR × bS |
| Sorted merge join (already sorted) | bR + bS |
| Hash join | 3(bR + bS) |

**Worked example.** bR = 100, bS = 400: hash join 1500, against 40,100 for the nested loop.

### External sorting

A file larger than memory is sorted in parts. **Pass 0:** fill memory, sort, write a **run**. **Next passes:** merge several runs at a time.

```mermaid
flowchart TD
  N0["Read as much as fits in memory"] --> N1
  N1["Sort it and write a run"] --> N2
  N2["Repeat for all data"] --> N3
  N3["Merge the runs"] --> N4
  N4["One sorted file"]
```

**Worked example.** 108 blocks with 5 buffers. Pass 0: ⌈108/5⌉ = 22 runs. Then merge 4 at a time: 6, then 2, then 1. In total 4 passes, and 2 × 108 × 4 = **864** block transfers.

## Examples

### B⁺ tree order and index size

Always find first how many entries fit in one block.

**1.** A disk block has 512 bytes. A key takes 8 bytes and a block pointer 8 bytes. What is the largest order (number of children) of a B⁺ tree internal node?

<details><summary>Show the working</summary>

- n pointers and n − 1 keys must fit.
- 8n + 8(n − 1) ≤ 512
- n ≤ 520 ÷ 16 = 32.5
- **n = 32**

</details>

**2.** A disk block has 512 bytes. A key takes 6 bytes and a block pointer 8 bytes. What is the largest order (number of children) of a B⁺ tree internal node?

<details><summary>Show the working</summary>

- n pointers and n − 1 keys must fit.
- 8n + 6(n − 1) ≤ 512
- n ≤ 518 ÷ 14 = 37
- **n = 37**

</details>

**3.** A sorted file has 625 blocks. Each index entry takes 15 bytes and a block has 2048 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 136
- Level 1: ⌈625 ÷ 136⌉ = 5 blocks
- Level 2: ⌈5 ÷ 136⌉ = 1 block
- **2 levels**, and 2 + 1 = **3 reads**

</details>

**4.** A sorted file has 5,000 blocks. Each index entry takes 16 bytes and a block has 512 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 32
- Level 1: ⌈5,000 ÷ 32⌉ = 157 blocks
- Level 2: ⌈157 ÷ 32⌉ = 5 blocks
- Level 3: ⌈5 ÷ 32⌉ = 1 block
- **3 levels**, and 3 + 1 = **4 reads**

</details>

**5.** A disk block has 2048 bytes. A key takes 8 bytes and a block pointer 8 bytes. What is the largest order (number of children) of a B⁺ tree internal node?

<details><summary>Show the working</summary>

- n pointers and n − 1 keys must fit.
- 8n + 8(n − 1) ≤ 2048
- n ≤ 2056 ÷ 16 = 128.5
- **n = 128**

</details>

**6.** A sorted file has 2,500 blocks. Each index entry takes 16 bytes and a block has 4096 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 256
- Level 1: ⌈2,500 ÷ 256⌉ = 10 blocks
- Level 2: ⌈10 ÷ 256⌉ = 1 block
- **2 levels**, and 2 + 1 = **3 reads**

</details>

**7.** A sorted file has 6,250 blocks. Each index entry takes 10 bytes and a block has 1024 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 102
- Level 1: ⌈6,250 ÷ 102⌉ = 62 blocks
- Level 2: ⌈62 ÷ 102⌉ = 1 block
- **2 levels**, and 2 + 1 = **3 reads**

</details>

**8.** A disk block has 1024 bytes. A key takes 10 bytes and a block pointer 8 bytes. What is the largest order (number of children) of a B⁺ tree internal node?

<details><summary>Show the working</summary>

- n pointers and n − 1 keys must fit.
- 8n + 10(n − 1) ≤ 1024
- n ≤ 1034 ÷ 18 = 57.44
- **n = 57**

</details>

**9.** A sorted file has 2,500 blocks. Each index entry takes 20 bytes and a block has 2048 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 102
- Level 1: ⌈2,500 ÷ 102⌉ = 25 blocks
- Level 2: ⌈25 ÷ 102⌉ = 1 block
- **2 levels**, and 2 + 1 = **3 reads**

</details>

**10.** A disk block has 4096 bytes. A key takes 8 bytes and a block pointer 4 bytes. What is the largest order (number of children) of a B⁺ tree internal node?

<details><summary>Show the working</summary>

- n pointers and n − 1 keys must fit.
- 4n + 8(n − 1) ≤ 4096
- n ≤ 4104 ÷ 12 = 342
- **n = 342**

</details>

**11.** A sorted file has 1,250 blocks. Each index entry takes 15 bytes and a block has 1024 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 68
- Level 1: ⌈1,250 ÷ 68⌉ = 19 blocks
- Level 2: ⌈19 ÷ 68⌉ = 1 block
- **2 levels**, and 2 + 1 = **3 reads**

</details>

**12.** A disk block has 1024 bytes. A key takes 9 bytes and a block pointer 4 bytes. What is the largest order (number of children) of a B⁺ tree internal node?

<details><summary>Show the working</summary>

- n pointers and n − 1 keys must fit.
- 4n + 9(n − 1) ≤ 1024
- n ≤ 1033 ÷ 13 = 79.46
- **n = 79**

</details>

**13.** A file has 10,000 records of 100 bytes in blocks of 2048 bytes. Records are not split. How many blocks does it need, and how many block reads does a binary search need?

<details><summary>Show the working</summary>

- Records in a block = ⌊2048 ÷ 100⌋ = 20
- Blocks = ⌈10,000 ÷ 20⌉ = **500**
- ⌈log₂ 500⌉ = **9 reads**

</details>

**14.** A disk block has 4096 bytes. A key takes 9 bytes and a block pointer 6 bytes. What is the largest order (number of children) of a B⁺ tree internal node?

<details><summary>Show the working</summary>

- n pointers and n − 1 keys must fit.
- 6n + 9(n − 1) ≤ 4096
- n ≤ 4105 ÷ 15 = 273.67
- **n = 273**

</details>

**15.** A file has 50,000 records of 200 bytes in blocks of 512 bytes. Records are not split. How many blocks does it need, and how many block reads does a binary search need?

<details><summary>Show the working</summary>

- Records in a block = ⌊512 ÷ 200⌋ = 2
- Blocks = ⌈50,000 ÷ 2⌉ = **25,000**
- ⌈log₂ 25,000⌉ = **15 reads**

</details>

**16.** A sorted file has 2,000 blocks. Each index entry takes 15 bytes and a block has 512 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 34
- Level 1: ⌈2,000 ÷ 34⌉ = 59 blocks
- Level 2: ⌈59 ÷ 34⌉ = 2 blocks
- Level 3: ⌈2 ÷ 34⌉ = 1 block
- **3 levels**, and 3 + 1 = **4 reads**

</details>

**17.** A sorted file has 10,000 blocks. Each index entry takes 10 bytes and a block has 512 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 51
- Level 1: ⌈10,000 ÷ 51⌉ = 197 blocks
- Level 2: ⌈197 ÷ 51⌉ = 4 blocks
- Level 3: ⌈4 ÷ 51⌉ = 1 block
- **3 levels**, and 3 + 1 = **4 reads**

</details>

**18.** A file has 50,000 records of 50 bytes in blocks of 2048 bytes. Records are not split. How many blocks does it need, and how many block reads does a binary search need?

<details><summary>Show the working</summary>

- Records in a block = ⌊2048 ÷ 50⌋ = 40
- Blocks = ⌈50,000 ÷ 40⌉ = **1,250**
- ⌈log₂ 1,250⌉ = **11 reads**

</details>

**19.** A file has 50,000 records of 128 bytes in blocks of 1024 bytes. Records are not split. How many blocks does it need, and how many block reads does a binary search need?

<details><summary>Show the working</summary>

- Records in a block = ⌊1024 ÷ 128⌋ = 8
- Blocks = ⌈50,000 ÷ 8⌉ = **6,250**
- ⌈log₂ 6,250⌉ = **13 reads**

</details>

**20.** A sorted file has 3,125 blocks. Each index entry takes 15 bytes and a block has 4096 bytes. How many levels does a multilevel sparse index need, and how many block reads find a record?

<details><summary>Show the working</summary>

- Entries in a block = 273
- Level 1: ⌈3,125 ÷ 273⌉ = 12 blocks
- Level 2: ⌈12 ÷ 273⌉ = 1 block
- **2 levels**, and 2 + 1 = **3 reads**

</details>

## Remember

### Files and blocks

A disk is read in **blocks**. The cost of a query is mostly the number of blocks read.

**Blocking factor** = ⌊block size ÷ record size⌋. For 30,000 records of 100 bytes in 1,024-byte blocks: 10 per block, so **3,000 blocks**. A binary search on the sorted file reads ⌈log₂ 3000⌉ = **12** blocks.

### Indexes

**Start here.** An index is like the one at the back of a book: a small sorted list that points to the page.

| Index | Data file sorted on this field? | Field is a key? | Entries |
|---|---|---|---|
| Primary | Yes | Yes | One per block (*sparse*) |
| Clustering | Yes | No | One per distinct value |
| Secondary | No | Either | One per record for a key (*dense*) |

A table has at most **one** primary or clustering index, but many secondary ones.

**Worked example.** The file above, key 9 bytes, pointer 6 bytes. An index entry is 15 bytes, so 68 fit in one block. The primary index has 3,000 entries = 45 blocks. A search reads ⌈log₂ 45⌉ + 1 = 6 + 1 = **7** blocks in place of 12.

**Multilevel index:** an index on the index. 45 blocks need one block above them, so a search reads 1 + 1 + 1 = **3** blocks. The B+ tree is a multilevel index that stays balanced; see [Trees](/content/paper-2/unit-07/02-trees.md).

**Hash index:** best for `=`, useless for ranges.

- *Extendible hashing:* a directory that doubles. A bucket splits when full; the directory doubles only if local depth = global depth.
- *Linear hashing:* buckets split one after another; no directory.

**Bitmap index:** good for columns with few values, in warehouses.

### From SQL to result

```mermaid
flowchart LR
  A[SQL] --> B[Parse and check]
  B --> C[Relational algebra tree]
  C --> D[Optimiser]
  S[(Statistics)] --> D
  D --> E[Plan]
  E --> F[Execute]
```

### Heuristic optimisation

**Start here.** Make tables small as early as possible.

1. Do **selections** first (push σ down).
2. Then **projections**.
3. Change σ with × into a **join**.
4. Join the smallest results first.

*Example.* Names of employees in the IT department who earn over 50:

```mermaid
flowchart BT
  E[(EMP)] --> S1["σ salary > 50"]
  D[(DEPT)] --> S2["σ title = 'IT'"]
  S1 --> J["⋈ dept = id"]
  S2 --> J
  J --> P["π name"]
```

If EMP has 10,000 rows and DEPT 50, the cross product alone has 500,000 rows. After pushing the selections, the join handles only a few.

**Useful equalities:** σ_{a ∧ b}(R) = σ_a(σ_b(R)); σ can move through a join to the table that owns the column; joins are commutative and associative.

### Join algorithms

R has bᵣ blocks and nᵣ rows; S has bₛ blocks; R is the outer table.

| Algorithm | Block reads | Good when |
|---|---|---|
| Nested loop (row by row) | nᵣ × bₛ + bᵣ | Tiny tables |
| Block nested loop | bᵣ × bₛ + bᵣ | Little memory |
| Same with M buffers | ⌈bᵣ/(M − 2)⌉ × bₛ + bᵣ | More memory |
| Indexed nested loop | bᵣ + nᵣ × (index search) | Few outer rows, index on S |
| Sort-merge | bᵣ + bₛ, plus sorting | Already sorted |
| Hash join | 3(bᵣ + bₛ) | Large tables, `=` condition |

**Worked example.** bᵣ = 100, bₛ = 400, nᵣ = 5,000.

- Row by row, R outside: 5000 × 400 + 100 = 2,000,100.
- Block by block, R outside: 100 × 400 + 100 = **40,100**. With S outside: 400 × 100 + 400 = 40,400.
- Hash join: 3 × 500 = **1,500**.

So the **smaller** table should be the outer one in a block nested loop.

**External merge sort.** With b blocks and M buffers: ⌈b/M⌉ sorted runs, then ⌈log_{M−1}(runs)⌉ merge passes. For b = 1,000 and M = 11: 91 runs and 2 merge passes. Each pass reads and writes everything.

### Cost-based optimisation

The optimiser estimates sizes from statistics. If column A has V(A, R) different values, `A = x` is expected to return n/V rows. A join on A is about nᵣ·nₛ/max(V(A, R), V(A, S)).

**Expert note.** n tables have (2(n − 1))!/(n − 1)! join orders: 12 for 3 tables and 1,680 for 5. So optimisers use dynamic programming, and often only *left-deep* trees, which can be pipelined.

## Recall

**How many clustering indexes can a table have?**

**One**.

---

**8,192-byte blocks, 200-byte records, 100,000 records with no record split. How many blocks?**

**2,500**. 40 per block.

---

**Which index supports `BETWEEN`: hash or B+ tree?**

**B+ tree**.

---

**bᵣ = 50, bₛ = 80. What is the best block nested loop cost?**

**4,050**. 50 × 80 + 50.
