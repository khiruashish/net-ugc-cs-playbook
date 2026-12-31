# Boolean algebra

Algebra with 0 and 1, and simplifying functions

## Start

### The idea in one minute

A stair light has two switches. It is on or off, nothing between. Boolean algebra is the arithmetic of such two-valued things.

### Words you need first

| Word | Meaning |
|---|---|
| **Variable** | a letter that is 0 or 1 |
| **Literal** | a variable or its complement |
| **Complement A′** | the opposite value |
| **Minterm** | a product with every variable |
| **Maxterm** | a sum with every variable |

### The whole picture

```mermaid
flowchart LR
N0["Words"]
N1["Truth table"]
N2["Boolean expression"]
N3["Simplify"]
N4["Cheap circuit"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Boolean algebra: the basics

Three operations on 0 and 1: AND (A·B), OR (A + B) and NOT (A′). In Boolean algebra 1 + 1 = 1, because "true or true" is true.

**Advantages**

- Few simple laws
- Fits circuits exactly

**Disadvantages and limits**

- Hand work is hard beyond 4 or 5 variables

**Where it is used**

- Circuits, search engines, program conditions

### Boolean functions: the basics

A rule that gives 0 or 1 for each combination of inputs. With n variables there are 2ⁿ rows and 2^(2ⁿ) functions.

**Example:** With 2 variables: 4 rows and 16 functions.

**Where it is used**

- Every digital circuit

### Representation of functions

SOP is a sum (OR) of products (AND). POS is a product (AND) of sums (OR). The canonical forms use complete minterms or maxterms.

**Example:** F = 1 for rows 1 and 3 of A, B: F = A′B + AB, which is simply B.

**Advantages**

- **Truth table:** complete
- **Formula:** short

**Disadvantages and limits**

- **Truth table:** doubles with each new variable

> **Common mistake:** Minterms come from the rows with 1. Maxterms come from the rows with 0.

### Simplification

Make the expression shorter with the same truth table, by laws, by K-map or by the Quine-McCluskey method.

**Main points**

- A + A′B = A + B
- A + AB = A
- (AB)′ = A′ + B′

**Example:** AB + AB′ = A(B + B′) = A.

**Advantages**

- Fewer gates, less cost, heat and delay

**Disadvantages and limits**

- The shortest form need not be unique

## Lesson

### First walk-through

Boolean algebra has its own full lesson with laws and circuits in **[Unit 2, lesson 1](/content/paper-2/unit-02/01-logic-gates-and-boolean-algebra.md)**. This is the part that belongs to discrete mathematics.

A **Boolean algebra** is any set with AND, OR and NOT in which the usual laws hold: commutative, distributive, identity and complement. The set {0, 1} is the smallest one. The subsets of a set are another: union acts as OR, intersection as AND, and "everything else" as NOT.

- A finite Boolean algebra always has 2ⁿ elements: 2, 4, 8, 16 and so on, never 6.
- It is a **lattice** that is both distributive and complemented.
- **Duality:** swap AND with OR and 0 with 1 in any true law, and you get another true law.

A **Boolean function** of n inputs has a truth table with 2ⁿ rows. Each row can be 0 or 1, so there are 2^(2ⁿ) different functions.

**Worked example.** How many Boolean functions of 2 variables are there? 2² = 4 rows, so 2⁴ = 16 functions. AND, OR, NAND, NOR, XOR and XNOR are six of them.

**Worked example.** Find the dual of A + 0 = A. Swap + with · and 0 with 1: A·1 = A.

**Exam tip.** The dual is not the complement. To complement a function you also flip every letter.

**Quick check.** How many Boolean functions of 3 variables are there?

<details>
<summary>Show the answer</summary>

2^(2³) = 2⁸ = 256.

</details>

### The laws in one place, with names

These are the axioms and theorems that define a Boolean algebra. Proofs and pictures are in [logic gates and Boolean algebra](/content/paper-2/unit-02/01-logic-gates-and-boolean-algebra.md).

| Name | + form | · form |
|---|---|---|
| Closure | A + B is 0 or 1 | A·B is 0 or 1 |
| Commutative | A + B = B + A | AB = BA |
| Associative | A + (B + C) = (A + B) + C | A(BC) = (AB)C |
| Distributive | A + BC = (A + B)(A + C) | A(B + C) = AB + AC |
| Identity | A + 0 = A | A·1 = A |
| Complement | A + A′ = 1 | A·A′ = 0 |
| Idempotent | A + A = A | AA = A |
| Domination | A + 1 = 1 | A·0 = 0 |
| Absorption | A + AB = A | A(A + B) = A |
| De Morgan | (A + B)′ = A′B′ | (AB)′ = A′ + B′ |

**Huntington's postulates** take only closure, commutative, distributive, identity and complement as starting points. All the others can be proved from them, even the associative law.

**The same laws appear three times in this course:** for switches (here), for statements ([logic](/content/paper-2/unit-01/01-mathematical-logic.md)) and for sets ([sets](/content/paper-2/unit-01/02-sets-and-relations.md)). Learn them once.

| Switches | Statements | Sets |
|---|---|---|
| + | ∨ | ∪ |
| · | ∧ | ∩ |
| ′ | ¬ | Complement |
| 0 and 1 | False and true | ∅ and U |

### Building a function from a truth table

Suppose a lamp must light when at least two of three switches are on.

```mermaid
flowchart TD
  N0["Truth table"] --> N1
  N1["Mark the rows with output 1"] --> N2
  N2["Write one minterm for each"] --> N3
  N3["OR them"] --> N4
  N4["Simplify"]
