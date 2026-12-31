# Normalisation

Splitting tables to avoid repeated facts: functional dependency, 1NF to 5NF, BCNF

## Start

### The idea in one minute

One notebook lists each student with the teacher's phone number. The teacher changes the number, and you must correct 60 lines. Miss one, and the notebook contradicts itself. Normalisation stores each fact once.

### Words you need first

| Word | Meaning |
|---|---|
| **Redundancy** | the same fact many times |
| **Anomaly** | trouble caused by it |
| **X → Y** | if X is known, Y is fixed |
| **Decompose** | split a table |
| **Lossless** | nothing is lost when joined again |

### The whole picture

```mermaid
flowchart LR
N0["1NF: single values"]
N1["2NF: whole key"]
N2["3NF: no chain"]
N3["BCNF: every left side is a key"]
N4["4NF"]
N5["5NF"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

### Anomalies

Update: must change many rows. Insert: cannot store a teacher without a student. Delete: removing the last student loses the teacher.

**Where it is used**

- A sign that a table should be split

### Functional dependency

X → Y means that two rows with the same X have the same Y.

**Main points**

- **Armstrong's rules:** reflexive, augmentation, transitive
- **Closure X⁺:** all that X fixes

**Example:** Roll number → name. Name does not → roll number, because two people may share a name.

**Where it is used**

- **Finding keys:** X is a super key if X⁺ has every attribute

### First normal form

One value in each cell. No lists such as "Hindi, English".

**Advantages**

- Every value can be searched

### Second normal form

No fact may depend on only a part of the key.

**Example:** Key (student, course). Student name depends on student only, so move it to its own table.

**Where it is used**

- Tables with a key of several columns

> **Common mistake:** If every key is one column, 2NF is automatic.

### Third normal form

No non-key column may depend on another non-key column.

```mermaid
flowchart LR
E[Employee] --> D[Department] --> L[Location]
```

**Example:** Employee → department → location: put department and location in another table.

**Advantages**

- Always possible without loss and with all dependencies kept

### Boyce-Codd normal form

For every X → Y, X must be a super key. A little stricter than 3NF.

**Advantages**

- No redundancy from functional dependencies

**Disadvantages and limits**

- Some dependencies may be lost in the split

### Fourth and fifth normal form

4NF removes independent lists in one table (a person's phones and hobbies). 5NF removes redundancy that needs a split into three or more tables.

**Advantages**

- Removes repetition that BCNF leaves

**Disadvantages and limits**

- Seldom needed in practice

### Is more always better?

Normalisation is good for correct updates. Reading needs more joins.

**Advantages**

- Small, clean tables

**Disadvantages and limits**

- Slower reports

**Where it is used**

- Data warehouses often keep some repetition on purpose

## Lesson

### First walk-through

**Normalisation** splits tables so that each fact is stored once. If a teacher's phone number is written in 50 rows, you must change it 50 times and may miss one.

```mermaid
flowchart TD
  N0["1NF: single values"] --> N1
  N1["2NF: no partial dependency"] --> N2
  N2["3NF: no transitive dependency"] --> N3
  N3["BCNF: every determinant is a key"] --> N4
  N4["4NF: no multivalued dependency"]
