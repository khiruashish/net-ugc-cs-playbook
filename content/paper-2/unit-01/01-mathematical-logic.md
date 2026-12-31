# Mathematical logic

Rules for deciding if a statement is true: propositions, quantifiers (“for all”, “there exists”), normal forms, inference

## Start

### The idea in one minute

A lift door says: "If the door is closed and a button is pressed, move." A machine cannot guess, so every sentence must be clearly true or false. Mathematical logic is the grammar of such sentences.

### Words you need first

| Word | Meaning |
|---|---|
| **Proposition** | a sentence that is true or false |
| **T, F** | true, false |
| **¬** | not |
| **∧** | and |
| **∨** | or |
| **→** | if ... then |
| **↔** | exactly when |
| **Predicate** | a sentence with a blank, such as "x is even" |

### The whole picture

```mermaid
flowchart LR
N0["Everyday sentence"]
N1["Letters and symbols"]
N2["Truth table or rules"]
N3["Sure conclusion"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Propositional logic

We give each simple sentence a letter and join letters with symbols. "It rains" is p, "the road is wet" is q, and p → q is "if it rains, the road is wet".

**Main points**

- Only two values
- Whole sentences are the smallest parts
- **A truth table lists every case:** n letters need 2ⁿ rows

**Advantages**

- Easy to check by machine
- Always decidable

**Disadvantages and limits**

- Cannot look inside a sentence
- Cannot say "all" or "some"
- Tables grow very fast

**Where it is used**

- Digital circuits
- Conditions in programs
- Rules in expert systems

> **Common mistake:** p → q is false only when p is true and q is false. If it does not rain, the promise is not broken.

### Propositional equivalences: the basics

Two formulas are equivalent if their truth tables match in every row, like 2 + 3 and 5.

**Main points**

- **De Morgan:** ¬(p ∧ q) ≡ ¬p ∨ ¬q
- **Implication:** p → q ≡ ¬p ∨ q
- **Contrapositive:** p → q ≡ ¬q → ¬p
- **Tautology:** always true
- **Contradiction:** always false

**Example:** "Not (tall and rich)" means "not tall or not rich". It does not mean "neither".

**Where it is used**

- Making conditions and circuits simpler

### Normal forms: the basics

A normal form is one fixed shape for every formula. CNF is an AND of ORs. DNF is an OR of ANDs.

**Picture it:** Packing every suitcase in the same way, so that anyone can search it.

**Advantages**

- Easy to compare and to give to a program

**Disadvantages and limits**

- May become very long

**Where it is used**

- SAT solvers, circuit design, resolution

### Predicates and quantifiers: the basics

A predicate has a blank: P(x) is "x is even". Fill the blank and it becomes true or false. ∀ means "for all" and ∃ means "there exists".

**Example:** ∀x (Student(x) → Hardworking(x)): use → with "all". ∃x (Student(x) ∧ Tall(x)): use ∧ with "some".

**Advantages**

- Can speak about whole groups

**Disadvantages and limits**

- No general method can decide every such sentence

**Where it is used**

- Database queries, program specification, AI

### Nested quantifiers: the basics

One quantifier inside another. The order matters.

**Example:** ∀x ∃y Loves(x, y): everybody loves someone. ∃y ∀x Loves(x, y): there is one person whom everybody loves.

**Disadvantages and limits**

- Changing the order may change the meaning

**Where it is used**

- Exact definitions in mathematics and database rules

> **Common mistake:** To negate, change each ∀ to ∃ and each ∃ to ∀, and negate the inside.

### Rules of inference: the basics

Small safe steps from known statements to new ones.

**Main points**

- **Modus ponens:** p, p → q, so q
- **Modus tollens:** ¬q, p → q, so ¬p
- **Hypothetical syllogism:** p → q, q → r, so p → r
- **Disjunctive syllogism:** p ∨ q, ¬p, so q
- **Resolution:** p ∨ q, ¬p ∨ r, so q ∨ r

**Advantages**

- Shorter than a truth table
- A machine can follow it

**Disadvantages and limits**

- You must find the right order of steps

**Where it is used**

- Proofs, Prolog, verification of programs

## Lesson

### First walk-through

A **proposition** is a sentence that is either true or false. "Delhi is in India" is one. "Close the door" is not. Logic joins propositions with small words and tells us when the whole is true.

```mermaid
flowchart LR
  R["Connectives"] --> N0["NOT ¬: flips"]
  R --> N1["AND ∧: both true"]
  R --> N2["OR ∨: at least one"]
  R --> N3["IMPLIES →: false only for T → F"]
  R --> N4["IFF ↔: both same"]
