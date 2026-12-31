# Sets and relations

Groups of things and links between them: equivalence relations, partial order, lattices

## Start

### The idea in one minute

Your cupboard has a shelf of shirts. The shelf is a set, each shirt is an element, and "is older than" is a relation between shirts.

### Words you need first

| Word | Meaning |
|---|---|
| **Set** | a collection of different things |
| **Element** | one thing in a set |
| **∈** | belongs to |
| **⊆** | is a subset of |
| **Relation** | a set of ordered pairs |
| **Function** | a relation that gives exactly one answer for each input |

### The whole picture

```mermaid
flowchart LR
N0["Things"]
N1["Set"]
N2["Pairs from sets"]
N3["Relation"]
N4["Equivalence or order"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Sets and set operations

Order and repetition do not matter: {1, 2} = {2, 1, 1}. Sets can be joined, compared and cut.

**Main points**

- **Union A ∪ B:** in either
- **Intersection A ∩ B:** in both
- **Difference A − B:** in A only
- **Complement:** outside A
- **Power set:** all subsets, 2ⁿ of them

**Example:** A = {1, 2, 3}, B = {3, 4}: union {1, 2, 3, 4}, intersection {3}, A − B = {1, 2}.

**Where it is used**

- Databases, search with AND and OR, probability

> **Common mistake:** ∅ is the empty set. {∅} is not empty: it has one element.

### Representation of relations

A relation can be shown as pairs, as an arrow picture or as a matrix of 0s and 1s.

**Example:** On {1, 2}, "less than" is {(1, 2)}.

**Advantages**

- **Matrix:** easy for a computer
- **Arrow picture:** easy for the eye

**Disadvantages and limits**

- Matrix needs n² places even if there are few pairs

### Properties of relations

Ask three questions. Is everything related to itself? Does it work backwards? Does it chain?

**Main points**

- **Reflexive:** every (a, a) is there
- **Symmetric:** (a, b) gives (b, a)
- **Antisymmetric:** both ways only if a = b
- **Transitive:** (a, b), (b, c) give (a, c)

**Example:** "Is a brother or sister of" is symmetric. "Is an ancestor of" is transitive.

**Where it is used**

- Deciding whether a relation is an equivalence or an order

> **Common mistake:** Not symmetric does not mean antisymmetric.

### Equivalence relations: the basics

Reflexive, symmetric and transitive together. It cuts a set into separate groups called classes.

**Picture it:** "Has the same birthday month as" cuts a class into at most 12 groups.

**Advantages**

- Lets us treat a whole group as one thing

**Where it is used**

- Minimising automata, modular arithmetic, sorting objects into types

### Partial ordering

Reflexive, antisymmetric and transitive. Some pairs can be compared and others cannot.

**Picture it:** Dressing: socks before shoes, but shirt and socks have no order.

**Main points**

- **Hasse diagram:** draw only the necessary lines, smaller below
- **Total order:** every pair can be compared
- **Lattice:** each pair has a least upper and a greatest lower bound

**Where it is used**

- Task scheduling, version history, subset order

### Functions

A function gives each input exactly one output, like a vending machine button.

**Main points**

- **One-one:** different inputs, different outputs
- **Onto:** every output is used
- **Bijection:** both, so it can be reversed

**Where it is used**

- Hashing, encryption (needs a reversible function), programs

## Lesson

### First walk-through

A **set** is a collection of different things, like {tea, coffee, milk}. Order does not matter and repeats are ignored.

```mermaid
flowchart LR
  R["Relation on a set"] --> N0["Reflexive: a related to a"]
  R --> N1["Symmetric: goes both ways"]
  R --> N2["Antisymmetric: both ways only if equal"]
  R --> N3["Transitive: a to b, b to c, so a to c"]