```

**Functional dependency X → Y:** if you know X, you know Y. Roll number → name.

**Closure X⁺:** everything you can find out from X. If X⁺ has all columns, X is a super key.

**Steps:**

- **1NF:** one value per cell.
- **2NF:** 1NF, and no non-key column depends on only part of a key.
- **3NF:** 2NF, and no non-key column depends on another non-key column (no **transitive** dependency).
- **BCNF:** for every X → Y that is not trivial, X is a super key.
- **4NF:** no unwanted **multivalued** dependency. **5NF:** no unwanted **join** dependency.

**Worked example.** Student(roll, name, dept, dept_head). roll → dept and dept → dept_head. The head depends on the key only through dept, so it breaks 3NF. Split: Student(roll, name, dept) and Dept(dept, dept_head).

**Worked example.** R(A, B, C, D) with A → B, B → C, C → D. A⁺ = {A, B, C, D}, so A is the key. B → C breaks 3NF, so R is only in 2NF.

**Good splitting:** **lossless** means joining gives back exactly the original. For two parts, the shared columns must be a key of at least one part. **Dependency preserving** means every rule can still be checked inside one table.

**Exam tip.** 3NF can always be both lossless and dependency preserving. BCNF can always be lossless, but may lose a dependency.

**Quick check.** If every candidate key has a single column, which normal form is automatic after 1NF?

<details>
<summary>Show the answer</summary>

2NF, because there is no "part of a key".

</details>

### Why bad tables hurt: anomalies

Table: (roll, name, course, teacher, teacher_phone).

- **Insert anomaly:** you cannot add a new teacher until a student takes the course.
- **Update anomaly:** a new phone number must be changed in many rows.
- **Delete anomaly:** if the last student leaves, the teacher's details vanish.

Splitting into Student, Course and Teacher cures all three.

### Rules for functional dependencies

**Armstrong's rules:**

- **Reflexive:** if Y is part of X, then X → Y.
- **Augmentation:** if X → Y, then XZ → YZ.
- **Transitive:** if X → Y and Y → Z, then X → Z.

From these come **union** (X → Y and X → Z give X → YZ), **decomposition** (the reverse) and **pseudo-transitivity**.

### Finding candidate keys, worked

R(A, B, C, D, E) with A → B, BC → D, D → E.

```mermaid
flowchart TD
  N0["List the columns never on a right side"] --> N1
  N1["They must be in every key"] --> N2
  N2["Find their closure"] --> N3
  N3["All columns? It is the key"] --> N4
  N4["Else add columns and test again"]