```

- **NOT p (¬p):** the opposite of p.
- **p AND q (p ∧ q):** true only when both are true.
- **p OR q (p ∨ q):** true when at least one is true.
- **p → q (if p then q):** false in only one case: p is true but q is false. Think of a promise: "If it rains, I will bring an umbrella" is broken only if it rains and you bring none.
- **p ↔ q:** true when both match.

A **tautology** is always true (p ∨ ¬p). A **contradiction** is always false (p ∧ ¬p). A **predicate** has a blank to fill, like "x is even". **∀x** means "for every x" and **∃x** means "there is at least one x".

**Normal forms** are standard shapes. **CNF** is ORs joined by AND. **DNF** is ANDs joined by OR.

**Rules of inference:** Modus ponens: from p and p → q, get q. Modus tollens: from ¬q and p → q, get ¬p.

**Worked example.** Rewrite "not everyone passed". ¬∀x Pass(x) becomes ∃x ¬Pass(x): at least one person did not pass. When NOT moves inside, ∀ becomes ∃, and ∃ becomes ∀.

**Exam tip.** p → q equals ¬p ∨ q. It also equals its contrapositive ¬q → ¬p, but not its converse q → p.

**Quick check.** If p is false, is p → q true or false?

<details>
<summary>Show the answer</summary>

True. The promise was never tested, so it was never broken.

</details>

### Truth tables step by step

A truth table tries every possible case. With 2 statements there are 4 rows; with 3 there are 8. Fill the simple columns first, then the bigger parts.

| p | q | ¬p | p ∧ q | p ∨ q | p → q | p ↔ q |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

Two statements are **equivalent** if their columns match in every row.

### Spotting tautologies quickly

To test an "if … then" formula, try to make the left side true and the right side false. If that is impossible, it is a **tautology**.

**Worked example.** [p ∧ (p → q)] → q. Left side true needs p = T and q = T. Then the right side is true. So it is a tautology (modus ponens).

**Worked example.** ¬(p → q) → q. The left side is true when p = T, q = F. The right side q is then false. **Not** a tautology.

**Useful pairs:**

- p → (q ∨ r) ≡ (p → q) ∨ (p → r)
- p → (q ∧ r) ≡ (p → q) ∧ (p → r)
- (p → r) ∧ (q → r) ≡ (p ∨ q) → r
- p → (q → p) is always true.

**PCNF** (principal conjunctive normal form) uses one full OR group for each F row.

### Propositional equivalences

These are "same meaning" rules. They let you simplify without a table.

| Law | Rule |
|---|---|
| Implication | p → q ≡ ¬p ∨ q |
| Contrapositive | p → q ≡ ¬q → ¬p |
| De Morgan | ¬(p ∧ q) ≡ ¬p ∨ ¬q |
| De Morgan | ¬(p ∨ q) ≡ ¬p ∧ ¬q |
| Distributive | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) |
| Absorption | p ∨ (p ∧ q) ≡ p |
| Double negation | ¬¬p ≡ p |

**Worked example.** Negate "If it rains, I stay home". ¬(p → q) ≡ ¬(¬p ∨ q) ≡ p ∧ ¬q. In words: "It rains and I do not stay home."

### Every law of logic, with names

| Law | ∧ form | ∨ form |
|---|---|---|
| Commutative | p ∧ q ≡ q ∧ p | p ∨ q ≡ q ∨ p |
| Associative | (p ∧ q) ∧ r ≡ p ∧ (q ∧ r) | (p ∨ q) ∨ r ≡ p ∨ (q ∨ r) |
| Distributive | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) |
| Identity | p ∧ T ≡ p | p ∨ F ≡ p |
| Domination | p ∧ F ≡ F | p ∨ T ≡ T |
| Idempotent | p ∧ p ≡ p | p ∨ p ≡ p |
| Negation | p ∧ ¬p ≡ F | p ∨ ¬p ≡ T |
| Absorption | p ∧ (p ∨ q) ≡ p | p ∨ (p ∧ q) ≡ p |
| De Morgan | ¬(p ∧ q) ≡ ¬p ∨ ¬q | ¬(p ∨ q) ≡ ¬p ∧ ¬q |

**For arrows:**

- **Exportation:** (p ∧ q) → r ≡ p → (q → r)
- **Biconditional:** p ↔ q ≡ (p → q) ∧ (q → p) ≡ (p ∧ q) ∨ (¬p ∧ ¬q)
- **Its negation:** ¬(p ↔ q) ≡ p ↔ ¬q ≡ p ⊕ q
- → is **not** commutative and **not** associative.

**Worked example.** Simplify (r ∨ q) ∧ (p ∨ ¬q). Distribute: (r ∧ p) ∨ (r ∧ ¬q) ∨ (q ∧ p) ∨ (q ∧ ¬q). The last is F and the first is extra (consensus). Result: **(p ∧ q) ∨ (r ∧ ¬q)**.

### Normal forms: CNF, DNF, PCNF and PDNF

Exams often ask you to change a formula into a standard shape.

1. Replace → and ↔ using ¬, ∧ and ∨.
2. Push ¬ inside with De Morgan.
3. Use the distributive law to get the shape you need.

- **DNF:** ORs of AND groups. **PDNF** (principal DNF) uses full groups with every letter: one group for each T row.
- **CNF:** ANDs of OR groups. **PCNF** has one full group for each F row.

**Worked example.** p → q is T in rows TT, FT, FF. PDNF = (p ∧ q) ∨ (¬p ∧ q) ∨ (¬p ∧ ¬q). It is F only in row TF, so PCNF = (¬p ∨ q).

**Remember:** number of PDNF groups + number of PCNF groups = 2ⁿ. Here 3 + 1 = 4.

### Predicates and nested quantifiers

A predicate becomes a proposition when you fill the blank or add a quantifier. A **nested** quantifier has one inside another, and the order matters.

```mermaid
flowchart TD
  A["∀x P(x)"] -->|"negate"| B["∃x ¬P(x)"]
  C["∃x P(x)"] -->|"negate"| D["∀x ¬P(x)"]