```

- **Union A ∪ B:** everything in either. **Intersection A ∩ B:** only what is in both. **Difference A − B:** in A but not in B.
- **Power set:** all possible subsets. A set of n items has 2ⁿ subsets, including the empty set.

A **relation** is a set of pairs that says who is linked to whom, such as "is a brother of".

- **Reflexive:** everyone is linked to themselves.
- **Symmetric:** if a is linked to b, then b is linked to a.
- **Antisymmetric:** a and b are linked both ways only when a = b.
- **Transitive:** if a links to b and b links to c, then a links to c.

Reflexive + symmetric + transitive is an **equivalence relation**, such as "has the same birthday as". It splits people into separate groups. Reflexive + antisymmetric + transitive is a **partial order**, such as ≤. A partial order in which every pair has a least upper bound and a greatest lower bound is a **lattice**.

A **function** gives each input exactly one output. **One-one:** no two inputs share an output. **Onto:** every possible output is used.

**Worked example.** A = {1, 2, 3}. How many relations are possible on A? There are 3 × 3 = 9 pairs. Each pair is in or out, so 2⁹ = 512.

**Exam tip.** On n items: relations 2^(n²), reflexive relations 2^(n²−n), symmetric relations 2^(n(n+1)/2).

**Quick check.** Is "is taller than" an equivalence relation?

<details>
<summary>Show the answer</summary>

No. It is not reflexive (nobody is taller than themselves) and not symmetric.

</details>

### Set operations and their laws

Take U = {1, …, 8}, A = {1, 2, 3, 4}, B = {3, 4, 5}.

![Venn diagrams of union, intersection, difference and symmetric difference](/assets/diagrams/set-operations.svg)

- A ∪ B = {1, 2, 3, 4, 5}
- A ∩ B = {3, 4}
- A − B = {1, 2}
- A′ (everything not in A) = {5, 6, 7, 8}
- **Symmetric difference** A ⊕ B = {1, 2, 5}: in exactly one of them.

De Morgan also works for sets: (A ∪ B)′ = A′ ∩ B′. **Disjoint** sets share nothing. A **partition** cuts a set into pieces that do not overlap and leave nothing out.

**Cartesian product** A × B is every pair (a, b). If A has m items and B has n, it has m × n pairs.

### Laws of set algebra

| Law | ∪ form | ∩ form |
|---|---|---|
| Commutative | A ∪ B = B ∪ A | A ∩ B = B ∩ A |
| Associative | (A ∪ B) ∪ C = A ∪ (B ∪ C) | (A ∩ B) ∩ C = A ∩ (B ∩ C) |
| Distributive | A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) | A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) |
| Identity | A ∪ ∅ = A | A ∩ U = A |
| Domination | A ∪ U = U | A ∩ ∅ = ∅ |
| Idempotent | A ∪ A = A | A ∩ A = A |
| Complement | A ∪ A′ = U | A ∩ A′ = ∅ |
| Absorption | A ∪ (A ∩ B) = A | A ∩ (A ∪ B) = A |
| De Morgan | (A ∪ B)′ = A′ ∩ B′ | (A ∩ B)′ = A′ ∪ B′ |

**Difference:** A − B = A ∩ B′. It is neither commutative nor associative. **Symmetric difference** A ⊕ B = (A − B) ∪ (B − A) is both.

**Worked example.** Simplify (A − B) ∪ (A ∩ B). It is (A ∩ B′) ∪ (A ∩ B) = A ∩ (B′ ∪ B) = A ∩ U = **A**.

**Worked example.** The union of {−1, 0, 1}, {−2, …, 2}, {−3, …, 3}, and so on for ever is the set of **all integers**. Their intersection is {−1, 0, 1}.

### Member or subset? And dictionary order

**∈** means "is one of the items". **⊆** means "all its items are in".

| Statement | True? |
|---|---|
| ∅ ∈ {∅} | Yes |
| ∅ ⊆ {0} | Yes |
| ∅ ∈ {0} | No |
| {∅} ∈ {∅} | No |
| {∅} ⊂ {∅, {∅}} | Yes |

**Lexicographic (dictionary) order:** compare from the left; a shorter word that is the start of a longer one comes first. Example: 0 &lt; 00 &lt; 01 &lt; 010 &lt; 1.

### Power sets inside power sets

The power set of n items has 2ⁿ members. Count the **top-level** items only.

**Worked example.** {x, {x, y}, z} has 3 items, because {x, y} counts as one. Its power set has 8.

**Worked example.** P(∅) = {∅} has 1. P(P(∅)) has 2. P(P(P(∅))) has 4.

### Numbers that are in two lists at once

Which numbers are in both 3k + 1 and 5k + 2 (k = 0, 1, 2 …)?

1. Write both: 1, 4, **7**, 10, 13, 16, 19, **22** … and 2, **7**, 12, 17, **22** …
2. The first common number is 7.
3. After that they meet again every LCM(3, 5) = 15 steps.

So the common numbers are **15k + 7**: 7, 22, 37 …

If the two steps share a factor, there may be no common number at all. Example: 4k + 1 is always odd and 6k + 2 always even: they never meet.

### How to show a relation: matrix and graph

Let A = {1, 2, 3} and R = {(1,1), (1,2), (2,3)}. In a **matrix**, write 1 where the pair exists.

| | 1 | 2 | 3 |
|---|---|---|---|
| **1** | 1 | 1 | 0 |
| **2** | 0 | 0 | 1 |
| **3** | 0 | 0 | 0 |

In a **directed graph**, draw an arrow for each pair.

```mermaid
flowchart LR
  a((1)) --> a
  a --> b((2)) --> c((3))