```

1. A and C never appear on a right side, so every key must contain them.
2. (AC)⁺: start AC. A → B gives ABC. BC → D gives ABCD. D → E gives ABCDE. All columns.
3. So **AC** is the only candidate key.

### Several candidate keys, worked

R(A, B, C, D, E) with A → B, BC → D, D → A.

1. E and C are on no right side, so every key contains **CE**.
2. (CE)⁺ = CE, not enough.
3. Add one letter: ACE⁺: A → B, BC → D: all. BCE⁺: D, then A: all. DCE⁺: A, then B: all.
4. Keys: **ACE, BCE, CDE**. Every letter is prime, so R is at least in 3NF.

**When BCNF loses a dependency:** AB → C with C → B. Splitting on C → B separates A, B and C, so AB → C can no longer be checked in one table.

**5NF** is about **join dependency**; **4NF** about multivalued dependency; **DKNF** about domains and keys.

### Minimal (canonical) cover, worked

Remove everything extra from A → BC, B → C, A → B, AB → C.

1. Split the right sides: A → B, A → C, B → C, AB → C.
2. In AB → C, A alone gives C, so B is extra: it becomes A → C.
3. A → C follows from A → B and B → C, so remove it.
4. Result: **A → B, B → C**.

### Minimal cover, worked

Make the smallest set of rules that means the same.

1. One letter on each right side.
2. Remove letters from the left side that are not needed.
3. Remove rules that follow from the others.

**Worked example.** A → BC, B → C, AB → D. Step 1: A → B, A → C, B → C, AB → D. Step 2: A gives B, so AB → D becomes A → D. Step 3: A → C follows from A → B → C, so drop it. Answer: **A → B, B → C, A → D**.

**Match quickly:** BCNF: every FD comes from a key. 4NF: every MVD. 5NF (project-join normal form): every join dependency. 1NF: single values only.

### Testing the normal form, worked

R(A, B, C, D), key AB, with AB → C and B → D.

- B → D: B is only a part of the key, so there is a partial dependency. R is not in 2NF; it is only in **1NF**.
- Split: R1(A, B, C) and R2(B, D). Both are in BCNF.

**3NF test:** for each X → Y, either X is a super key or Y is a **prime attribute** (part of some key). **BCNF test:** X must be a super key, with no exception.

**Worked example.** R(Student, Subject, Teacher): (Student, Subject) → Teacher and Teacher → Subject. Teacher is not a super key, but Subject is prime. So R is in 3NF and not in BCNF.

### Lossless join and dependency preservation

Splitting R into R1 and R2 is **lossless** if their shared columns are a key of R1 or R2. In the example, the shared column B is the key of R2, so it is lossless. If not, joining creates false rows (**spurious tuples**).

### Lossless or not? Three quick cases

| Split | Shared | Lossless? | Dependencies kept? |
|---|---|---|---|
| R(A,B,C), A→B: (A,B), (A,C) | A, key of (A,B) | Yes | Yes |
| R(A,B,C), A→B, B→C: (A,B), (A,C) | A | Yes | No, B→C is lost |
| R(A,B,C,D), A→B, C→D: (A,B), (C,D) | None | No | Yes |

If the parts share nothing, joining gives every pair, so the original is lost.

**Worked example.** R(a, b, c, d) with a → c and b → d. The key is **ab**. c depends on only a, a part of the key, so R is only in **1NF**.

**Good ER designs usually give 3NF tables.** Only 1NF is truly guaranteed.

**Prime attribute:** part of some candidate key. **BCNF** may lose a dependency; 3NF never needs to.

### Fourth and fifth normal forms

A person has several hobbies and several languages, and they are not connected. In one table every hobby must be repeated with every language. This is a **multivalued dependency**: person →→ hobby. **4NF** puts them in two tables.

**Worked example.** 3 hobbies and 2 languages need 6 rows in one table, but 3 + 2 = 5 rows in two tables. With 10 and 10 it is 100 against 20.

**5NF** splits tables that can be rebuilt only by joining three or more parts.

## Examples

### Attribute closure

Start with the given letters. Use any rule whose left side you already have. Stop when nothing new comes.

**1.** R(A, B, C, D) has A → B, B → D, C → A. Find the closure of B.

<details><summary>Show the working</summary>

- Start with B.
- B → D gives BD
- **B⁺ = BD**
- B is not a super key, because A, C are missing.

</details>

**2.** R(A, B, C, D, E) has AE → C, C → B, D → E. Find the closure of BD.

<details><summary>Show the working</summary>

- Start with BD.
- D → E gives BDE
- **BD⁺ = BDE**
- BD is not a super key, because A, C are missing.

</details>

**3.** R(A, B, C, D, E) has B → A, DE → A, E → B. Find the closure of BD.

<details><summary>Show the working</summary>

- Start with BD.
- B → A gives ABD
- **BD⁺ = ABD**
- BD is not a super key, because C, E are missing.

</details>

**4.** R(A, B, C, D) has A → B, B → D, D → B. Find the closure of B.

<details><summary>Show the working</summary>

- Start with B.
- B → D gives BD
- **B⁺ = BD**
- B is not a super key, because A, C are missing.

</details>

**5.** R(A, B, C, D) has AD → B, B → C, BD → A. Find the closure of B.

<details><summary>Show the working</summary>

- Start with B.
- B → C gives BC
- **B⁺ = BC**
- B is not a super key, because A, D are missing.

</details>

**6.** R(A, B, C, D, E) has A → B, AD → B, D → E. Find the closure of AC.

<details><summary>Show the working</summary>

- Start with AC.
- A → B gives ABC
- **AC⁺ = ABC**
- AC is not a super key, because D, E are missing.

</details>

**7.** R(A, B, C, D) has A → B, BC → A, BD → C, D → C. Find the closure of AD.

<details><summary>Show the working</summary>

- Start with AD.
- A → B gives ABD
- BD → C gives ABCD
- **AD⁺ = ABCD**
- AD determines everything, so it is a super key.

</details>

**8.** R(A, B, C, D) has A → D, AD → B, BD → C. Find the closure of AD.

<details><summary>Show the working</summary>

- Start with AD.
- AD → B gives ABD
- BD → C gives ABCD
- **AD⁺ = ABCD**
- AD determines everything, so it is a super key.

</details>

**9.** R(A, B, C, D) has A → B, B → D, C → D. Find the closure of AD.

<details><summary>Show the working</summary>

- Start with AD.
- A → B gives ABD
- **AD⁺ = ABD**
- AD is not a super key, because C is missing.

</details>

**10.** R(A, B, C, D, E) has B → A, CD → E, E → A. Find the closure of B.

<details><summary>Show the working</summary>

- Start with B.
- B → A gives AB
- **B⁺ = AB**
- B is not a super key, because C, D, E are missing.

</details>

**11.** R(A, B, C, D) has B → D, BC → D, C → A. Find the closure of CD.

<details><summary>Show the working</summary>

- Start with CD.
- C → A gives ACD
- **CD⁺ = ACD**
- CD is not a super key, because B is missing.

</details>

**12.** R(A, B, C, D, E) has A → C, B → C, C → B, D → E. Find the closure of AB.

<details><summary>Show the working</summary>

- Start with AB.
- A → C gives ABC
- **AB⁺ = ABC**
- AB is not a super key, because D, E are missing.

</details>

**13.** R(A, B, C, D, E) has A → E, B → A, C → E, D → E. Find the closure of C.

<details><summary>Show the working</summary>

- Start with C.
- C → E gives CE
- **C⁺ = CE**
- C is not a super key, because A, B, D are missing.

</details>

**14.** R(A, B, C, D, E) has A → D, B → A, D → E. Find the closure of B.

<details><summary>Show the working</summary>

- Start with B.
- B → A gives AB
- A → D gives ABD
- D → E gives ABDE
- **B⁺ = ABDE**
- B is not a super key, because C is missing.

</details>

**15.** R(A, B, C, D) has B → C, CD → B, D → C. Find the closure of AD.

<details><summary>Show the working</summary>

- Start with AD.
- D → C gives ACD
- CD → B gives ABCD
- **AD⁺ = ABCD**
- AD determines everything, so it is a super key.

</details>

**16.** R(A, B, C, D, E) has AC → D, AD → E, B → E, E → D. Find the closure of B.

<details><summary>Show the working</summary>

- Start with B.
- B → E gives BE
- E → D gives BDE
- **B⁺ = BDE**
- B is not a super key, because A, C are missing.

</details>

**17.** R(A, B, C, D) has A → C, AD → C, C → A, D → C. Find the closure of D.

<details><summary>Show the working</summary>

- Start with D.
- D → C gives CD
- C → A gives ACD
- **D⁺ = ACD**
- D is not a super key, because B is missing.

</details>

**18.** R(A, B, C, D) has AC → D, CD → A, D → A. Find the closure of AC.

<details><summary>Show the working</summary>

- Start with AC.
- AC → D gives ACD
- **AC⁺ = ACD**
- AC is not a super key, because B is missing.

</details>

**19.** R(A, B, C, D, E) has A → E, CE → D, D → E, E → A. Find the closure of AC.

<details><summary>Show the working</summary>

- Start with AC.
- A → E gives ACE
- CE → D gives ACDE
- **AC⁺ = ACDE**
- AC is not a super key, because B is missing.

</details>

**20.** R(A, B, C, D) has AD → C, B → C, D → B. Find the closure of BD.

<details><summary>Show the working</summary>

- Start with BD.
- B → C gives BCD
- **BD⁺ = BCD**
- BD is not a super key, because A is missing.

</details>

### Finding candidate keys

Letters that are never on a right side must be in every key. Begin with them and add as few as possible.

**1.** R(A, B, C, D, E) has A → D, B → D, E → A. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: B, C, E
- BCE⁺ = ABCDE, and no smaller part of it works
- **Candidate key: BCE**

</details>

**2.** R(A, B, C, D, E) has B → E, BE → D, DE → A. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: B, C
- BC⁺ = ABCDE, and no smaller part of it works
- **Candidate key: BC**

</details>

**3.** R(A, B, C, D) has A → D, C → B, D → A. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: C
- AC⁺ = ABCD, and no smaller part of it works
- CD⁺ = ABCD, and no smaller part of it works
- **Candidate keys: AC, CD**

</details>

**4.** R(A, B, C, D) has AB → D, B → D, BD → A, D → A. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: B, C
- BC⁺ = ABCD, and no smaller part of it works
- **Candidate key: BC**

</details>

**5.** R(A, B, C, D) has B → D, BC → A, C → B. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: C
- C⁺ = ABCD
- **Candidate key: C**

</details>

**6.** R(A, B, C, D, E) has A → D, AB → E, E → B. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A, C
- ABC⁺ = ABCDE, and no smaller part of it works
- ACE⁺ = ABCDE, and no smaller part of it works
- **Candidate keys: ABC, ACE**

</details>

**7.** R(A, B, C, D) has A → C, AC → D, C → D, D → B. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A
- A⁺ = ABCD
- **Candidate key: A**

</details>

**8.** R(A, B, C, D, E) has AB → E, AC → E, C → A, E → C. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: B, D
- ABD⁺ = ABCDE, and no smaller part of it works
- BCD⁺ = ABCDE, and no smaller part of it works
- BDE⁺ = ABCDE, and no smaller part of it works
- **Candidate keys: ABD, BCD, BDE**

</details>

**9.** R(A, B, C, D, E) has B → E, BC → A, C → D, E → B. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: C
- BC⁺ = ABCDE, and no smaller part of it works
- CE⁺ = ABCDE, and no smaller part of it works
- **Candidate keys: BC, CE**

</details>

**10.** R(A, B, C, D) has A → D, B → C, C → A, D → B. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: none
- A⁺ = ABCD
- B⁺ = ABCD
- C⁺ = ABCD
- D⁺ = ABCD
- **Candidate keys: A, B, C, D**

</details>

**11.** R(A, B, C, D, E) has AB → C, AC → B, BD → E. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A, D
- ABD⁺ = ABCDE, and no smaller part of it works
- ACD⁺ = ABCDE, and no smaller part of it works
- **Candidate keys: ABD, ACD**

</details>

**12.** R(A, B, C, D) has A → C, B → A, D → C. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: B, D
- BD⁺ = ABCD, and no smaller part of it works
- **Candidate key: BD**

</details>

**13.** R(A, B, C, D, E) has A → D, AB → D, AD → B, E → D. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A, C, E
- ACE⁺ = ABCDE, and no smaller part of it works
- **Candidate key: ACE**

</details>

**14.** R(A, B, C, D) has A → D, AD → C, B → C. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A, B
- AB⁺ = ABCD, and no smaller part of it works
- **Candidate key: AB**

</details>

**15.** R(A, B, C, D) has A → B, B → A, C → A, D → C. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: D
- D⁺ = ABCD
- **Candidate key: D**

</details>

**16.** R(A, B, C, D) has A → D, AC → D, B → D, D → C. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A, B
- AB⁺ = ABCD, and no smaller part of it works
- **Candidate key: AB**

</details>

**17.** R(A, B, C, D) has A → D, AD → C, C → D. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A, B
- AB⁺ = ABCD, and no smaller part of it works
- **Candidate key: AB**

</details>

**18.** R(A, B, C, D, E) has A → B, C → E, CE → A. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: C, D
- CD⁺ = ABCDE, and no smaller part of it works
- **Candidate key: CD**

</details>

**19.** R(A, B, C, D) has AB → D, B → D, C → D. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: A, B, C
- ABC⁺ = ABCD, and no smaller part of it works
- **Candidate key: ABC**

</details>

**20.** R(A, B, C, D, E) has AE → C, B → C, C → D, D → A. Find all candidate keys.

<details><summary>Show the working</summary>

- Never on a right side, so in every key: B, E
- BE⁺ = ABCDE, and no smaller part of it works
- **Candidate key: BE**

</details>

### Highest normal form

Find the keys first. Then test 2NF, 3NF and BCNF in that order.

**1.** R(A, B, C, D, E) has AD → C, BD → C, C → B, DE → C. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: ADE. Prime attributes: A, D, E
- AD is only part of a key, but it determines the non-prime B. This partial dependency breaks 2NF.
- **1NF**

</details>

**2.** R(A, B, C, D, E) has AE → B, BC → E, BE → C. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: ADE, ABCD. Prime attributes: A, B, C, D, E
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In AE → B, the left side is not a super key, but B is prime. So 3NF holds and BCNF does not.
- **3NF**

</details>

**3.** R(A, B, C, D, E) has AB → D, AE → D, E → C. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: ABE. Prime attributes: A, B, E
- E is only part of a key, but it determines the non-prime C. This partial dependency breaks 2NF.
- **1NF**

</details>

**4.** R(A, B, C, D) has A → D, BD → A, C → B, D → C. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: A, D. Prime attributes: A, D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In C → B, the left side is not a super key and B is not prime. This breaks 3NF.
- **2NF**

</details>

**5.** R(A, B, C, D, E) has AC → B, B → D, BD → C, E → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: AE. Prime attributes: A, E
- E is only part of a key, but it determines the non-prime B. This partial dependency breaks 2NF.
- **1NF**

</details>

**6.** R(A, B, C, D, E) has B → A, C → E, E → C. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: BCD, BDE. Prime attributes: B, C, D, E
- B is only part of a key, but it determines the non-prime A. This partial dependency breaks 2NF.
- **1NF**

</details>

**7.** R(A, B, C, D, E) has AC → E, CE → A, DE → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: ACD, CDE. Prime attributes: A, C, D, E
- DE is only part of a key, but it determines the non-prime B. This partial dependency breaks 2NF.
- **1NF**

</details>

**8.** R(A, B, C, D, E) has CD → B, D → B, DE → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: ACDE. Prime attributes: A, C, D, E
- D is only part of a key, but it determines the non-prime B. This partial dependency breaks 2NF.
- **1NF**

</details>

**9.** R(A, B, C, D, E) has BE → D, CE → B, D → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: ACE. Prime attributes: A, C, E
- CE is only part of a key, but it determines the non-prime B. This partial dependency breaks 2NF.
- **1NF**

</details>

**10.** R(A, B, C, D) has A → B, AC → D, B → C, D → A. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: A, D. Prime attributes: A, D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In B → C, the left side is not a super key and C is not prime. This breaks 3NF.
- **2NF**

</details>

**11.** R(A, B, C, D) has AB → D, AD → C, C → A. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: AB, BC. Prime attributes: A, B, C
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In AD → C, the left side is not a super key, but C is prime. So 3NF holds and BCNF does not.
- **3NF**

</details>

**12.** R(A, B, C, D) has BC → A, BD → C, C → B, D → C. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: D. Prime attributes: D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In BC → A, the left side is not a super key and A is not prime. This breaks 3NF.
- **2NF**

</details>

**13.** R(A, B, C, D) has A → B, AB → C, AD → B, BC → A. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: AD, BCD. Prime attributes: A, B, C, D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In A → B, the left side is not a super key, but B is prime. So 3NF holds and BCNF does not.
- **3NF**

</details>

**14.** R(A, B, C, D) has A → D, B → A, C → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: C. Prime attributes: C
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In A → D, the left side is not a super key and D is not prime. This breaks 3NF.
- **2NF**

</details>

**15.** R(A, B, C, D) has AB → C, AC → D, C → D. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: AB. Prime attributes: A, B
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In AC → D, the left side is not a super key and D is not prime. This breaks 3NF.
- **2NF**

</details>

**16.** R(A, B, C, D) has A → D, B → A, D → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: AC, BC, CD. Prime attributes: A, B, C, D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- In A → D, the left side is not a super key, but D is prime. So 3NF holds and BCNF does not.
- **3NF**

</details>

**17.** R(A, B, C, D) has A → D, AB → C, AD → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: A. Prime attributes: A
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- Every left side is a super key.
- **BCNF**

</details>

**18.** R(A, B, C, D) has AB → D, B → A, BD → C, CD → B. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: B, CD. Prime attributes: B, C, D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- Every left side is a super key.
- **BCNF**

</details>

**19.** R(A, B, C, D) has A → C, AC → B, B → D, D → A. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: A, B, D. Prime attributes: A, B, D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- Every left side is a super key.
- **BCNF**

</details>

**20.** R(A, B, C, D) has AB → D, B → A, C → B, D → C. What is its highest normal form?

<details><summary>Show the working</summary>

- Candidate keys: B, C, D. Prime attributes: B, C, D
- No non-prime attribute depends on only a part of a key, so 2NF holds.
- Every left side is a super key.
- **BCNF**

</details>

## Remember

### The problem

**Start here.** One table holds everything:

| roll | name | course | teacher | teacher_phone |
|---|---|---|---|---|
| 1 | Asha | DB | Rao | 111 |
| 1 | Asha | OS | Sen | 222 |
| 2 | Ravi | DB | Rao | 111 |

- **Update anomaly:** Rao's new phone number must be changed in many rows.
- **Insertion anomaly:** a new course with no student cannot be stored.
- **Deletion anomaly:** if student 1 leaves OS, Sen's phone number is lost.

The cure: *one fact in one place*. Normalisation splits tables by a clear rule.

### Functional dependencies

X → Y means: two rows with the same X must have the same Y. Here roll → name, course → teacher, teacher → teacher_phone.

**Trap.** Data can only *disprove* a dependency. It comes from the meaning, not from today's rows.

**Armstrong's axioms:** reflexivity (Y ⊆ X gives X → Y), augmentation (X → Y gives XZ → YZ), transitivity. From them follow union, decomposition and pseudotransitivity. **Not** allowed: from XY → Z to X → Z.

### Closure and keys

**Closure X⁺** = everything that X determines. Start with X and keep adding.

**Worked example.** R(A, B, C, D, E) with A → B, BC → D, D → E.

- A⁺ = {A, B}.
- AC⁺ = {A, C, B, D, E}: everything. So AC is a key.
- A and C never appear on a right side, so they are in *every* key. **AC is the only key.**

**Method for keys**

1. Attributes that are never on a right side are in every key.
2. Find the closure of that set. If it is everything, it is the only key.
3. If not, add other attributes one at a time.

**Several keys.** R(A, B, C) with A → B, B → C, C → A has three keys: A, B, C.

**Minimal cover.** (1) one attribute on each right side; (2) remove extra attributes on the left; (3) remove dependencies that follow from others. *Example:* A → BC, B → C, AB → C. Split: A → B, A → C, B → C, AB → C. In AB → C, A is extra as B → C. A → C follows from A → B → C. Result: **A → B, B → C**.

### Normal forms

```mermaid
flowchart LR
  A["1NF: atomic values"] --> B["2NF: no part-key dependency"]
  B --> C["3NF: no non-key to non-key"]
  C --> D["BCNF: every determinant is a super key"]
  D --> E["4NF: no multivalued mix"]
  E --> F["5NF: no join dependency left"]