```

Let L(x, y) mean "x likes y".

- ∀x ∃y L(x, y): everyone likes somebody. The somebody may be different for each person.
- ∃y ∀x L(x, y): there is one person whom everyone likes. This is much stronger.

The second always implies the first, but not the other way round.

**English to logic:** "All students are honest" is ∀x (S(x) → H(x)). "Some student is honest" is ∃x (S(x) ∧ H(x)). Use → with ∀, and ∧ with ∃.

**Worked example.** Negate ∀x ∃y (x &lt; y). Flip each quantifier, then the statement: ∃x ∀y (x ≥ y).

### Rules of inference

These are safe steps from known facts to a new one.

```mermaid
flowchart TD
  A["p → q is true"] --> C{"What else do we know?"}
  C -->|"p"| M["q: modus ponens"]
  C -->|"not q"| T["not p: modus tollens"]
  C -->|"q → r"| H["p → r: chain rule"]
```

| Rule | From | Get |
|---|---|---|
| Modus ponens | p, p → q | q |
| Modus tollens | ¬q, p → q | ¬p |
| Hypothetical syllogism | p → q, q → r | p → r |
| Disjunctive syllogism | p ∨ q, ¬p | q |
| Addition | p | p ∨ q |
| Simplification | p ∧ q | p |
| Resolution | p ∨ q, ¬p ∨ r | q ∨ r |

**Two false friends.** From p → q and q, you cannot get p (**affirming the conclusion**). From p → q and ¬p, you cannot get ¬q (**denying the hypothesis**). The road can be wet without rain.

**Worked example.** "If I study, I pass. If I pass, I celebrate. I did not celebrate." From the first two: study → celebrate. With "not celebrate", modus tollens gives: I did not study.

### Constructive dilemma and quantifier rules

**Constructive dilemma:** from (p → q) ∧ (r → s) and p ∨ r, get q ∨ s. **Destructive dilemma:** from the same rules and ¬q ∨ ¬s, get ¬p ∨ ¬r.

| Rule | From | Get |
|---|---|---|
| Universal instantiation | ∀x P(x) | P(c) for any c |
| Universal generalisation | P(c) for an arbitrary c | ∀x P(x) |
| Existential instantiation | ∃x P(x) | P(k), where k is a **new** name |
| Existential generalisation | P(c) for some c | ∃x P(x) |

The new name matters: "someone is as tall as Everest" does not let you say it is Ravi. **Uniqueness:** ∃!x P(x) means exactly one.

**Negation:** ¬∃x P(x) ≡ ∀x ¬P(x), and ¬∀x P(x) ≡ ∃x ¬P(x).

### True or false over the integers

Read ∀x ∃y as a game: someone gives you x and you must find y.

**Worked example.** ∀x ∃y (x + y = 0). For any x choose y = −x: **true**.

**Worked example.** ∃y ∀x (x + y = 0). One y for every x: **false**.

**Worked example.** ∃x ∃y (x² + y² = 10). x = 1, y = 3: **true**.

**Worked example.** ∃x ∃y (x + y = 5 ∧ x − y = 2). Adding gives 2x = 7, not a whole number: **false**.

### Counting models, and the opposite of "some"

A **model** is one choice of true or false for every letter that makes the formula true. With n letters there are 2ⁿ choices.

**Worked example.** ¬A ∨ ¬B ∨ ¬C is false only when all three are true. So it has 8 − 1 = **7** models.

**Opposites of everyday sentences:**

| Sentence | Its opposite |
|---|---|
| All birds fly | Some bird does not fly |
| Some birds fly | No bird flies |
| No bird flies | Some bird flies |

**Who tells the truth?** Try each person as the guilty one and count the true statements. Example: Ravi says "Sita did it". Sita says "I did not". Exactly one of them speaks the truth, whoever did it, so this alone cannot find the guilty one. You need one more statement.

### Axiom, conjecture, theorem and similar words

| Word | Meaning |
|---|---|
| Axiom | Accepted as true without proof |
| Theorem | Proved from axioms and earlier results |
| Lemma | A small helper theorem |
| Corollary | Follows at once from a theorem |
| Conjecture | Believed but not yet proved |
| Contradiction (absurd) | Can never be true |
| Contingency | True in some rows, false in others |
| Ambiguous | Has more than one meaning |
| Satisfiable | True in at least one row |
| Valid | True in every row |

## Examples

### Tautology, contradiction or contingency

Only one case makes p → q false: p true and q false.

**1.** Is p ∨ ¬p a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for p = T, F
- Values: T, T
- **Tautology (always true)**

</details>

**2.** Is p ∧ ¬p a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for p = T, F
- Values: F, F
- **Contradiction (always false)**

</details>

**3.** Is p → q a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, F, T, T
- For example, it is false when p = T, q = F
- **Contingency (sometimes true, sometimes false)**

</details>

**4.** Is (p → q) ∧ p a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, F, F, F
- For example, it is false when p = T, q = F
- **Contingency (sometimes true, sometimes false)**

</details>

**5.** Is (p ∧ (p → q)) → q a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**6.** Is p → (q → p) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**7.** Is (p → q) ↔ (¬q → ¬p) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**8.** Is (p → q) ↔ (q → p) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, F, F, T
- For example, it is false when p = T, q = F
- **Contingency (sometimes true, sometimes false)**

</details>

**9.** Is (p ∧ q) → p a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**10.** Is p → (p ∧ q) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, F, T, T
- For example, it is false when p = T, q = F
- **Contingency (sometimes true, sometimes false)**

</details>

**11.** Is p → (p ∨ q) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**12.** Is (p ∨ q) ∧ (¬p ∧ ¬q) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: F, F, F, F
- **Contradiction (always false)**

</details>

**13.** Is ((p ∨ q) ∧ ¬p) → q a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**14.** Is ((p → q) ∧ q) → p a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, F, T
- For example, it is false when p = F, q = T
- **Contingency (sometimes true, sometimes false)**

</details>

**15.** Is ¬(p ∧ q) ↔ (¬p ∨ ¬q) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**16.** Is (p ∧ q) ∧ (p → ¬q) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: F, F, F, F
- **Contradiction (always false)**

</details>

**17.** Is (p → q) ∨ (q → p) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: T, T, T, T
- **Tautology (always true)**

</details>

**18.** Is ((p → q) ∧ (q → r)) → (p → r) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pqr = TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF
- Values: T, T, T, T, T, T, T, T
- **Tautology (always true)**

</details>

**19.** Is (p ∨ q) → r a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pqr = TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF
- Values: T, F, T, F, T, F, T, T
- For example, it is false when p = T, q = T, r = F
- **Contingency (sometimes true, sometimes false)**

</details>

**20.** Is (p ↔ q) ∧ (p ↔ ¬q) a tautology, a contradiction or a contingency?

<details><summary>Show the working</summary>

- Rows for pq = TT, TF, FT, FF
- Values: F, F, F, F
- **Contradiction (always false)**

</details>

### Converse, inverse and contrapositive

Only the contrapositive means the same as the first sentence.

**1.** Write the converse of: "If it rains, then the match stops."

<details><summary>Show the working</summary>

- Converse: swap the two parts.
- **If the match stops, then it rains.**
- It does not always have the same truth value as the first sentence.

</details>

**2.** Write the converse of: "If a number is divisible by 4, then it is even."

<details><summary>Show the working</summary>

- Converse: swap the two parts.
- **If it is even, then a number is divisible by 4.**
- It does not always have the same truth value as the first sentence.

</details>

**3.** Write the converse of: "If Ravi studies, then he passes."

<details><summary>Show the working</summary>

- Converse: swap the two parts.
- **If he passes, then Ravi studies.**
- It does not always have the same truth value as the first sentence.

</details>

**4.** Write the converse of: "If the switch is on, then the lamp glows."

<details><summary>Show the working</summary>

- Converse: swap the two parts.
- **If the lamp glows, then the switch is on.**
- It does not always have the same truth value as the first sentence.

</details>

**5.** Write the converse of: "If a shape is a square, then it has four sides."

<details><summary>Show the working</summary>

- Converse: swap the two parts.
- **If it has four sides, then a shape is a square.**
- It does not always have the same truth value as the first sentence.

</details>

**6.** Write the converse of: "If the file is open, then it cannot be deleted."

<details><summary>Show the working</summary>

- Converse: swap the two parts.
- **If it cannot be deleted, then the file is open.**
- It does not always have the same truth value as the first sentence.

</details>

**7.** Write the converse of: "If x = 2, then x² = 4."

<details><summary>Show the working</summary>

- Converse: swap the two parts.
- **If x² = 4, then x = 2.**
- It does not always have the same truth value as the first sentence.

</details>

**8.** Write the contrapositive of: "If it rains, then the match stops."

<details><summary>Show the working</summary>

- Contrapositive: swap the two parts and deny both.
- **If the match does not stop, then it does not rain.**
- It always has the same truth value as the first sentence.

</details>

**9.** Write the contrapositive of: "If a number is divisible by 4, then it is even."

<details><summary>Show the working</summary>

- Contrapositive: swap the two parts and deny both.
- **If it is not even, then it is not divisible by 4.**
- It always has the same truth value as the first sentence.

</details>

**10.** Write the contrapositive of: "If Ravi studies, then he passes."

<details><summary>Show the working</summary>

- Contrapositive: swap the two parts and deny both.
- **If he does not pass, then he does not study.**
- It always has the same truth value as the first sentence.

</details>

**11.** Write the contrapositive of: "If the switch is on, then the lamp glows."

<details><summary>Show the working</summary>

- Contrapositive: swap the two parts and deny both.
- **If the lamp does not glow, then the switch is not on.**
- It always has the same truth value as the first sentence.

</details>

**12.** Write the contrapositive of: "If a shape is a square, then it has four sides."

<details><summary>Show the working</summary>

- Contrapositive: swap the two parts and deny both.
- **If it does not have four sides, then it is not a square.**
- It always has the same truth value as the first sentence.

</details>

**13.** Write the contrapositive of: "If the file is open, then it cannot be deleted."

<details><summary>Show the working</summary>

- Contrapositive: swap the two parts and deny both.
- **If it can be deleted, then the file is not open.**
- It always has the same truth value as the first sentence.

</details>

**14.** Write the contrapositive of: "If x = 2, then x² = 4."

<details><summary>Show the working</summary>

- Contrapositive: swap the two parts and deny both.
- **If x² is not 4, then x is not 2.**
- It always has the same truth value as the first sentence.

</details>

**15.** Write the inverse of: "If it rains, then the match stops."

<details><summary>Show the working</summary>

- Inverse: deny both parts but do not swap.
- **If it does not rain, then the match does not stop.**
- It has the same truth value as the converse, not as the first sentence.

</details>

**16.** Write the inverse of: "If a number is divisible by 4, then it is even."

<details><summary>Show the working</summary>

- Inverse: deny both parts but do not swap.
- **If it is not divisible by 4, then it is not even.**
- It has the same truth value as the converse, not as the first sentence.

</details>

**17.** Write the inverse of: "If Ravi studies, then he passes."

<details><summary>Show the working</summary>

- Inverse: deny both parts but do not swap.
- **If he does not study, then he does not pass.**
- It has the same truth value as the converse, not as the first sentence.

</details>

**18.** Write the inverse of: "If the switch is on, then the lamp glows."

<details><summary>Show the working</summary>

- Inverse: deny both parts but do not swap.
- **If the switch is not on, then the lamp does not glow.**
- It has the same truth value as the converse, not as the first sentence.

</details>

**19.** Write the inverse of: "If a shape is a square, then it has four sides."

<details><summary>Show the working</summary>

- Inverse: deny both parts but do not swap.
- **If it is not a square, then it does not have four sides.**
- It has the same truth value as the converse, not as the first sentence.

</details>

**20.** Write the inverse of: "If the file is open, then it cannot be deleted."

<details><summary>Show the working</summary>

- Inverse: deny both parts but do not swap.
- **If the file is not open, then it can be deleted.**
- It has the same truth value as the converse, not as the first sentence.

</details>

### Are the two statements equivalent?

Compare the truth values row by row, starting from all true.

**1.** Are p → q and ¬p ∨ q equivalent?

<details><summary>Show the working</summary>

- First: T F T T
- Second: T F T T
- **Yes**, every row matches

</details>

**2.** Are ¬(p → q) and p ∧ ¬q equivalent?

<details><summary>Show the working</summary>

- First: F T F F
- Second: F T F F
- **Yes**, every row matches

</details>

**3.** Are p → q and q → p equivalent?

<details><summary>Show the working</summary>

- First: T F T T
- Second: T T F T
- **No**. They differ when p = T, q = F

</details>

**4.** Are p → q and ¬q → ¬p equivalent?

<details><summary>Show the working</summary>

- First: T F T T
- Second: T F T T
- **Yes**, every row matches

</details>

**5.** Are ¬(p ∨ q) and ¬p ∨ ¬q equivalent?

<details><summary>Show the working</summary>

- First: F F F T
- Second: F T T T
- **No**. They differ when p = T, q = F

</details>

**6.** Are ¬(p ∧ q) and ¬p ∨ ¬q equivalent?

<details><summary>Show the working</summary>

- First: F T T T
- Second: F T T T
- **Yes**, every row matches

</details>

**7.** Are p ↔ q and (p → q) ∧ (q → p) equivalent?

<details><summary>Show the working</summary>

- First: T F F T
- Second: T F F T
- **Yes**, every row matches

</details>

**8.** Are p ⊕ q and ¬(p ↔ q) equivalent?

<details><summary>Show the working</summary>

- First: F T T F
- Second: F T T F
- **Yes**, every row matches

</details>

**9.** Are p ∧ (q ∨ r) and (p ∧ q) ∨ (p ∧ r) equivalent?

<details><summary>Show the working</summary>

- First: T T T F F F F F
- Second: T T T F F F F F
- **Yes**, every row matches

</details>

**10.** Are p → (q → r) and (p ∧ q) → r equivalent?

<details><summary>Show the working</summary>

- First: T F T T T T T T
- Second: T F T T T T T T
- **Yes**, every row matches

</details>

**11.** Are (p → q) → r and p → (q → r) equivalent?

<details><summary>Show the working</summary>

- First: T F T T T F T F
- Second: T F T T T T T T
- **No**. They differ when p = F, q = T, r = F

</details>

**12.** Are p ∨ (p ∧ q) and p equivalent?

<details><summary>Show the working</summary>

- First: T T F F
- Second: T T F F
- **Yes**, every row matches

</details>

**13.** Are p ∧ (p ∨ q) and q equivalent?

<details><summary>Show the working</summary>

- First: T T F F
- Second: T F T F
- **No**. They differ when p = T, q = F

</details>

**14.** Are ¬p → q and p ∨ q equivalent?

<details><summary>Show the working</summary>

- First: T T T F
- Second: T T T F
- **Yes**, every row matches

</details>

**15.** Are (p → r) ∧ (q → r) and (p ∨ q) → r equivalent?

<details><summary>Show the working</summary>

- First: T F T F T F T T
- Second: T F T F T F T T
- **Yes**, every row matches

</details>

**16.** Are (p → r) ∧ (q → r) and (p ∧ q) → r equivalent?

<details><summary>Show the working</summary>

- First: T F T F T F T T
- Second: T F T T T T T T
- **No**. They differ when p = T, q = F, r = F

</details>

**17.** Are p → (q ∧ r) and (p → q) ∧ (p → r) equivalent?

<details><summary>Show the working</summary>

- First: T F F F T T T T
- Second: T F F F T T T T
- **Yes**, every row matches

</details>

**18.** Are ¬p ↔ q and p ↔ ¬q equivalent?

<details><summary>Show the working</summary>

- First: F T T F
- Second: F T T F
- **Yes**, every row matches

</details>

**19.** Are p ∨ (q ∧ r) and (p ∨ q) ∧ r equivalent?

<details><summary>Show the working</summary>

- First: T T T T T F F F
- Second: T F T F T F F F
- **No**. They differ when p = T, q = T, r = F

</details>

**20.** Are ¬(¬p ∧ q) and p ∨ ¬q equivalent?

<details><summary>Show the working</summary>

- First: T T F T
- Second: T T F T
- **Yes**, every row matches

</details>

### From English to symbols

Rule: ∀ goes with →, and ∃ goes with ∧.

**1.** Write in symbols: "Every student passed."

<details><summary>Show the working</summary>

- S(x): x is a student. P(x): x passed. "Every" goes with →.
- **∀x (S(x) → P(x))**

</details>

**2.** Write in symbols: "Some student passed."

<details><summary>Show the working</summary>

- "Some" goes with ∧.
- **∃x (S(x) ∧ P(x))**

</details>

**3.** Write in symbols: "No student passed."

<details><summary>Show the working</summary>

- The same as ¬∃x (S(x) ∧ P(x)).
- **∀x (S(x) → ¬P(x))**

</details>

**4.** Write in symbols: "Not every student passed."

<details><summary>Show the working</summary>

- At least one student did not pass.
- **∃x (S(x) ∧ ¬P(x))**

</details>

**5.** Write in symbols: "Only students passed."

<details><summary>Show the working</summary>

- Whoever passed is a student. The arrow turns round.
- **∀x (P(x) → S(x))**

</details>

**6.** Write in symbols: "Everyone likes someone."

<details><summary>Show the working</summary>

- The person liked can change with x.
- **∀x ∃y L(x, y)**

</details>

**7.** Write in symbols: "Someone is liked by everyone."

<details><summary>Show the working</summary>

- One fixed person y for all x.
- **∃y ∀x L(x, y)**

</details>

**8.** Write in symbols: "Nobody likes everyone."

<details><summary>Show the working</summary>

- The same as ∀x ∃y ¬L(x, y).
- **¬∃x ∀y L(x, y)**

</details>

**9.** Write in symbols: "Everyone likes himself or herself."

<details><summary>Show the working</summary>

- The same person is in both places.
- **∀x L(x, x)**

</details>

**10.** Write in symbols: "All birds can fly."

<details><summary>Show the working</summary>

- B(x): x is a bird. F(x): x can fly.
- **∀x (B(x) → F(x))**

</details>

**11.** Write in symbols: "Some birds cannot fly."

<details><summary>Show the working</summary>

- This is the negation of "all birds can fly".
- **∃x (B(x) ∧ ¬F(x))**

</details>

**12.** Write in symbols: "Every even number greater than 2 is not prime."

<details><summary>Show the working</summary>

- Two conditions stand before the arrow.
- **∀x ((E(x) ∧ x > 2) → ¬P(x))**

</details>

**13.** Write in symbols: "There is no largest integer."

<details><summary>Show the working</summary>

- For any number there is a bigger one.
- **∀x ∃y (y > x)**

</details>

**14.** Write in symbols: "Every number has a square."

<details><summary>Show the working</summary>

- y depends on x.
- **∀x ∃y (y = x²)**

</details>

**15.** Write in symbols: "There is a number that is smaller than or equal to every natural number."

<details><summary>Show the working</summary>

- One fixed x works for all y. It is the smallest one.
- **∃x ∀y (x ≤ y)**

</details>

**16.** Write in symbols: "You can enter if you have a ticket."

<details><summary>Show the working</summary>

- "E if T" means T → E.
- **T → E**

</details>

**17.** Write in symbols: "You can enter only if you have a ticket."

<details><summary>Show the working</summary>

- "E only if T" means E → T.
- **E → T**

</details>

**18.** Write in symbols: "You can enter if and only if you have a ticket."

<details><summary>Show the working</summary>

- Both directions.
- **E ↔ T**

</details>

**19.** Write in symbols: "You cannot enter unless you have a ticket."

<details><summary>Show the working</summary>

- The same as E → T.
- **¬T → ¬E**

</details>

**20.** Write in symbols: "It is cold but it is not raining."

<details><summary>Show the working</summary>

- "But" is AND.
- **C ∧ ¬R**

</details>

## Remember

### Propositions and connectives

**Start here.** A *proposition* is a sentence that is either true or false. "7 is prime" is one. "Close the door" and "x > 3" are not, because no truth value can be given yet.

| Name | Symbol | True when | In Java |
|---|---|---|---|
| Negation | ¬p | p is false | `!p` |
| Conjunction | p ∧ q | both are true | `p && q` |
| Disjunction | p ∨ q | at least one is true | `p \|\| q` |
| Exclusive or | p ⊕ q | exactly one is true | `p ^ q` |
| Implication | p → q | not (p true and q false) | `!p \|\| q` |
| Biconditional | p ↔ q | both have the same value | `p == q` |

**The implication is a promise.** "If you pass, I will give you a book." The promise is broken only if you pass and get no book. If you fail, it is not broken, so p → q is true whenever p is false.

| p | q | p → q | q → p (converse) | ¬p → ¬q (inverse) | ¬q → ¬p (contrapositive) |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | F | **F** | T | T | **F** |
| F | T | T | F | F | T |
| F | F | T | T | T | T |

An implication always equals its **contrapositive**. The converse equals the inverse.

**English to logic**

| Phrase | Form |
|---|---|
| p only if q | p → q |
| p is sufficient for q | p → q |
| p is necessary for q | q → p |
| p unless q | ¬q → p, the same as p ∨ q |

### Equivalences

- **Tautology:** always true, as p ∨ ¬p. **Contradiction:** always false, as p ∧ ¬p. **Contingency:** sometimes true.
- Two formulas are *equivalent* (≡) if they agree in every row of the truth table.

| Law | Form |
|---|---|
| De Morgan | ¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q |
| Distributive | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) |
| Absorption | p ∨ (p ∧ q) ≡ p |
| Implication | p → q ≡ ¬p ∨ q |
| Negated implication | ¬(p → q) ≡ p ∧ ¬q |
| Exportation | (p ∧ q) → r ≡ p → (q → r) |

**Worked example.** Show that (p ∧ q) → p is a tautology. It is ¬(p ∧ q) ∨ p ≡ ¬p ∨ ¬q ∨ p ≡ T ∨ ¬q ≡ **T**.

**Counting.** With n variables there are 2ⁿ rows, so there are 2^(2ⁿ) different truth functions. For n = 2 there are 16.

**Functionally complete sets** can express every formula: {¬, ∧}, {¬, ∨}, {NAND}, {NOR}. The set {∧, ∨} cannot, because it can never turn all-true inputs into false.

### Normal forms

**Start here.** A normal form is a standard shape. It lets two formulas be compared, or a program process them.

| Form | Shape | Example |
|---|---|---|
| DNF | OR of ANDs | (p ∧ q) ∨ ¬r |
| CNF | AND of ORs | (p ∨ q) ∧ ¬r |
| Principal DNF | OR of *minterms*, one for each **true** row | Unique up to order |
| Principal CNF | AND of *maxterms*, one for each **false** row | Unique up to order |

```mermaid
flowchart LR
  A["Remove → and ↔"] --> B["Push ¬ inwards with De Morgan"]
  B --> C["Distribute ∨ over ∧"]
  C --> D[CNF]