```

**Read the property from the matrix:** reflexive means all 1s on the main diagonal. Symmetric means the matrix is a mirror image across the diagonal.

### Testing relations quickly

**Worked example.** On {0, 1, 2, 3}, is R = {(0,0), (1,1), (2,2), (3,3), (1,2), (2,1)} an equivalence? All (a, a) are there: reflexive. (1,2) has (2,1): symmetric. (1,2) and (2,1) need (1,1), which is there: transitive. **Yes**, with classes {0}, {1, 2}, {3}.

**Worked example.** On functions from Z to Z, "f(1) = g(1)" is an equivalence. "f(0) = g(0) **or** f(1) = g(1)" is not: f may agree with g at 0 and g with h at 1, while f and h agree nowhere.

**Order words:**

- **Poset:** reflexive, antisymmetric, transitive. Example: ⊆ on a power set.
- **Total (linear) order:** a poset where any two can be compared. Example: ≤ on integers.
- **Well-order:** a total order where every non-empty subset has a least item. Example: ≤ on 0, 1, 2, … but not on all integers.
- **Strict order:** irreflexive and transitive, such as &lt;.

≠ is not a partial order, because it is not reflexive.

### Relations given as lists: which properties?

On {1, 2, 3, 4}:

| Relation | Check |
|---|---|
| {(1,1), (2,2), (3,3), (4,4), (1,3)} | Reflexive; antisymmetric; transitive |
| {(1,2), (2,1)} | Symmetric only; not transitive, because (1,1) is missing |
| {(1,2), (2,3), (1,3)} | Transitive and antisymmetric |
| {(1,2), (2,3)} | Antisymmetric; not transitive, because (1,3) is missing |

**Trap: "or" in a definition.** On pairs, "(a, b) R (c, d) if a ≤ c **and** b ≤ d" is a partial order. With **or** it is not: (1, 5) R (2, 3) and (2, 3) R (1, 5) both hold, yet the pairs differ, so it is not antisymmetric.

### Boolean product of matrices

To join relation R (matrix A) with S (matrix B), multiply the matrices with AND in place of × and OR in place of +. The answer has a 1 where a path goes through some middle item.

**Worked example.** A has rows (1 0) and (1 1). B has rows (0 1) and (1 0).

- Row 1: (1∧0) ∨ (0∧1) = 0, (1∧1) ∨ (0∧0) = 1 → (0 1)
- Row 2: (1∧0) ∨ (1∧1) = 1, (1∧1) ∨ (1∧0) = 1 → (1 1)

A 4 × 3 matrix with a 3 × 4 matrix gives a 4 × 4 result.

### Closures

A **closure** adds the fewest pairs needed to give a relation some property.

```mermaid
flowchart TD
  R["Relation R"] --> A["Reflexive closure: add all (a, a)"]
  R --> B["Symmetric closure: add every reverse"]
  R --> C["Transitive closure: add shortcuts, Warshall"]
```

- **Reflexive closure:** add all (a, a).
- **Symmetric closure:** for every (a, b), add (b, a).
- **Transitive closure:** if there is a path from a to b, add (a, b). **Warshall's algorithm** finds it in O(n³).

**Worked example.** R = {(1,2), (2,3)} on {1, 2, 3}. Transitive closure: add (1,3). Reflexive closure: add (1,1), (2,2), (3,3).

### Equivalence classes

An equivalence relation puts items into boxes. Each box is an **equivalence class**. Everyone in a box is related to everyone else in it, and to nobody outside.

```mermaid
flowchart TD
  A["Whole numbers, by remainder mod 3"] --> B["Class 0: 0, 3, 6 …"]
  A --> C["Class 1: 1, 4, 7 …"]
  A --> D["Class 2: 2, 5, 8 …"]
```

**Worked example.** On whole numbers, say a R b if a − b is divisible by 3. The classes are {…, 0, 3, 6, …}, {…, 1, 4, 7, …} and {…, 2, 5, 8, …}: three boxes, by remainder.

**The number of equivalence relations** on n items equals the number of ways to partition them. These are the **Bell numbers**: 1, 2, 5, 15, 52 for n = 1 to 5.

### Partial order, Hasse diagram and lattice

A partial order is "comes before" where some pairs cannot be compared. Example: "divides" on {1, 2, 3, 6}. 2 does not divide 3, and 3 does not divide 2.

A **Hasse diagram** draws it simply: smaller below, no loops, no arrows that follow from others.

```mermaid
flowchart BT
  n1[1] --- n2[2]
  n1 --- n3[3]
  n2 --- n6[6]
  n3 --- n6