```

| A | B | C | F |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Rows are numbered by reading ABC as binary. F is 1 in rows 3, 5, 6, 7, so F = Σ(3, 5, 6, 7). The other rows give F = Π(0, 1, 2, 4).

Write each 1 row as a product: A′BC + AB′C + ABC′ + ABC. This is the **canonical SOP**. A K-map shortens it to **AB + BC + CA**.

### Simplifying by algebra, step by step

**Worked example.** F = A′B′C + A′BC + AB. First two terms: A′C(B′ + B) = A′C. So F = A′C + AB.

**Worked example.** F = (A + B)(A + B′). Use A + BC = (A + B)(A + C) backwards: A + BB′ = A + 0 = **A**.

**Worked example.** F = AB + A′C + BC. By consensus, BC is extra: if B = C = 1, then either A = 1 makes AB true or A = 0 makes A′C true. So F = AB + A′C.

### Complement, dual and self-dual

**Complement:** swap · and +, swap 0 and 1, and flip every letter. The complement of AB + C′ is (A′ + B′)C.

**Dual:** the same, but do not flip letters. The dual of AB + C′ is (A + B)C′.

A function is **self-dual** if it equals its dual. The "at least two of three" function is self-dual. There are 2^(2ⁿ⁻¹) self-dual functions of n letters: 16 for n = 3.

### Functionally complete sets

A set of gates is **functionally complete** if it can build every Boolean function. {AND, OR, NOT}, {AND, NOT}, {OR, NOT}, {NAND} and {NOR} are complete. {AND, OR} is not, because it can never turn all-1 inputs into 0.

### Which lattices are Boolean algebras?

![Hasse diagram of the subsets of {a, b, c}: the Boolean algebra with 8 elements](/assets/diagrams/hasse-boolean-8.svg)

*2³ = 8 elements. {a} and {b, c} are complements.*

- A finite Boolean algebra has 2ⁿ elements. So none has 5 or 6 elements.
- Every element has exactly **one** complement.
- It is distributive and complemented, and also relatively complemented.
- **Distributive → modular,** but not the other way.

**Modular lattice rule:** if a ≤ c, then a ∨ (b ∧ c) = (a ∨ b) ∧ c.

Two Boolean algebras with the same number of atoms have the same shape.

## Examples

### Finding the value of an expression

Put 0 or 1 in place of each letter. Do brackets first, then NOT, then AND, then OR.

**1.** Find F = AB + C when A = 0, B = 0, C = 1.

<details><summary>Show the working</summary>

- AB = 0
- **F = 1**

</details>

**2.** Find F = A + BC when A = 0, B = 1, C = 1.

<details><summary>Show the working</summary>

- BC = 1
- **F = 1**

</details>

**3.** Find F = A′B + C when A = 1, B = 1, C = 0.

<details><summary>Show the working</summary>

- A′ = 0
- A′B = 0
- **F = 0**

</details>

**4.** Find F = (A + B)C when A = 0, B = 1, C = 0.

<details><summary>Show the working</summary>

- A + B = 1
- **F = 0**

</details>

**5.** Find F = (A + B)′ when A = 1, B = 1.

<details><summary>Show the working</summary>

- A + B = 1
- **F = 0**

</details>

**6.** Find F = (AB)′ + C when A = 0, B = 1, C = 1.

<details><summary>Show the working</summary>

- AB = 0
- (AB)′ = 1
- **F = 1**

</details>

**7.** Find F = A ⊕ B when A = 0, B = 0.

<details><summary>Show the working</summary>

- **F = 0**

</details>

**8.** Find F = (A ⊕ B)C when A = 1, B = 0, C = 0.

<details><summary>Show the working</summary>

- A ⊕ B = 1
- **F = 0**

</details>

**9.** Find F = AB′ + A′B when A = 0, B = 0.

<details><summary>Show the working</summary>

- B′ = 1
- AB′ = 0
- A′ = 1
- A′B = 0
- **F = 0**

</details>

**10.** Find F = (A + B)(B + C) when A = 1, B = 0, C = 1.

<details><summary>Show the working</summary>

- A + B = 1
- B + C = 1
- **F = 1**

</details>

**11.** Find F = A′B′C when A = 0, B = 0, C = 1.

<details><summary>Show the working</summary>

- A′ = 1
- B′ = 1
- **F = 1**

</details>

**12.** Find F = A + B′C when A = 1, B = 0, C = 1.

<details><summary>Show the working</summary>

- B′ = 1
- B′C = 1
- **F = 1**

</details>

**13.** Find F = (A + B′)(A′ + C) when A = 0, B = 0, C = 1.

<details><summary>Show the working</summary>

- B′ = 1
- A + B′ = 1
- A′ = 1
- A′ + C = 1
- **F = 1**

</details>

**14.** Find F = ((A + B)C)′ when A = 1, B = 0, C = 1.

<details><summary>Show the working</summary>

- A + B = 1
- (A + B)C = 1
- **F = 0**

</details>

**15.** Find F = AB + BC + CA when A = 0, B = 0, C = 1.

<details><summary>Show the working</summary>

- AB = 0
- BC = 0
- CA = 0
- **F = 0**

</details>

**16.** Find F = (A′ + B)C′ when A = 0, B = 1, C = 1.

<details><summary>Show the working</summary>

- A′ = 1
- A′ + B = 1
- C′ = 0
- **F = 0**

</details>

**17.** Find F = A(B + C)′ when A = 0, B = 1, C = 1.

<details><summary>Show the working</summary>

- B + C = 1
- (B + C)′ = 0
- **F = 0**

</details>

**18.** Find F = (AB + C′)′ when A = 1, B = 1, C = 0.

<details><summary>Show the working</summary>

- AB = 1
- C′ = 1
- AB + C′ = 1
- **F = 0**

</details>

**19.** Find F = A ⊕ B ⊕ C when A = 1, B = 0, C = 1.

<details><summary>Show the working</summary>

- **F = 0**

</details>

**20.** Find F = (A + B + C)′ + AB when A = 1, B = 0, C = 1.

<details><summary>Show the working</summary>

- A + B + C = 1
- (A + B + C)′ = 0
- AB = 0
- **F = 0**

</details>

### Name the law

Look at what changed from the left side to the right side.

**1.** Which law is this: A + 0 = A?

<details><summary>Show the working</summary>

- OR with 0 changes nothing.
- **Identity law**

</details>

**2.** Which law is this: A · 1 = A?

<details><summary>Show the working</summary>

- AND with 1 changes nothing.
- **Identity law**

</details>

**3.** Which law is this: A + 1 = 1?

<details><summary>Show the working</summary>

- OR with 1 is always 1.
- **Domination (null) law**

</details>

**4.** Which law is this: A · 0 = 0?

<details><summary>Show the working</summary>

- AND with 0 is always 0.
- **Domination (null) law**

</details>

**5.** Which law is this: B + B = B?

<details><summary>Show the working</summary>

- The same input twice adds nothing new.
- **Idempotent law**

</details>

**6.** Which law is this: BB = B?

<details><summary>Show the working</summary>

- The same input twice adds nothing new.
- **Idempotent law**

</details>

**7.** Which law is this: C + C′ = 1?

<details><summary>Show the working</summary>

- One of the two is always 1.
- **Complement law**

</details>

**8.** Which law is this: CC′ = 0?

<details><summary>Show the working</summary>

- One of the two is always 0.
- **Complement law**

</details>

**9.** Which law is this: (A′)′ = A?

<details><summary>Show the working</summary>

- Two NOTs cancel.
- **Double complement (involution) law**

</details>

**10.** Which law is this: A + B = B + A?

<details><summary>Show the working</summary>

- Only the order changed.
- **Commutative law**

</details>

**11.** Which law is this: (AB)C = A(BC)?

<details><summary>Show the working</summary>

- Only the brackets moved.
- **Associative law**

</details>

**12.** Which law is this: A(B + C) = AB + AC?

<details><summary>Show the working</summary>

- A is shared out over the sum.
- **Distributive law**

</details>

**13.** Which law is this: A + BC = (A + B)(A + C)?

<details><summary>Show the working</summary>

- Ordinary algebra does not have this one.
- **Distributive law of OR over AND**

</details>

**14.** Which law is this: A + AB = A?

<details><summary>Show the working</summary>

- If A is 1, AB does not matter. If A is 0, AB is 0.
- **Absorption law**

</details>

**15.** Which law is this: A(A + B) = A?

<details><summary>Show the working</summary>

- The dual of A + AB = A.
- **Absorption law**

</details>

**16.** Which law is this: (A + B)′ = A′B′?

<details><summary>Show the working</summary>

- Break the bar, change + to ·.
- **De Morgan's first theorem**

</details>

**17.** Which law is this: (AB)′ = A′ + B′?

<details><summary>Show the working</summary>

- Break the bar, change · to +.
- **De Morgan's second theorem**

</details>

**18.** Which law is this: A + A′B = A + B?

<details><summary>Show the working</summary>

- When A is 0, A′ is 1, so A′B is just B.
- **Redundant literal rule**

</details>

**19.** Which law is this: AB + AB′ = A?

<details><summary>Show the working</summary>

- A(B + B′) = A·1. This is what a K-map pair does.
- **Combining (adjacency) law**

</details>

**20.** Which law is this: AB + A′C + BC = AB + A′C?

<details><summary>Show the working</summary>

- BC is already covered, because A is either 1 or 0.
- **Consensus theorem**

</details>

### Simplifying step by step

Take one step at a time and name the law. Every step here was checked with a truth table.

**1.** Simplify F = AB + AB′.

<details><summary>Show the working</summary>

- = A(B + B′) (take A out)
- = A(1) (complement)
- **= A** (identity)

</details>

**2.** Simplify F = A + AB.

<details><summary>Show the working</summary>

- = A(1 + B) (take A out)
- = A(1) (domination)
- **= A** (identity)

</details>

**3.** Simplify F = A + A′B.

<details><summary>Show the working</summary>

- = (A + A′)(A + B) (distributive)
- = 1(A + B) (complement)
- **= A + B** (identity)

</details>

**4.** Simplify F = A(A′ + B).

<details><summary>Show the working</summary>

- = AA′ + AB (distributive)
- = 0 + AB (complement)
- **= AB** (identity)

</details>

**5.** Simplify F = (A + B)(A + B′).

<details><summary>Show the working</summary>

- = A + BB′ (distributive)
- = A + 0 (complement)
- **= A** (identity)

</details>

**6.** Simplify F = ABC + ABC′ + AB′.

<details><summary>Show the working</summary>

- = AB(C + C′) + AB′ (take AB out)
- = AB + AB′ (complement)
- = A(B + B′) (take A out)
- **= A** (complement)

</details>

**7.** Simplify F = A′B + AB + AB′.

<details><summary>Show the working</summary>

- = B(A′ + A) + AB′ (take B out)
- = B + AB′ (complement)
- **= B + A** (redundant literal)

</details>

**8.** Simplify F = A′B′ + A′B + AB.

<details><summary>Show the working</summary>

- = A′(B′ + B) + AB (take A′ out)
- = A′ + AB (complement)
- **= A′ + B** (redundant literal)

</details>

**9.** Simplify F = AB + A′C + BC.

<details><summary>Show the working</summary>

- = AB + A′C + BC(A + A′) BC·1 ()
- = AB + A′C + ABC + A′BC (distributive)
- = AB(1 + C) + A′C(1 + B) (take out AB and A′C)
- **= AB + A′C** (domination)

</details>

**10.** Simplify F = (A + B)(A + C).

<details><summary>Show the working</summary>

- = AA + AC + AB + BC (distributive)
- = A + AC + AB + BC (idempotent)
- = A(1 + C + B) + BC (take A out)
- **= A + BC** (domination)

</details>

**11.** Simplify F = (AB)′ + A.

<details><summary>Show the working</summary>

- = A′ + B′ + A (De Morgan)
- = 1 + B′ (complement)
- **= 1** (domination)

</details>

**12.** Simplify F = (A + B)′ + B.

<details><summary>Show the working</summary>

- = A′B′ + B (De Morgan)
- **= A′ + B** (redundant literal)

</details>

**13.** Simplify F = (A + B)′(A + B).

<details><summary>Show the working</summary>

- **= 0** (complement, because X′X = 0)

</details>

**14.** Simplify F = (A′ + B)′ + A′.

<details><summary>Show the working</summary>

- = AB′ + A′ (De Morgan)
- **= B′ + A′** (redundant literal)

</details>

**15.** Simplify F = A′BC + AB′C + ABC′ + ABC.

<details><summary>Show the working</summary>

- = BC(A′ + A) + AC(B′ + B) + AB(C′ + C) (use ABC three times)
- **= BC + AC + AB** (complement)

</details>

**16.** Simplify F = A(B + C) + A′B + BC.

<details><summary>Show the working</summary>

- = AB + AC + A′B + BC (distributive)
- = B(A + A′) + AC + BC (take B out)
- = B + AC + BC (complement)
- **= B + AC** (absorption)

</details>

**17.** Simplify F = (AB′ + C)′.

<details><summary>Show the working</summary>

- = (AB′)′C′ (De Morgan)
- = (A′ + B)C′ (De Morgan again)
- **= A′C′ + BC′** (distributive)

</details>

**18.** Simplify F = AB + (A′ + B′).

<details><summary>Show the working</summary>

- = AB + (AB)′ (De Morgan backwards)
- **= 1** (complement)

</details>

**19.** Simplify F = A′B′C + A′BC + AB′.

<details><summary>Show the working</summary>

- = A′C(B′ + B) + AB′ (take A′C out)
- **= A′C + AB′** (complement)

</details>

**20.** Simplify F = (A + B′ + C)(A + B′ + C′).

<details><summary>Show the working</summary>

- = (A + B′) + CC′ (distributive)
- = (A + B′) + 0 (complement)
- **= A + B′** (identity)

</details>

### De Morgan: finding the complement

Break the bar, change the sign (+ becomes ·, · becomes +), and complement each part. Keep brackets round sums.

**1.** Find the complement of A + B.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (A + B)′ = A′ · B′
- **Answer: A′B′**

</details>

**2.** Find the complement of AB.

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- (AB)′ = A′ + B′
- **Answer: A′ + B′**

</details>

**3.** Find the complement of A′ + B.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (A′ + B)′ = (A′)′ · B′
- **= AB′**

</details>

**4.** Find the complement of A′B′.

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- (A′B′)′ = (A′)′ + (B′)′
- **= A + B**

</details>

**5.** Find the complement of AB + C.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (AB + C)′ = (AB)′ · C′
- **= (A′ + B′)C′**

</details>

**6.** Find the complement of (A + B)C.

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- ((A + B)C)′ = (A + B)′ + C′
- **= A′B′ + C′**

</details>

**7.** Find the complement of A′B + C.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (A′B + C)′ = (A′B)′ · C′
- **= (A + B′)C′**

</details>

**8.** Find the complement of AB′ + A′B.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (AB′ + A′B)′ = (AB′)′ · (A′B)′
- **= (A′ + B)(A + B′)**

</details>

**9.** Find the complement of A + BC′.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (A + BC′)′ = A′ · (BC′)′
- **= A′(B′ + C)**

</details>

**10.** Find the complement of (A + B′)(A′ + C).

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- ((A + B′)(A′ + C))′ = (A + B′)′ + (A′ + C)′
- **= A′B + AC′**

</details>

**11.** Find the complement of ABC.

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- (ABC)′ = A′ + B′ + C′
- **Answer: A′ + B′ + C′**

</details>

**12.** Find the complement of A′ + B′ + C.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (A′ + B′ + C)′ = (A′)′ · (B′)′ · C′
- **= ABC′**

</details>

**13.** Find the complement of AB + CD.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (AB + CD)′ = (AB)′ · (CD)′
- **= (A′ + B′)(C′ + D′)**

</details>

**14.** Find the complement of (A + B)(C + D).

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- ((A + B)(C + D))′ = (A + B)′ + (C + D)′
- **= A′B′ + C′D′**

</details>

**15.** Find the complement of A(B + C′).

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- (A(B + C′))′ = A′ + (B + C′)′
- **= A′ + B′C**

</details>

**16.** Find the complement of A + B(C + D).

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (A + B(C + D))′ = A′ · (B(C + D))′
- **= A′(B′ + C′D′)**

</details>

**17.** Find the complement of A′BC + D.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (A′BC + D)′ = (A′BC)′ · D′
- **= (A + B′ + C′)D′**

</details>

**18.** Find the complement of (A + B′)C + D′.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- ((A + B′)C + D′)′ = ((A + B′)C)′ · (D′)′
- **= (A′B + C′)D**

</details>

**19.** Find the complement of AB′C + A′C′.

<details><summary>Show the working</summary>

- It is a sum, so its parts are joined by · after the bar is broken.
- (AB′C + A′C′)′ = (AB′C)′ · (A′C′)′
- **= (A′ + B + C′)(A + C)**

</details>

**20.** Find the complement of (AB + C)D′.

<details><summary>Show the working</summary>

- It is a product, so its parts are joined by + after the bar is broken.
- ((AB + C)D′)′ = (AB + C)′ + (D′)′
- **= (A′ + B′)C′ + D**

</details>

### Writing the dual

The dual changes only the signs and the constants. The complement also changes the letters.

**1.** Write the dual of A + 0.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A1**
- This is the same function as the one we started with, so it is **self-dual**.

</details>

**2.** Write the dual of A · 1.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A + 0**
- This is the same function as the one we started with, so it is **self-dual**.

</details>

**3.** Write the dual of A + A′.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **AA′**

</details>

**4.** Write the dual of A(B + C).

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A + BC**

</details>

**5.** Write the dual of A + BC.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A(B + C)**

</details>

**6.** Write the dual of AB + A′C.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(A + B)(A′ + C)**

</details>

**7.** Write the dual of (A + B)(A′ + C).

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **AB + A′C**

</details>

**8.** Write the dual of A + AB.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A(A + B)**
- This is the same function as the one we started with, so it is **self-dual**.

</details>

**9.** Write the dual of A′B′ + 1.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(A′ + B′)0**

</details>

**10.** Write the dual of (A + B + C)′.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(ABC)′**

</details>

**11.** Write the dual of AB + BC + CA.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(A + B)(B + C)(C + A)**
- This is the same function as the one we started with, so it is **self-dual**.

</details>

**12.** Write the dual of A(B + 0).

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A + B1**

</details>

**13.** Write the dual of (A + 1)B.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A0 + B**
- This is the same function as the one we started with, so it is **self-dual**.

</details>

**14.** Write the dual of ABC + D.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(A + B + C)D**

</details>

**15.** Write the dual of (A + B)(C + D).

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **AB + CD**

</details>

**16.** Write the dual of A′ + B′C.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **A′(B′ + C)**

</details>

**17.** Write the dual of (AB)′.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(A + B)′**

</details>

**18.** Write the dual of A + B + C′.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **ABC′**

</details>

**19.** Write the dual of (A + B′)C + A′B.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(AB′ + C)(A′ + B)**

</details>

**20.** Write the dual of AB′ + CD′.

<details><summary>Show the working</summary>

- Swap + with · and 0 with 1. Do not touch the letters or their bars.
- **(A + B′)(C + D′)**

</details>

### From a truth table to SOP and POS

SOP uses the rows where F is 1. POS uses the rows where F is 0. Row 5 of a three-letter table means A = 1, B = 0, C = 1.

**1.** F(A, B, C) is 1 in rows 3, 4, 5 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(3, 4, 5). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′BC + AB′C′ + AB′C**
- Rows with 0: ΠM(0, 1, 2, 6, 7). In a maxterm it is the other way round.
- **POS = (A + B + C)(A + B + C′)(A + B′ + C)(A′ + B′ + C)(A′ + B′ + C′)**

</details>

**2.** F(A, B) is 1 in rows 1, 3 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(1, 3). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B + AB**
- Rows with 0: ΠM(0, 2). In a maxterm it is the other way round.
- **POS = (A + B)(A′ + B)**

</details>

**3.** F(A, B, C) is 1 in rows 4, 6, 7 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(4, 6, 7). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = AB′C′ + ABC′ + ABC**
- Rows with 0: ΠM(0, 1, 2, 3, 5). In a maxterm it is the other way round.
- **POS = (A + B + C)(A + B + C′)(A + B′ + C)(A + B′ + C′)(A′ + B + C′)**

</details>

**4.** F(A, B, C) is 1 in rows 1, 2, 3, 5, 6 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(1, 2, 3, 5, 6). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C + A′BC′ + A′BC + AB′C + ABC′**
- Rows with 0: ΠM(0, 4, 7). In a maxterm it is the other way round.
- **POS = (A + B + C)(A′ + B + C)(A′ + B′ + C′)**

</details>

**5.** F(A, B) is 1 in rows 1, 2 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(1, 2). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B + AB′**
- Rows with 0: ΠM(0, 3). In a maxterm it is the other way round.
- **POS = (A + B)(A′ + B′)**

</details>

**6.** F(A, B) is 1 in rows 0, 1, 2 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 1, 2). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′ + A′B + AB′**
- Rows with 0: ΠM(3). In a maxterm it is the other way round.
- **POS = (A′ + B′)**

</details>

**7.** F(A, B, C) is 1 in rows 1, 3, 4, 5, 6 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(1, 3, 4, 5, 6). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C + A′BC + AB′C′ + AB′C + ABC′**
- Rows with 0: ΠM(0, 2, 7). In a maxterm it is the other way round.
- **POS = (A + B + C)(A + B′ + C)(A′ + B′ + C′)**

</details>

**8.** F(A, B, C) is 1 in rows 0, 1 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 1). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C′ + A′B′C**
- Rows with 0: ΠM(2, 3, 4, 5, 6, 7). In a maxterm it is the other way round.
- **POS = (A + B′ + C)(A + B′ + C′)(A′ + B + C)(A′ + B + C′)(A′ + B′ + C)(A′ + B′ + C′)**

</details>

**9.** F(A, B, C) is 1 in rows 2, 3, 4, 6, 7 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(2, 3, 4, 6, 7). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′BC′ + A′BC + AB′C′ + ABC′ + ABC**
- Rows with 0: ΠM(0, 1, 5). In a maxterm it is the other way round.
- **POS = (A + B + C)(A + B + C′)(A′ + B + C′)**

</details>

**10.** F(A, B, C) is 1 in rows 0, 2, 4, 6 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 2, 4, 6). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C′ + A′BC′ + AB′C′ + ABC′**
- Rows with 0: ΠM(1, 3, 5, 7). In a maxterm it is the other way round.
- **POS = (A + B + C′)(A + B′ + C′)(A′ + B + C′)(A′ + B′ + C′)**

</details>

**11.** F(A, B, C) is 1 in rows 1, 5, 6, 7 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(1, 5, 6, 7). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C + AB′C + ABC′ + ABC**
- Rows with 0: ΠM(0, 2, 3, 4). In a maxterm it is the other way round.
- **POS = (A + B + C)(A + B′ + C)(A + B′ + C′)(A′ + B + C)**

</details>

**12.** F(A, B, C) is 1 in rows 0, 1, 3, 5 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 1, 3, 5). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C′ + A′B′C + A′BC + AB′C**
- Rows with 0: ΠM(2, 4, 6, 7). In a maxterm it is the other way round.
- **POS = (A + B′ + C)(A′ + B + C)(A′ + B′ + C)(A′ + B′ + C′)**

</details>

**13.** F(A, B) is 1 in rows 0, 1, 3 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 1, 3). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′ + A′B + AB**
- Rows with 0: ΠM(2). In a maxterm it is the other way round.
- **POS = (A′ + B)**

</details>

**14.** F(A, B) is 1 in rows 2, 3 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(2, 3). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = AB′ + AB**
- Rows with 0: ΠM(0, 1). In a maxterm it is the other way round.
- **POS = (A + B)(A + B′)**

</details>

**15.** F(A, B, C) is 1 in rows 0, 2, 3, 6 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 2, 3, 6). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C′ + A′BC′ + A′BC + ABC′**
- Rows with 0: ΠM(1, 4, 5, 7). In a maxterm it is the other way round.
- **POS = (A + B + C′)(A′ + B + C)(A′ + B + C′)(A′ + B′ + C′)**

</details>

**16.** F(A, B) is 1 in rows 0, 3 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 3). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′ + AB**
- Rows with 0: ΠM(1, 2). In a maxterm it is the other way round.
- **POS = (A + B′)(A′ + B)**

</details>

**17.** F(A, B, C) is 1 in rows 0, 1, 4, 5 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(0, 1, 4, 5). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C′ + A′B′C + AB′C′ + AB′C**
- Rows with 0: ΠM(2, 3, 6, 7). In a maxterm it is the other way round.
- **POS = (A + B′ + C)(A + B′ + C′)(A′ + B′ + C)(A′ + B′ + C′)**

</details>

**18.** F(A, B, C) is 1 in rows 1, 3, 5, 7 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(1, 3, 5, 7). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C + A′BC + AB′C + ABC**
- Rows with 0: ΠM(0, 2, 4, 6). In a maxterm it is the other way round.
- **POS = (A + B + C)(A + B′ + C)(A′ + B + C)(A′ + B′ + C)**

</details>

**19.** F(A, B, C) is 1 in rows 1, 2, 3, 4, 6 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(1, 2, 3, 4, 6). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′B′C + A′BC′ + A′BC + AB′C′ + ABC′**
- Rows with 0: ΠM(0, 5, 7). In a maxterm it is the other way round.
- **POS = (A + B + C)(A′ + B + C′)(A′ + B′ + C′)**

</details>

**20.** F(A, B, C) is 1 in rows 2, 4, 6, 7 of its truth table. Write the sum of products and the product of sums.

<details><summary>Show the working</summary>

- Rows with 1: Σm(2, 4, 6, 7). In a minterm, 1 gives the letter and 0 gives the letter with a bar.
- **SOP = A′BC′ + AB′C′ + ABC′ + ABC**
- Rows with 0: ΠM(0, 1, 3, 5). In a maxterm it is the other way round.
- **POS = (A + B + C)(A + B + C′)(A + B′ + C′)(A′ + B + C′)**

</details>

### Writing an expression as minterms

Find every row where the expression is 1. A missing letter can be 0 or 1, so it gives both rows.

**1.** Write F(A, B, C) = A as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 100, 101, 110, 111.
- Read these as decimal numbers: 4, 5, 6, 7.
- **F = Σm(4, 5, 6, 7)**, so F = ΠM(0, 1, 2, 3)

</details>

**2.** Write F(A, B, C) = B′ as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 000, 001, 100, 101.
- Read these as decimal numbers: 0, 1, 4, 5.
- **F = Σm(0, 1, 4, 5)**, so F = ΠM(2, 3, 6, 7)

</details>

**3.** Write F(A, B, C) = C as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 001, 011, 101, 111.
- Read these as decimal numbers: 1, 3, 5, 7.
- **F = Σm(1, 3, 5, 7)**, so F = ΠM(0, 2, 4, 6)

</details>

**4.** Write F(A, B, C) = AB as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 110, 111.
- Read these as decimal numbers: 6, 7.
- **F = Σm(6, 7)**, so F = ΠM(0, 1, 2, 3, 4, 5)

</details>

**5.** Write F(A, B, C) = A′C as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 001, 011.
- Read these as decimal numbers: 1, 3.
- **F = Σm(1, 3)**, so F = ΠM(0, 2, 4, 5, 6, 7)

</details>

**6.** Write F(A, B, C) = BC′ as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 010, 110.
- Read these as decimal numbers: 2, 6.
- **F = Σm(2, 6)**, so F = ΠM(0, 1, 3, 4, 5, 7)

</details>

**7.** Write F(A, B, C) = A + B as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 010, 011, 100, 101, 110, 111.
- Read these as decimal numbers: 2, 3, 4, 5, 6, 7.
- **F = Σm(2, 3, 4, 5, 6, 7)**, so F = ΠM(0, 1)

</details>

**8.** Write F(A, B, C) = A′ + C as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 000, 001, 010, 011, 101, 111.
- Read these as decimal numbers: 0, 1, 2, 3, 5, 7.
- **F = Σm(0, 1, 2, 3, 5, 7)**, so F = ΠM(4, 6)

</details>

**9.** Write F(A, B, C) = AB + C as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 001, 011, 101, 110, 111.
- Read these as decimal numbers: 1, 3, 5, 6, 7.
- **F = Σm(1, 3, 5, 6, 7)**, so F = ΠM(0, 2, 4)

</details>

**10.** Write F(A, B, C) = A + BC as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 011, 100, 101, 110, 111.
- Read these as decimal numbers: 3, 4, 5, 6, 7.
- **F = Σm(3, 4, 5, 6, 7)**, so F = ΠM(0, 1, 2)

</details>

**11.** Write F(A, B, C) = A′B + C as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 001, 010, 011, 101, 111.
- Read these as decimal numbers: 1, 2, 3, 5, 7.
- **F = Σm(1, 2, 3, 5, 7)**, so F = ΠM(0, 4, 6)

</details>

**12.** Write F(A, B, C) = AB′ + BC as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 011, 100, 101, 111.
- Read these as decimal numbers: 3, 4, 5, 7.
- **F = Σm(3, 4, 5, 7)**, so F = ΠM(0, 1, 2, 6)

</details>

**13.** Write F(A, B, C) = A ⊕ B as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 010, 011, 100, 101.
- Read these as decimal numbers: 2, 3, 4, 5.
- **F = Σm(2, 3, 4, 5)**, so F = ΠM(0, 1, 6, 7)

</details>

**14.** Write F(A, B, C) = (A + B)C as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 011, 101, 111.
- Read these as decimal numbers: 3, 5, 7.
- **F = Σm(3, 5, 7)**, so F = ΠM(0, 1, 2, 4, 6)

</details>

**15.** Write F(A, B, C) = A′B′ + C′ as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 000, 001, 010, 100, 110.
- Read these as decimal numbers: 0, 1, 2, 4, 6.
- **F = Σm(0, 1, 2, 4, 6)**, so F = ΠM(3, 5, 7)

</details>

**16.** Write F(A, B, C) = B + AC as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 010, 011, 101, 110, 111.
- Read these as decimal numbers: 2, 3, 5, 6, 7.
- **F = Σm(2, 3, 5, 6, 7)**, so F = ΠM(0, 1, 4)

</details>

**17.** Write F(A, B, C) = (A + B)(B + C) as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 010, 011, 101, 110, 111.
- Read these as decimal numbers: 2, 3, 5, 6, 7.
- **F = Σm(2, 3, 5, 6, 7)**, so F = ΠM(0, 1, 4)

</details>

**18.** Write F(A, B, C) = A′C + AB as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 001, 011, 110, 111.
- Read these as decimal numbers: 1, 3, 6, 7.
- **F = Σm(1, 3, 6, 7)**, so F = ΠM(0, 2, 4, 5)

</details>

**19.** Write F(A, B, C) = A ⊕ B ⊕ C as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 001, 010, 100, 111.
- Read these as decimal numbers: 1, 2, 4, 7.
- **F = Σm(1, 2, 4, 7)**, so F = ΠM(0, 3, 5, 6)

</details>

**20.** Write F(A, B, C) = AB + BC + CA as a sum of minterms.

<details><summary>Show the working</summary>

- F is 1 for ABC = 011, 101, 110, 111.
- Read these as decimal numbers: 3, 5, 6, 7.
- **F = Σm(3, 5, 6, 7)**, so F = ΠM(0, 1, 2, 4)

</details>

### Are the two expressions equal?

Compare all rows. To prove "not equal", one row is enough.

**1.** Is A + AB equal to A?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 0 0 1 1
- Right side: 0 0 1 1
- **Equal**, because every row matches

</details>

**2.** Is A + B equal to AB?

<details><summary>Show the working</summary>

- Try A = 0, B = 1.
- Left side = 1, right side = 0. One difference is enough.
- **Not equal**

</details>

**3.** Is A + A′B equal to A + B?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 0 1 1 1
- Right side: 0 1 1 1
- **Equal**, because every row matches

</details>

**4.** Is (A + B)′ equal to A′ + B′?

<details><summary>Show the working</summary>

- Try A = 0, B = 1.
- Left side = 0, right side = 1. One difference is enough.
- **Not equal**

</details>

**5.** Is (AB)′ equal to A′ + B′?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 1 1 1 0
- Right side: 1 1 1 0
- **Equal**, because every row matches

</details>

**6.** Is A(B + C) equal to AB + C?

<details><summary>Show the working</summary>

- Try A = 0, B = 0, C = 1.
- Left side = 0, right side = 1. One difference is enough.
- **Not equal**

</details>

**7.** Is A + BC equal to (A + B)(A + C)?

<details><summary>Show the working</summary>

- Left side for rows 0 to 7: 0 0 0 1 1 1 1 1
- Right side: 0 0 0 1 1 1 1 1
- **Equal**, because every row matches

</details>

**8.** Is AB + A′C + BC equal to AB + A′C?

<details><summary>Show the working</summary>

- Left side for rows 0 to 7: 0 1 0 1 0 0 1 1
- Right side: 0 1 0 1 0 0 1 1
- **Equal**, because every row matches

</details>

**9.** Is A ⊕ B equal to AB′ + A′B?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 0 1 1 0
- Right side: 0 1 1 0
- **Equal**, because every row matches

</details>

**10.** Is (A ⊕ B)′ equal to AB + A′B′?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 1 0 0 1
- Right side: 1 0 0 1
- **Equal**, because every row matches

</details>

**11.** Is A′B′ equal to (AB)′?

<details><summary>Show the working</summary>

- Try A = 0, B = 1.
- Left side = 0, right side = 1. One difference is enough.
- **Not equal**

</details>

**12.** Is A + B + C equal to A + (B + C)?

<details><summary>Show the working</summary>

- Left side for rows 0 to 7: 0 1 1 1 1 1 1 1
- Right side: 0 1 1 1 1 1 1 1
- **Equal**, because every row matches

</details>

**13.** Is A ⊕ B ⊕ C equal to A + B + C?

<details><summary>Show the working</summary>

- Try A = 0, B = 1, C = 1.
- Left side = 0, right side = 1. One difference is enough.
- **Not equal**

</details>

**14.** Is A(A + B) equal to A?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 0 0 1 1
- Right side: 0 0 1 1
- **Equal**, because every row matches

</details>

**15.** Is (A + B)(A′ + C) equal to AC + A′B?

<details><summary>Show the working</summary>

- Left side for rows 0 to 7: 0 0 1 1 0 1 0 1
- Right side: 0 0 1 1 0 1 0 1
- **Equal**, because every row matches

</details>

**16.** Is AB + C equal to (A + C)(B + C)?

<details><summary>Show the working</summary>

- Left side for rows 0 to 7: 0 1 0 1 0 1 1 1
- Right side: 0 1 0 1 0 1 1 1
- **Equal**, because every row matches

</details>

**17.** Is A′ + AB equal to A′ + B?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 1 1 0 1
- Right side: 1 1 0 1
- **Equal**, because every row matches

</details>

**18.** Is A ⊕ 1 equal to A′?

<details><summary>Show the working</summary>

- Left side for rows 0 to 1: 1 0
- Right side: 1 0
- **Equal**, because every row matches

</details>

**19.** Is AB′ + B equal to A?

<details><summary>Show the working</summary>

- Try A = 0, B = 1.
- Left side = 1, right side = 0. One difference is enough.
- **Not equal**

</details>

**20.** Is (A′ + B′)′ equal to AB?

<details><summary>Show the working</summary>

- Left side for rows 0 to 3: 0 0 0 1
- Right side: 0 0 0 1
- **Equal**, because every row matches

</details>

## Remember

### The idea

**Start here.** Boolean algebra has only two values, 0 and 1. The operations are + (OR), · (AND) and ′ (NOT). It is logic written like arithmetic, but 1 + 1 = 1.

| Law | OR form | AND form |
|---|---|---|
| Identity | A + 0 = A | A·1 = A |
| Null | A + 1 = 1 | A·0 = 0 |
| Idempotent | A + A = A | A·A = A |
| Complement | A + A′ = 1 | A·A′ = 0 |
| Absorption | A + AB = A | A(A + B) = A |
| Useful form | A + A′B = A + B | A(A′ + B) = AB |
| De Morgan | (A + B)′ = A′B′ | (AB)′ = A′ + B′ |
| Consensus | AB + A′C + BC = AB + A′C | (A + B)(A′ + C)(B + C) = (A + B)(A′ + C) |

**Duality:** swap + with · and 0 with 1 in a true law, and you get another true law. The variables stay as they are. The *complement* is different: it changes the variables too.

### Boolean functions

n variables give 2ⁿ rows and **2^(2ⁿ)** functions. For 3 variables there are 256. The number of *self-dual* functions is 2^(2ⁿ⁻¹).

**Four ways to show one function**

```mermaid
flowchart LR
  E[Expression] --- T[Truth table]
  T --- M["Σ minterms or Π maxterms"]
  M --- K[Karnaugh map]
  K --- E