```

**Worked example: PDNF and PCNF of p → q.** The true rows are TT, FT and FF. The false row is TF.

- PDNF: (p ∧ q) ∨ (¬p ∧ q) ∨ (¬p ∧ ¬q).
- PCNF: ¬p ∨ q. In a maxterm the variable is negated if it is **true** in the false row.

Minterms + maxterms = 2ⁿ. Here 3 + 1 = 4.

### Predicates and quantifiers

**Start here.** "x > 3" becomes a proposition once x is known. Call it the *predicate* P(x). A quantifier says for how many x it holds.

| | Meaning | False when | Like a loop |
|---|---|---|---|
| ∀x P(x) | True for every x | There is one counterexample | `allMatch` |
| ∃x P(x) | True for at least one x | P fails for every x | `anyMatch` |
| ∃!x P(x) | True for exactly one x | None or many | count is 1 |

**The domain matters.** ∀x (x² ≥ x) is true for integers and false for real numbers (take 0.5). On an **empty** domain ∀ is true and ∃ is false.

**Negation:** ¬∀x P(x) ≡ ∃x ¬P(x), and ¬∃x P(x) ≡ ∀x ¬P(x).

**Translation: the most common trap**

| Sentence | Correct | Wrong |
|---|---|---|
| All students study | ∀x (S(x) → T(x)) | ∀x (S(x) ∧ T(x)): says everything is a student |
| Some student studies | ∃x (S(x) ∧ T(x)) | ∃x (S(x) → T(x)): true if anything is not a student |

**Distribution.** ∀ distributes over ∧ and ∃ over ∨. The other two hold in one direction only:

- ∀x P(x) ∨ ∀x Q(x) **implies** ∀x (P(x) ∨ Q(x)).
- ∃x (P(x) ∧ Q(x)) **implies** ∃x P(x) ∧ ∃x Q(x).

### Nested quantifiers

Read from left to right. The later variable may **depend** on the earlier one.

Let L(x, y) mean "x likes y".

| Formula | Meaning |
|---|---|
| ∀x ∃y L(x, y) | Everyone likes someone, perhaps a different person |
| ∃y ∀x L(x, y) | There is one person whom everyone likes |
| ∀x ∀y L(x, y) | Everyone likes everyone |

```mermaid
flowchart LR
  A["∃y ∀x P"] -->|implies| B["∀x ∃y P"]
  B -.->|does not imply| A