```

- **Maximal:** nothing above it. **Greatest:** above everything. There can be many maximal items but at most one greatest.
- **Least upper bound (join)** of 2 and 3 is 6. **Greatest lower bound (meet)** is 1.
- If every pair has a join and a meet, it is a **lattice**. This one is.
- **Total order:** every pair can be compared, as with ≤ on numbers. Its Hasse diagram is a straight line.

### Joining two relations, and counting relations

**Composition:** go from a to b with the first relation, then from b to c with the second.

**Worked example.** First {(1, 2), (3, 4)}, then {(2, 5), (4, 1)}: the result is {(1, 5), (3, 1)}. Books differ about which one the sign R ∘ S does first, so check the wording.

**How many relations on n items?** There are n² possible pairs.

| Kind | Number | For n = 3 |
|---|---|---|
| All | 2^(n²) | 512 |
| Reflexive | 2^(n² − n) | 64 |
| Symmetric | 2^(n(n + 1)/2) | 64 |

**"Nearly equal" is not transitive.** Let x R y mean "x and y differ by less than 1". 0 R 0.7 and 0.7 R 1.4, but 0 and 1.4 differ too much. It is reflexive and symmetric only.

### Functions: one-one, onto, inverse and composition

![One-one, onto and bijective functions drawn with arrows](/assets/diagrams/function-kinds.svg)

| Kind | Test | Example |
|---|---|---|
| One-one (injective) | f(a) = f(b) forces a = b | f(x) = 2x on integers |
| Onto (surjective) | Every target is hit | f(x) = x − 1 on integers |
| Bijective | Both | f(x) = x + 5 on integers |
| Constant | One output for all | f(x) = 7 |
| Identity | f(x) = x | |

Only a **bijection** has an inverse. To find it, solve y = f(x) for x. f(x) = 2x + 3 on real numbers has f⁻¹(y) = (y − 3)/2.

**Composition** (f ∘ g)(x) = f(g(x)): do g first, then f.

**Worked example.** f(x) = x², g(x) = x + 1. (f ∘ g)(2) = f(3) = 9, but (g ∘ f)(2) = g(4) = 5. So composition is **not commutative**. It is **associative**: f ∘ (g ∘ h) = (f ∘ g) ∘ h. Also (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹.

**Counting functions** from m items to n items: all nᵐ; one-one n!/(n − m)! when m ≤ n; onto by inclusion-exclusion.

**Worked example.** From 4 items onto 2 items: 2⁴ − 2 = 14.

### Floor and ceiling, worked

**Floor** ⌊x⌋ is the largest whole number not above x. **Ceiling** ⌈x⌉ is the smallest whole number not below x.

| x | ⌊x⌋ | ⌈x⌉ |
|---|---|---|
| 4.2 | 4 | 5 |
| 7 | 7 | 7 |
| −4.2 | −5 | −4 |

**Watch the minus sign:** the floor always goes **down**, so ⌊−4.2⌋ is −5.

**Always true:** ⌈−x⌉ = −⌊x⌋, and ⌊2x⌋ = ⌊x⌋ + ⌊x + ½⌋.

**Not always true:** ⌈x + y⌉ = ⌈x⌉ + ⌈y⌉. Example: x = y = 0.5: the left side is 1 and the right side is 2.

**A handy test:** to show that a rule is false, one example is enough. Try 0.5 first.

### Counting more kinds of relations and functions

For a set with n items:

| Kind | Number | n = 3 |
|---|---|---|
| Antisymmetric | 2ⁿ × 3^(n(n − 1)/2) | 216 |
| Equivalence relations (Bell numbers) | 1, 2, 5, 15, 52 … | 5 |
| Functions to itself | nⁿ | 27 |
| One-to-one functions to itself | n! | 6 |

**Why 3 in the first line?** For two different items a and b there are three choices: only (a, b), only (b, a), or neither.

## Examples

### Set operations

U is the set of everything we are talking about.

**1.** U = {1, 2, …, 10}, A = {3, 4, 6, 9}, B = {4, 5, 6, 9, 10}. Find A − B.

<details><summary>Show the working</summary>

- A − B: in A but not in B.
- **{3}**

</details>

**2.** U = {1, 2, …, 10}, A = {3, 5, 6, 7, 10}, B = {1, 2, 5, 7, 10}. Find A ∩ B.

<details><summary>Show the working</summary>

- A ∩ B: only what is in both.
- **{5, 7, 10}**

</details>

**3.** U = {1, 2, …, 10}, A = {3, 5, 6, 8, 10}, B = {2, 3, 10}, C = {1, 2, 3, 5, 10}. Find (A ∩ B) − C.

<details><summary>Show the working</summary>

- (A ∩ B) − C: first A ∩ B = {3, 10}.
- **∅**

</details>

**4.** U = {1, 2, …, 10}, A = {3, 7, 10}, B = {3, 5, 7}, C = {1, 2, 7}. Find A ∩ (B ∪ C).

<details><summary>Show the working</summary>

- A ∩ (B ∪ C): first B ∪ C = {1, 2, 3, 5, 7}.
- **{3, 7}**

</details>

**5.** U = {1, 2, …, 10}, A = {1, 2, 4, 8}, B = {7, 8, 9}, C = {1, 5, 6, 8, 9}. Find A ∩ (B ∪ C).

<details><summary>Show the working</summary>

- A ∩ (B ∪ C): first B ∪ C = {1, 5, 6, 7, 8, 9}.
- **{1, 8}**

</details>

**6.** U = {1, 2, …, 10}, A = {2, 3, 6, 10}, B = {2, 3, 7}. Find B − A.

<details><summary>Show the working</summary>

- B − A: in B but not in A.
- **{7}**

</details>

**7.** U = {1, 2, …, 10}, A = {6, 7, 8}, B = {2, 3, 6, 7, 8}. Find A′.

<details><summary>Show the working</summary>

- A′: in U but not in A.
- **{1, 2, 3, 4, 5, 9, 10}**

</details>

**8.** U = {1, 2, …, 10}, A = {1, 5, 6, 7, 8}, B = {3, 4, 9}. Find B − A.

<details><summary>Show the working</summary>

- B − A: in B but not in A.
- **{3, 4, 9}**

</details>

**9.** U = {1, 2, …, 10}, A = {3, 4, 9}, B = {2, 4, 6, 8}. Find (A ∪ B)′.

<details><summary>Show the working</summary>

- (A ∪ B)′: outside both.
- **{1, 5, 7, 10}**

</details>

**10.** U = {1, 2, …, 10}, A = {1, 2, 5, 6}, B = {3, 4, 6, 9, 10}. Find B − A.

<details><summary>Show the working</summary>

- B − A: in B but not in A.
- **{3, 4, 9, 10}**

</details>

**11.** U = {1, 2, …, 10}, A = {2, 3, 5, 7, 9}, B = {2, 4, 7, 10}. Find B − A.

<details><summary>Show the working</summary>

- B − A: in B but not in A.
- **{4, 10}**

</details>

**12.** U = {1, 2, …, 10}, A = {8, 9, 10}, B = {3, 8, 10}, C = {2, 4, 8, 9}. Find (A ∩ B) − C.

<details><summary>Show the working</summary>

- (A ∩ B) − C: first A ∩ B = {8, 10}.
- **{10}**

</details>

**13.** U = {1, 2, …, 10}, A = {1, 7, 9, 10}, B = {3, 4, 7, 8, 9}, C = {1, 2, 3, 7, 9}. Find (A ∩ B) − C.

<details><summary>Show the working</summary>

- (A ∩ B) − C: first A ∩ B = {7, 9}.
- **∅**

</details>

**14.** U = {1, 2, …, 10}, A = {1, 3, 5, 6, 7}, B = {1, 3, 4, 7, 10}. Find A − B.

<details><summary>Show the working</summary>

- A − B: in A but not in B.
- **{5, 6}**

</details>

**15.** U = {1, 2, …, 10}, A = {3, 6, 9}, B = {1, 2, 9, 10}, C = {1, 3, 5, 8}. Find A ∩ (B ∪ C).

<details><summary>Show the working</summary>

- A ∩ (B ∪ C): first B ∪ C = {1, 2, 3, 5, 8, 9, 10}.
- **{3, 9}**

</details>

**16.** U = {1, 2, …, 10}, A = {2, 5, 10}, B = {2, 6, 8, 9}. Find A ∩ B.

<details><summary>Show the working</summary>

- A ∩ B: only what is in both.
- **{2}**

</details>

**17.** U = {1, 2, …, 10}, A = {3, 6, 7, 10}, B = {1, 3, 5, 10}. Find A′.

<details><summary>Show the working</summary>

- A′: in U but not in A.
- **{1, 2, 4, 5, 8, 9}**

</details>

**18.** U = {1, 2, …, 10}, A = {1, 4, 9, 10}, B = {1, 2, 3, 6, 8}, C = {3, 4, 5, 6, 7}. Find (A − B) ∪ C.

<details><summary>Show the working</summary>

- (A − B) ∪ C: first A − B = {4, 9, 10}.
- **{3, 4, 5, 6, 7, 9, 10}**

</details>

**19.** U = {1, 2, …, 10}, A = {5, 8, 9, 10}, B = {1, 3, 4, 7, 10}. Find A ⊕ B.

<details><summary>Show the working</summary>

- A ⊕ B: in exactly one of them.
- **{1, 3, 4, 5, 7, 8, 9}**

</details>

**20.** U = {1, 2, …, 10}, A = {1, 2, 5, 10}, B = {3, 4, 5, 10}. Find A′.

<details><summary>Show the working</summary>

- A′: in U but not in A.
- **{3, 4, 6, 7, 8, 9}**

</details>

### Properties of a relation

Equivalence = reflexive + symmetric + transitive. Partial order = reflexive + antisymmetric + transitive.

**1.** On {1, 2, 3, 4}, R = {(1, 4), (3, 1)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: no, (1, 1) is missing
- Symmetric: no, (1, 4) is there but (4, 1) is not
- Antisymmetric: yes
- Transitive: no, (3, 1) and (1, 4) are there but (3, 4) is not
- **Neither an equivalence relation nor a partial order**

</details>

**2.** On {1, 2, 3}, R = {(1, 1), (1, 2), (2, 2), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (1, 2) is there but (2, 1) is not
- Antisymmetric: yes
- Transitive: yes
- **Partial order**

</details>

**3.** On {1, 2, 3, 4}, R = {(1, 1), (1, 2), (2, 1), (2, 2), (3, 3), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: yes
- Antisymmetric: no, both (1, 2) and (2, 1) are there
- Transitive: yes
- **Equivalence relation**

</details>

**4.** On {1, 2, 3}, R = {(1, 1), (2, 1), (2, 2), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (2, 1) is there but (1, 2) is not
- Antisymmetric: yes
- Transitive: yes
- **Partial order**

</details>

**5.** On {1, 2, 3, 4}, R = {(1, 1), (2, 1), (2, 2), (2, 4), (3, 1), (3, 2), (3, 3), (3, 4), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (2, 1) is there but (1, 2) is not
- Antisymmetric: yes
- Transitive: yes
- **Partial order**

</details>

**6.** On {1, 2, 3}, R = {(1, 1), (1, 2), (1, 3), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: yes
- Antisymmetric: no, both (1, 2) and (2, 1) are there
- Transitive: yes
- **Equivalence relation**

</details>

**7.** On {1, 2, 3}, R = {(1, 2), (1, 3), (2, 2), (2, 3), (3, 1)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: no, (1, 1) is missing
- Symmetric: no, (1, 2) is there but (2, 1) is not
- Antisymmetric: no, both (1, 3) and (3, 1) are there
- Transitive: no, (1, 3) and (3, 1) are there but (1, 1) is not
- **Neither an equivalence relation nor a partial order**

</details>

**8.** On {1, 2, 3}, R = {(1, 1), (1, 2), (2, 1), (2, 2), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: yes
- Antisymmetric: no, both (1, 2) and (2, 1) are there
- Transitive: yes
- **Equivalence relation**

</details>

**9.** On {1, 2, 3}, R = {(1, 1), (1, 2), (1, 3), (2, 1), (2, 2), (2, 3), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (1, 3) is there but (3, 1) is not
- Antisymmetric: no, both (1, 2) and (2, 1) are there
- Transitive: yes
- **Neither an equivalence relation nor a partial order**

</details>

**10.** On {1, 2, 3, 4}, R = {(1, 1), (1, 3), (2, 2), (3, 1), (3, 3), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: yes
- Antisymmetric: no, both (1, 3) and (3, 1) are there
- Transitive: yes
- **Equivalence relation**

</details>

**11.** On {1, 2, 3, 4}, R = {(1, 1), (2, 1), (2, 2), (2, 3), (3, 3), (4, 3), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (2, 1) is there but (1, 2) is not
- Antisymmetric: yes
- Transitive: yes
- **Partial order**

</details>

**12.** On {1, 2, 3, 4}, R = {(1, 1), (2, 2), (3, 3), (4, 1), (4, 2), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (4, 1) is there but (1, 4) is not
- Antisymmetric: yes
- Transitive: yes
- **Partial order**

</details>

**13.** On {1, 2, 3}, R = {(1, 1), (2, 2), (2, 3), (3, 1), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (2, 3) is there but (3, 2) is not
- Antisymmetric: yes
- Transitive: no, (2, 3) and (3, 1) are there but (2, 1) is not
- **Neither an equivalence relation nor a partial order**

</details>

**14.** On {1, 2, 3}, R = {(2, 1), (2, 3), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: no, (1, 1) is missing
- Symmetric: no, (2, 1) is there but (1, 2) is not
- Antisymmetric: yes
- Transitive: yes
- **Neither an equivalence relation nor a partial order**

</details>

**15.** On {1, 2, 3, 4}, R = {(1, 1), (1, 3), (1, 4), (2, 2), (3, 1), (3, 3), (4, 1), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: yes
- Antisymmetric: no, both (1, 3) and (3, 1) are there
- Transitive: no, (3, 1) and (1, 4) are there but (3, 4) is not
- **Neither an equivalence relation nor a partial order**

</details>

**16.** On {1, 2, 3}, R = {(1, 2), (1, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: no, (1, 1) is missing
- Symmetric: no, (1, 2) is there but (2, 1) is not
- Antisymmetric: yes
- Transitive: yes
- **Neither an equivalence relation nor a partial order**

</details>

**17.** On {1, 2, 3, 4}, R = {(1, 1), (1, 3), (2, 2), (2, 3), (2, 4), (3, 2), (3, 3), (4, 3), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (1, 3) is there but (3, 1) is not
- Antisymmetric: no, both (2, 3) and (3, 2) are there
- Transitive: no, (1, 3) and (3, 2) are there but (1, 2) is not
- **Neither an equivalence relation nor a partial order**

</details>

**18.** On {1, 2, 3, 4}, R = {(1, 1), (1, 4), (2, 2), (3, 3), (4, 1), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: yes
- Antisymmetric: no, both (1, 4) and (4, 1) are there
- Transitive: yes
- **Equivalence relation**

</details>

**19.** On {1, 2, 3}, R = {(1, 1), (1, 3), (2, 2), (3, 3)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: no, (1, 3) is there but (3, 1) is not
- Antisymmetric: yes
- Transitive: yes
- **Partial order**

</details>

**20.** On {1, 2, 3, 4}, R = {(1, 1), (1, 2), (1, 4), (2, 1), (2, 2), (3, 3), (4, 1), (4, 4)}. Which properties does R have?

<details><summary>Show the working</summary>

- Reflexive: yes
- Symmetric: yes
- Antisymmetric: no, both (1, 2) and (2, 1) are there
- Transitive: no, (2, 1) and (1, 4) are there but (2, 4) is not
- **Neither an equivalence relation nor a partial order**

</details>

### Counting functions, relations and subsets

Ask how many free choices there are, then multiply.

**1.** How many reflexive relations are there on a set of 4 elements?

<details><summary>Show the working</summary>

- The 4 pairs (a, a) must be in. The other 12 are free.
- 2¹² = **4,096**

</details>

**2.** How many onto functions are there from a set of 3 elements to a set of 5?

<details><summary>Show the working</summary>

- 3 is less than 5, so some element is always missed.
- **0**

</details>

**3.** How many subsets does a set of 7 elements have, and how many are proper?

<details><summary>Show the working</summary>

- 2⁷ = **128**
- All except the set itself: **127**

</details>

**4.** How many subsets does a set of 9 elements have, and how many are proper?

<details><summary>Show the working</summary>

- 2⁹ = **512**
- All except the set itself: **511**

</details>

**5.** How many one-to-one functions are there from a set of 5 elements to a set of 5?

<details><summary>Show the working</summary>

- 5 × 4 × 3 × 2 × 1
- **120**

</details>

**6.** How many symmetric relations are there on a set of 2 elements?

<details><summary>Show the working</summary>

- Free choices: 2 pairs (a, a) and 1 twin pair such as (a, b) with (b, a).
- 2³ = **8**

</details>

**7.** How many one-to-one functions are there from a set of 2 elements to a set of 5?

<details><summary>Show the working</summary>

- 5 × 4
- **20**

</details>

**8.** How many subsets does a set of 5 elements have, and how many are proper?

<details><summary>Show the working</summary>

- 2⁵ = **32**
- All except the set itself: **31**

</details>

**9.** How many symmetric relations are there on a set of 3 elements?

<details><summary>Show the working</summary>

- Free choices: 3 pairs (a, a) and 3 twin pairs such as (a, b) with (b, a).
- 2⁶ = **64**

</details>

**10.** How many functions are there from a set of 3 elements to a set of 5?

<details><summary>Show the working</summary>

- Each of the 3 elements has 5 choices.
- 5³ = **125**

</details>

**11.** How many one-to-one functions are there from a set of 2 elements to a set of 2?

<details><summary>Show the working</summary>

- 2 × 1
- **2**

</details>

**12.** How many onto functions are there from a set of 2 elements to a set of 3?

<details><summary>Show the working</summary>

- 2 is less than 3, so some element is always missed.
- **0**

</details>

**13.** How many subsets does a set of 6 elements have, and how many are proper?

<details><summary>Show the working</summary>

- 2⁶ = **64**
- All except the set itself: **63**

</details>

**14.** How many functions are there from a set of 2 elements to a set of 2?

<details><summary>Show the working</summary>

- Each of the 2 elements has 2 choices.
- 2² = **4**

</details>

**15.** How many onto functions are there from a set of 5 elements to a set of 4?

<details><summary>Show the working</summary>

- Take away the functions that miss some element: Σ (−1)ⁱ C(n, i)(n − i)ᵐ
- 1×1024 − 4×243 + 6×32 − 4×1
- **240**

</details>

**16.** How many one-to-one functions are there from a set of 5 elements to a set of 3?

<details><summary>Show the working</summary>

- 5 is more than 3, so two elements must share a value.
- **0**

</details>

**17.** How many functions are there from a set of 2 elements to a set of 4?

<details><summary>Show the working</summary>

- Each of the 2 elements has 4 choices.
- 4² = **16**

</details>

**18.** How many relations are there from a set of 2 elements to a set of 4?

<details><summary>Show the working</summary>

- There are 2 × 4 = 8 pairs. Each is in or out.
- 2⁸ = **256**

</details>

**19.** How many functions are there from a set of 4 elements to a set of 5?

<details><summary>Show the working</summary>

- Each of the 4 elements has 5 choices.
- 5⁴ = **625**

</details>

**20.** How many subsets does a set of 10 elements have, and how many are proper?

<details><summary>Show the working</summary>

- 2¹⁰ = **1024**
- All except the set itself: **1023**

</details>

## Remember

### Sets

**Start here.** A set is a collection of *different* objects with no order. {1, 2, 2} = {2, 1}.

| Operation | Contains | A = {1, 2, 3}, B = {3, 4} |
|---|---|---|
| A ∪ B | In A or B | {1, 2, 3, 4} |
| A ∩ B | In both | {3} |
| A − B | In A, not in B | {1, 2} |
| A ⊕ B | In exactly one | {1, 2, 4} |
| A × B | Ordered pairs | 3 × 2 = 6 pairs |
| Power set P(A) | All subsets | 2³ = 8 subsets |

**∈ and ⊆ are different.** For A = {1, {2}}: {2} ∈ A is true and {2} ⊆ A is false, because 2 itself is not in A. ∅ ⊆ every set.

**Infinite sets.** A set is *countable* if its elements can be listed. Integers and rationals are countable. Real numbers and P(ℕ) are uncountable, by Cantor's diagonal argument.

### Representing a relation

**Start here.** A relation from A to B is any set of ordered pairs. It is like a two-column table that joins keys.

Let A = {1, 2, 3} and R = {(1, 1), (1, 2), (2, 3)}.

| As a matrix | 1 | 2 | 3 |
|---|---|---|---|
| **1** | 1 | 1 | 0 |
| **2** | 0 | 0 | 1 |
| **3** | 0 | 0 | 0 |

```mermaid
flowchart LR
  1((1)) --> 1
  1 --> 2((2))
  2 --> 3((3))