```

**Worked example.** F = AB + C.

| A B C | F | A B C | F |
|---|---|---|---|
| 000 | 0 | 100 | 0 |
| 001 | 1 | 101 | 1 |
| 010 | 0 | 110 | 1 |
| 011 | 1 | 111 | 1 |

- Sum of minterms: F = **Σ(1, 3, 5, 6, 7)**.
- Product of maxterms: F = **Π(0, 2, 4)**, the rows that are missing from Σ.
- F′ = Σ(0, 2, 4).

In a **minterm** a variable that is 0 is complemented: m₅ = AB′C. In a **maxterm** a variable that is 1 is complemented: M₂ = A + B′ + C.

### Simplification by algebra

F = A′B + AB + AB′ = B(A′ + A) + AB′ = B + AB′ = **A + B**.

### Karnaugh maps

**Start here.** A K-map is a truth table folded so that neighbours differ in one variable. Two neighbouring 1s remove one variable.

**The order is 00, 01, 11, 10** (Gray code), not 00, 01, 10, 11.

**Worked example.** F(A, B, C, D) = Σ(0, 2, 5, 7, 8, 10, 13, 15)

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | **1** | 0 | 0 | **1** |
| **01** | 0 | **1** | **1** | 0 |
| **11** | 0 | **1** | **1** | 0 |
| **10** | **1** | 0 | 0 | **1** |

- The middle four: B = 1 and D = 1, so **BD**.
- The four **corners** are also neighbours, because the map wraps round: B = 0 and D = 0, so **B′D′**.
- F = BD + B′D′, which is B XNOR D.

**Rules**

1. Group sizes are powers of 2: 1, 2, 4, 8.
2. Make each group as large as possible. Groups may overlap and wrap round.
3. Cover every 1 with the fewest groups.
4. A **don't care** (X) may join a group if it helps. It need not be covered.

| Group size in a 4-variable map | Letters left |
|---|---|
| 1 | 4 |
| 2 | 3 |
| 4 | 2 |
| 8 | 1 |

**Don't-care example.** F(A, B, C) = Σ(1, 3, 5) with X at 7. Using X as 1 gives simply **F = C**.

**For product of sums,** group the 0s to get F′, then complement it.

### Prime implicants

- **Implicant:** any valid group. **Prime implicant (PI):** a group that cannot grow.
- **Essential PI:** covers a 1 that no other PI covers. It must be in every minimal answer.

**Worked example.** F(A, B, C) = Σ(1, 3, 6, 7). The PIs are A′C (1, 3), BC (3, 7) and AB (6, 7). Minterm 1 needs A′C and minterm 6 needs AB. Together they cover all, so BC is not needed. **F = A′C + AB**. This is the consensus law again.

**Expert note.** The **Quine-McCluskey** method does this in tables. It suits programs and more than about 5 variables. Exact minimisation still grows very fast, so tools use heuristics such as Espresso.

### Universal gates

NAND alone, or NOR alone, can build any function.

| Function | NAND gates | NOR gates |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| XOR | 4 | 5 |
| XNOR | 5 | 4 |

An AND-OR circuit becomes NAND-NAND with no other change. An OR-AND circuit becomes NOR-NOR.

### The algebra as a structure

A Boolean algebra is a complemented distributive lattice. A finite one always has **2ⁿ** elements. The divisors of 30 form one with 8 elements. The divisors of 12 (6 elements) do not.

## Recall

**Simplify (A + B)(A + C).**

**A + BC**.

---

**Write F(A, B, C) = Π(1, 4, 6) as a sum of minterms.**

**Σ(0, 2, 3, 5, 7)**.

---

**Write the dual of A + A′B = A + B.**

**A(A′ + B) = AB**.

---

**How many Boolean functions of 2 variables are there?**

**16**.