```

**Worked example.** Over the integers, ∀x ∃y (x + y = 0) is true with y = −x. But ∃y ∀x (x + y = 0) is false, since no single y works for all x.

**Negate a nested formula:** flip each quantifier and negate the inside. ¬∀x ∃y P(x, y) ≡ ∃x ∀y ¬P(x, y).

### Rules of inference

**Start here.** An argument is *valid* if true premises force a true conclusion.

| Rule | From | Get |
|---|---|---|
| Modus ponens | p, p → q | q |
| Modus tollens | ¬q, p → q | ¬p |
| Hypothetical syllogism | p → q, q → r | p → r |
| Disjunctive syllogism | p ∨ q, ¬p | q |
| Resolution | p ∨ q, ¬p ∨ r | q ∨ r |
| Universal instantiation | ∀x P(x) | P(c) for any c |
| Existential instantiation | ∃x P(x) | P(c) for some **new** c |

**Fallacies:** from p → q and q, concluding p (*affirming the consequent*). From p → q and ¬p, concluding ¬q (*denying the antecedent*).

**Worked example.** (1) If it rains, the match stops. (2) If the match stops, fans leave. (3) Fans did not leave. From 1 and 2: rain → leave. With 3 by modus tollens: **it did not rain**.

### Expert notes

- **Resolution refutation:** to prove a conclusion, add its negation, convert everything to CNF and resolve until the empty clause appears. This is the basis of Prolog.
- **Skolemisation:** ∃ is replaced by a constant, or by a function of the earlier ∀ variables. ∀x ∃y P(x, y) becomes P(x, f(x)).
- SAT for CNF is NP-complete, but 2-SAT and Horn-SAT are solvable in polynomial time. Validity in first-order logic is only *semi-decidable*.

## Recall

**Write the contrapositive of "If n is even, n² is even."**

If n² is odd, n is odd.

---

**How many minterms does p ∨ q ∨ r have in its PDNF?**

**7**. Only the row FFF is false.

---

**Negate ∀x (P(x) → Q(x)).**

**∃x (P(x) ∧ ¬Q(x))**.

---

**Is ((p → q) ∧ q) → p a tautology?**

**No**. It fails for p false and q true. This is affirming the consequent.