```

### Properties

| Property | Rule | In the matrix | In the graph | Number on n elements |
|---|---|---|---|---|
| Reflexive | (a, a) for **all** a | Diagonal all 1 | Loop at each node | 2^(n² − n) |
| Irreflexive | (a, a) for **no** a | Diagonal all 0 | No loops | 2^(n² − n) |
| Symmetric | (a, b) gives (b, a) | M = Mᵀ | Arrows go both ways | 2^(n(n + 1)/2) |
| Antisymmetric | (a, b) and (b, a) give a = b | No matching 1s off the diagonal | No two-way arrows | 2ⁿ · 3^(n(n − 1)/2) |
| Asymmetric | (a, b) forbids (b, a) | As above, and a 0 diagonal | No loops or two-way arrows | 3^(n(n − 1)/2) |
| Transitive | (a, b), (b, c) give (a, c) | M² adds no new 1 | Every two-step path has a shortcut | No simple formula |

**Why 2^(n² − n)?** There are n² cells. The n diagonal cells are fixed at 1. Each of the others can be 0 or 1.

**Traps**

- *Antisymmetric* is not "not symmetric". Equality is **both** symmetric and antisymmetric. {(1, 2), (2, 1), (1, 3)} is neither.
- The empty relation on a non-empty set is symmetric, antisymmetric and transitive, but **not** reflexive.

### Closures

A closure adds the *fewest* pairs needed to gain a property.

- Reflexive: R ∪ {(a, a)}. Symmetric: R ∪ R⁻¹.
- Transitive: join a to b whenever a path exists. **Warshall's algorithm** does this in O(n³).

**Worked example.** R = {(1, 2), (2, 3), (3, 1)} on {1, 2, 3}. Every node reaches every node, itself included. The transitive closure has all **9** pairs.

**Expert note.** The closure of symmetric and transitive properties must be done in that order: symmetric first, then transitive. The symmetric closure of a transitive relation may stop being transitive.

### Equivalence relations

**Start here.** An equivalence relation means "same in some way". It is **reflexive, symmetric and transitive**. It cuts the set into separate groups called *classes*.

**Example.** On integers, a ~ b if a − b is divisible by 3.

```mermaid
flowchart LR
  Z[Integers] --> A["[0] = …, −3, 0, 3, 6, …"]
  Z --> B["[1] = …, −2, 1, 4, 7, …"]
  Z --> C["[2] = …, −1, 2, 5, 8, …"]