```

**A line to remember for 1NF to 3NF:** every non-key fact depends on *the key, the whole key, and nothing but the key*.

*Prime* attribute = part of some candidate key.

| Form | Test for each non-trivial X → A |
|---|---|
| 2NF | A non-prime attribute must not depend on a *part* of a candidate key |
| 3NF | X is a super key **or** A is prime |
| BCNF | X is a super key |

**Worked example: normalise the table above.** The key is {roll, course}.

1. roll → name and course → teacher are part-key: **2NF fails**. Split: STUDENT(roll, name), COURSE(course, teacher, teacher_phone), TAKES(roll, course).
2. In COURSE, teacher → teacher_phone is transitive: **3NF fails**. Split: COURSE(course, teacher), TEACHER(teacher, teacher_phone).

All four tables are now in BCNF.

#### Find the highest normal form

| Relation | Dependencies | Key | Highest |
|---|---|---|---|
| R(A, B, C, D) | A → B, C → D | AC | 1NF: A is part of the key |
| R(A, B, C) | A → B, B → C | A | 2NF: B → C is transitive |
| R(A, B, C) | AB → C, C → B | AB, AC | 3NF: B is prime, C is no super key |
| R(A, B) | any | – | BCNF, for every two-attribute relation |

### 3NF or BCNF?

**The classic case.** TEACH(student, subject, teacher). Each teacher teaches one subject (teacher → subject), and {student, subject} → teacher. It is in 3NF, since *subject* is prime, but not in BCNF. Splitting into (teacher, subject) and (student, teacher) is lossless but **loses** the rule {student, subject} → teacher.

| | 3NF | BCNF |
|---|---|---|
| Lossless split always possible | Yes | Yes |
| Dependencies always kept | **Yes** | No |
| Redundancy from dependencies | A little may stay | None |

### Lossless and dependency-preserving

**Start here.** After splitting, joining the parts must give back exactly the original: no lost rows and no *extra* ones.

> R into R1 and R2 is lossless if the common attributes are a key of R1 or of R2.

*Example.* R(A, B, C), A → B. Split AB and AC: common A → B, lossless. Split AB and BC: common B determines neither A nor C, so it is **lossy**.

**Trap.** "Lossy" gives **more** rows, not fewer. Information is lost because you cannot tell which are true.

### 4NF and 5NF

A **multivalued dependency** X →→ Y: the Y values do not depend on the rest. If a student has 3 hobbies and 2 phones in one table, 3 × 2 = **6** rows are needed. 4NF splits it into (student, hobby) and (student, phone): 5 rows.

**5NF** (project-join form): a table that can be rebuilt only from three or more parts together is split.

**Expert note.** Finding all keys, or testing if an attribute is prime, is NP-complete in general. In practice, tables are often kept in 3NF, and *denormalised* on purpose for reports.

## Recall

**R(A, B, C, D) with AB → C, C → D, D → A. Find all candidate keys.**

**AB, BC, BD**.

---

**What is the highest normal form of question 1's relation?**

**3NF**. All attributes are prime. C → D breaks BCNF.

---

**R(P, Q, R, S) with P → QR, R → S. Is the split (P, Q, R), (R, S) lossless?**

**Yes**. R is the key of (R, S). It also keeps the dependencies.

---

**Can a relation with a one-attribute key only fail 2NF?**

**No**, if it is in 1NF. A one-attribute key has no proper part.