```

- Two classes are either equal or have nothing in common. So every equivalence relation gives a **partition**, and every partition gives one equivalence relation.
- The number of equivalence relations on n elements is the **Bell number**: 1, 2, 5, 15, 52 for n = 1 to 5.
- Classes of sizes 2, 3 and 1 give 2² + 3² + 1² = **14** pairs in the relation.

**In Java,** `equals()` must be an equivalence relation, and `hashCode()` must agree within each class.

### Partial orders

**Start here.** A partial order means "comes before or equals", but some pairs may not be comparable. It is **reflexive, antisymmetric and transitive**. Task dependencies in a build are a daily example.

**Hasse diagram:** leave out loops and shortcuts, and draw smaller elements lower. This one shows the divisors of 12 ordered by "divides":

```mermaid
flowchart BT
  1((1)) --- 2((2))
  1 --- 3((3))
  2 --- 4((4))
  2 --- 6((6))
  3 --- 6
  4 --- 12((12))
  6 --- 12
```

| Term | Meaning | In this diagram |
|---|---|---|
| Minimal / maximal | Nothing below / above it | 1 / 12 |
| Least / greatest | Below / above **everything** | 1 / 12 |
| Chain | All comparable | 1, 2, 4, 12 |
| Antichain | No two comparable | 4, 6 |
| Join (LUB) | Smallest above both | 4 ∨ 6 = 12 (the LCM) |
| Meet (GLB) | Largest below both | 4 ∧ 6 = 2 (the GCD) |

- A set can have many maximal elements but at most one greatest element.
- A **total order** compares every pair, as ≤ on numbers. A **well order** also needs a least element in every non-empty subset.
- **Topological sorting** turns a partial order into a compatible total order.

### Lattices

A **lattice** is a partial order in which *every pair* has a join and a meet.

| Lattice | Extra rule |
|---|---|
| Bounded | Has 0 and 1 |
| Complemented | Every a has some b with a ∨ b = 1 and a ∧ b = 0 |
| Distributive | ∧ distributes over ∨; each complement is then unique |
| Boolean algebra | Distributive **and** complemented |

**Expert note.** A lattice is distributive if and only if it has no sublattice shaped like M₃ (diamond) or N₅ (pentagon). The divisors of 12 are distributive but not complemented: 2 has no complement.

**Dilworth's theorem:** the largest antichain has the same size as the fewest chains that cover the finite order.

### Functions as special relations

Each input has exactly one output. For |A| = m and |B| = n:

| Kind | Rule | Count |
|---|---|---|
| Any function | – | nᵐ |
| One-to-one | Different inputs, different outputs | n!/(n − m)! for m ≤ n |
| Onto | Every output is used | Σ (−1)ⁱ C(n, i)(n − i)ᵐ |
| Bijection | Both | n! if m = n |

**Worked example.** Onto functions from 4 elements to 3: 3⁴ − 3·2⁴ + 3·1 = 81 − 48 + 3 = **36**.

## Recall

**How many relations on 3 elements are symmetric?**

**64**. 2^(3·4/2) = 2⁶.

---

**Is "x is a brother of y" symmetric among all people?**

**No**. If y is a woman, y is not a brother of x.

---

**How many pairs are in the equivalence relation with classes {1, 2}, {3, 4, 5}?**

**13**. 4 + 9.

---

**In the divisors of 30 under "divides", what is the complement of 6?**

**5**. LCM is 30 and GCD is 1.
