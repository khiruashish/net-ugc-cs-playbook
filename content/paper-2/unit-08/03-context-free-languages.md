# Context-free languages

Grammars and machines with a stack: ambiguity, normal forms, pushdown automata

## Start

### The idea in one minute

Check brackets: put each "(" on a pile, take one away for each ")". If the pile is empty at the end, all is well. A machine with a pile is a pushdown automaton.

### Words you need first

| Word | Meaning |
|---|---|
| **Variable** | a symbol to be replaced |
| **Terminal** | a final symbol |
| **Production** | a replacement rule |
| **Parse tree** | the picture of the replacements |
| **Stack** | a pile |

### The whole picture

```mermaid
flowchart TD
S1[S] --> a1["("]
S1 --> S2[S]
S1 --> b1[")"]
S2 --> a2["("]
S2 --> S3[S]
S2 --> b2[")"]
S3 --> e[empty]
```

### Context-free grammar

Rules with one variable on the left, for example S → (S) ∣ ε.

**Advantages**

- Describes nested structures

**Disadvantages and limits**

- Cannot check that a name was declared before use

**Where it is used**

- Programming languages, XML, arithmetic expressions

### Pushdown automaton: the basics

A finite automaton with a stack.

```mermaid
flowchart LR
I[Input] --> C[States]
C <--> S[Stack: push, pop]
C --> A[Accept or reject]
```

**Advantages**

- Can count and match one pair

**Disadvantages and limits**

- Sees only the top of the stack; cannot do aⁿbⁿcⁿ

### Non-deterministic pushdown automaton

May guess. It is stronger than the deterministic one.

**Example:** Palindromes without a middle mark need a guess of the middle.

**Advantages**

- Accepts all context-free languages

**Disadvantages and limits**

- Cannot in general be made deterministic

### Parse tree and derivation

The tree shows which rule made which part. Leftmost and rightmost derivations give the same tree in another order.

**Where it is used**

- The compiler works on this tree

### Ambiguity: the basics

One string has two different parse trees.

**Example:** 1 − 2 − 3 with E → E − E ∣ number: (1 − 2) − 3 or 1 − (2 − 3).

**Disadvantages and limits**

- The compiler would not know the meaning

### Chomsky normal form

Rules only A → BC or A → a.

**Advantages**

- Parse trees become binary; needed for the CYK method

### Greibach normal form

Each rule begins with a terminal: A → aB...

**Advantages**

- Every step reads one letter

### PDA and grammar are equal

Every context-free grammar has a PDA and the reverse.

**Where it is used**

- Write a grammar for people, run an automaton in the machine

### Properties of context-free languages

Union, joining and star keep them context-free. Intersection and complement may not. Emptiness can be decided, ambiguity cannot.

**Where it is used**

- Quick decision whether a language can still be context-free

## Lesson

### First walk-through

A **context-free grammar (CFG)** makes strings using rules. S → aSb | ε means: replace S with aSb, or with nothing.

**Worked example.** Make aabb: S → aSb → aaSbb → aabb. This grammar gives aⁿbⁿ, which no finite automaton can check.

**Parse tree:** a picture of how the string was built. **Leftmost derivation:** always replace the leftmost symbol.

**Ambiguous grammar:** some string has two different parse trees. E → E + E | E × E | a is ambiguous, because a + a × a can be read in two ways. Some languages have only ambiguous grammars; they are **inherently ambiguous**.

**Pushdown automaton (PDA):** a finite automaton with a **stack**. For aⁿbⁿ: push for each a, pop for each b, accept if the stack ends empty.

- **Non-deterministic PDAs** are stronger than **deterministic** ones. They accept all context-free languages, such as even palindromes wwᴿ. Deterministic ones cannot do that one.

**Normal forms:**

- **Chomsky (CNF):** every rule is A → BC or A → a. A string of length n takes 2n − 1 steps.
- **Greibach (GNF):** every rule starts with a terminal: A → aα. It takes n steps.

**CYK algorithm** checks whether a string belongs, using CNF, in O(n³).

**Closed under:** union, concatenation, star. **Not closed under:** intersection, complement. But a context-free language ∩ a regular one is context-free.

**Exam tip.** aⁿbⁿcⁿ and ww are **not** context-free. One stack cannot match three counts.

**Quick check.** A grammar in CNF makes a string of length 5. How many steps?

<details>
<summary>Show the answer</summary>

2 × 5 − 1 = 9.

</details>

### Writing grammars, worked

| Language | Grammar |
|---|---|
| aⁿbⁿ, n ≥ 0 | S → aSb ∣ ε |
| aⁿbⁿ, n ≥ 1 | S → aSb ∣ ab |
| Even palindromes over a, b | S → aSa ∣ bSb ∣ ε |
| Balanced brackets | S → (S) ∣ SS ∣ ε |
| aⁿb²ⁿ | S → aSbb ∣ ε |
| Equal a's and b's | S → aSbS ∣ bSaS ∣ ε |

### Height and steps of a derivation

If each rule puts at most K symbols on the right, a tree of height h has at most Kʰ leaves. So for a string w: h ≥ log_K |w|. If each step adds exactly K − 1 symbols, h ≤ (|w| − 1)/(K − 1).

**Worked example.** K = 2, |w| = 8: the height lies between 3 and 7.

**CNF:** a string of n letters needs exactly 2n − 1 steps: n − 1 to make pairs and n for letters.

**Recognising ambiguity:** find one string with two trees. S → SbS ∣ a gives two for ababa.

### Ambiguity and how to remove it

E → E + E ∣ E × E ∣ a gives two trees for a + a × a. Fix it by layers: the operator that binds tighter goes lower.

```text
E → E + T | T
T → T × F | F
F → (E) | a
```

Now × is always done before +. Left recursion makes + work from left to right.

### Cleaning a grammar

Do it in this order:

1. **Remove ε rules:** find variables that can vanish and add versions without them.
2. **Remove unit rules** A → B: copy B's rules into A.
3. **Remove useless symbols:** those that never give a string, then those never reached from S.

**Worked example.** S → AB ∣ a, A → b, B → B. B never ends, so remove it and S → AB. Then A is not reached. What is left: S → a.

### Cleaning a grammar in the safe order

**Order:** remove ε-rules → remove unit rules (A → B) → remove useless symbols.

**Useless symbols:** first drop those that never end in a word, then those that cannot be reached from S.

**Worked example.** S → AB ∣ a, A → a, B → bB. B never ends, so drop B and S → AB. Then A cannot be reached. Left: S → a.

**In Chomsky normal form,** a word of length n needs exactly 2n − 1 steps. A tree of height h has at most 2^(h − 1) leaves. Example: Height 4: 8 leaves.

**CNF** rules: A → BC or A → a. **GNF** rules: A → a followed by variables.

### Chomsky and Greibach forms, worked

```mermaid
flowchart TD
  N0["Remove ε rules"] --> N1
  N1["Remove unit rules"] --> N2
  N2["Remove useless symbols"] --> N3
  N3["Break long rules"] --> N4
  N4["CNF: A → BC or A → a"]
```

S → aSb ∣ ab into CNF:

1. A → a, B → b.
2. S → ASB ∣ AB.
3. Cut the long rule: S → AX ∣ AB, X → SB.

In **CNF** a parse tree for length n has 2n − 1 steps and height at least log₂ n + 1. In **GNF** S → aSB ∣ aB, B → b: each step gives one letter.

### Pushdown automaton, worked

For aⁿbⁿ (n ≥ 1), stack starts with Z.

| State | Read | Top | Do | Next |
|---|---|---|---|---|
| q0 | a | Z or a | Push a | q0 |
| q0 | b | a | Pop | q1 |
| q1 | b | a | Pop | q1 |
| q1 | ε | Z | Accept | q2 |

A PDA accepts by **final state** or by **empty stack**; for non-deterministic ones both are equally powerful.

**CFG to PDA:** push S; replace a variable on top by its rule; match letters on top with the input. So CFGs and PDAs describe the same languages.

### Linear and deterministic context-free languages

**Linear grammar:** at most one variable on the right side. S → aSb ∣ ab is linear.

Regular ⊂ linear ⊂ context-free.

**Deterministic CFLs** can be read by a DPDA, with no guessing. aⁿbⁿ is one. {aⁿbⁿ} ∪ {aⁿb²ⁿ} is **not**: the machine must guess whether to pop once or twice. "Equal numbers of a and b" is deterministic but **not linear**.

### Which counts can one stack check?

| Language | CFL? | Why |
|---|---|---|
| aⁱbʲcᵏ, i = j or j = k | Yes, not deterministic | Guess which pair to check |
| aⁱbʲcᵏ, i + j = k | Yes | Push a and b, pop with c |
| aⁱbʲcᵏdˡ, i = l and j = k | Yes | Nested pairs |
| aⁱbʲcᵏdˡ, i = k and j = l | No | Crossed pairs |
| aⁱbʲcᵏ, i = j = k | No | Three equal counts |

**Rule:** pairs that are **nested** or side by side are fine; pairs that **cross** are not.

**Membership** is decided by **CYK** in O(n³) time. Its table needs O(n²) boxes, each holding up to m variables: **O(n²m)** space.

**Deterministic CFLs** are closed under complement, not under union or intersection. **General CFLs** are not closed under complement.

### Properties and the pumping lemma

| Operation | CFL | Deterministic CFL |
|---|---|---|
| Union | Yes | No |
| Concatenation | Yes | No |
| Star | Yes | No |
| Intersection | No | No |
| Complement | No | Yes |
| With a regular language (∩) | Yes | Yes |

**Worked example.** aⁿbⁿcᵐ and aᵐbⁿcⁿ are context-free. Their intersection aⁿbⁿcⁿ is not.

**Pumping lemma for CFLs:** a long string is uvwxy, with |vwx| ≤ p and v, x not both empty, and uvⁱwxⁱy stays in the language for every i. In aᵖbᵖcᵖ, v and x can touch at most two kinds of letters, so pumping breaks the balance.

## Examples

### From a grammar to its language

Write the few shortest strings first. The pattern then shows itself. Each answer was tested on all strings up to length 6.

**1.** Which language does this grammar make? S → aSb ∣ ab

<details><summary>Show the working</summary>

- Shortest strings: ab, aabb, aaabbb
- Each step adds one a in front and one b behind.
- **aⁿbⁿ, n ≥ 1**

</details>

**2.** Which language does this grammar make? S → aSb ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, ab, aabb, aaabbb
- The same, but the empty string is allowed.
- **aⁿbⁿ, n ≥ 0**

</details>

**3.** Which language does this grammar make? S → aS ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, a, aa, aaa, aaaa
- Any number of a’s.
- **a&#42;**

</details>

**4.** Which language does this grammar make? S → aS ∣ b

<details><summary>Show the working</summary>

- Shortest strings: b, ab, aab, aaab, aaaab
- Some a’s, then one b.
- **a&#42;b**

</details>

**5.** Which language does this grammar make? S → aSa ∣ bSb ∣ c

<details><summary>Show the working</summary>

- Shortest strings: c, aca, bcb, aacaa, abcba
- The right side is the mirror of the left, with c in the middle.
- **wcwᴿ**

</details>

**6.** Which language does this grammar make? S → aSa ∣ bSb ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, aa, bb, aaaa, abba
- Letters are added in pairs, one on each side.
- **palindromes of even length**

</details>

**7.** Which language does this grammar make? S → aSa ∣ bSb ∣ a ∣ b

<details><summary>Show the working</summary>

- Shortest strings: a, b, aaa, aba, bab
- One letter stays in the middle.
- **palindromes of odd length**

</details>

**8.** Which language does this grammar make? S → aSbb ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, abb, aabbbb
- Two b’s for each a.
- **aⁿb²ⁿ, n ≥ 0**

</details>

**9.** Which language does this grammar make? S → aaSb ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, aab, aaaabb
- Two a’s for each b.
- **a²ⁿbⁿ, n ≥ 0**

</details>

**10.** Which language does this grammar make? S → AB, A → aA ∣ a, B → bB ∣ b

<details><summary>Show the working</summary>

- Shortest strings: ab, aab, abb, aaab, aabb
- The two parts grow on their own.
- **aᵐbⁿ, m ≥ 1, n ≥ 1**

</details>

**11.** Which language does this grammar make? S → SS ∣ aSb ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, ab, aabb, abab, aaabbb
- Every a is closed by a later b.
- **balanced strings, with a as "(" and b as ")"**

</details>

**12.** Which language does this grammar make? S → aSb ∣ aS ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, a, aa, ab, aaa
- Extra a’s may be added.
- **aᵐbⁿ, m ≥ n ≥ 0**

</details>

**13.** Which language does this grammar make? S → aSb ∣ Sb ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, b, ab, bb, abb
- Extra b’s may be added.
- **aᵐbⁿ, 0 ≤ m ≤ n**

</details>

**14.** Which language does this grammar make? S → aSc ∣ B, B → bB ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, b, ac, bb, abc
- The a’s and c’s match, and the b’s are free.
- **aⁿbᵐcⁿ, n, m ≥ 0**

</details>

**15.** Which language does this grammar make? S → aSc ∣ T, T → bTc ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, ac, bc, aacc, abcc
- Each a and each b brings one c.
- **aⁿbᵐcⁿ⁺ᵐ, n, m ≥ 0**

</details>

**16.** Which language does this grammar make? S → AC, A → aAb ∣ ε, C → cC ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, c, ab, cc, abc
- The a’s and b’s match, and the c’s are free.
- **aⁿbⁿcᵐ, n, m ≥ 0**

</details>

**17.** Which language does this grammar make? S → aaS ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, aa, aaaa, aaaaaa
- Two a’s are added each time.
- **an even number of a’s**

</details>

**18.** Which language does this grammar make? S → aB, B → bS ∣ b

<details><summary>Show the working</summary>

- Shortest strings: ab, abab, ababab
- a and b take turns.
- **(ab)ⁿ, n ≥ 1**

</details>

**19.** Which language does this grammar make? S → aSbS ∣ bSaS ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: ε, ab, ba, aabb, abab
- Every a is paired with a b.
- **equal numbers of a’s and b’s, in any order**

</details>

**20.** Which language does this grammar make? S → bS ∣ aA, A → aA ∣ bA ∣ ε

<details><summary>Show the working</summary>

- Shortest strings: a, aa, ab, ba, aaa
- After the first a, anything may follow.
- **strings with at least one a**

</details>

## Remember

### Grammar

**Start here.** Finite automata cannot check matching brackets, because they cannot count without limit. A *context-free grammar* can describe nesting: S → (S)S | ε.

A CFG has variables, terminals, a start symbol and rules with **one variable on the left**.

| Language | Grammar |
|---|---|
| aⁿbⁿ, n ≥ 0 | S → aSb \| ε |
| Palindromes over {a, b} | S → aSa \| bSb \| a \| b \| ε |
| Equal numbers of a and b | S → aSbS \| bSaS \| ε |
| aⁿbᵐ with n > m | S → aSb \| aS \| a |

**Derivation.** *Leftmost* replaces the left variable first; *rightmost* the right one. Each parse tree has exactly one leftmost and one rightmost derivation.

### Ambiguity

**Start here.** "I saw the man with the telescope": who has the telescope? A grammar is *ambiguous* if one string has **two parse trees**.

E → E + E | E × E | id is ambiguous. For id + id × id:

```mermaid
flowchart TD
  subgraph T1["Tree 1: + at the top (correct)"]
    A((+)) --> B[id]
    A --> C((×))
    C --> D[id]
    C --> E[id]
  end
  subgraph T2["Tree 2: × at the top"]
    F((×)) --> G((+))
    F --> H[id]
    G --> I[id]
    G --> J[id]
  end
```

**Cure:** one level for each precedence, and left recursion for left-associative operators:

E → E + T | T, T → T × F | F, F → (E) | id

- *Inherently ambiguous* language: **every** grammar for it is ambiguous, for example {aⁿbⁿcᵐ} ∪ {aⁿbᵐcᵐ}.
- "Is this grammar ambiguous?" is **undecidable**. A deterministic language always has an unambiguous grammar.

### Simplify, then normal forms

**Order:** remove ε-rules → unit rules → useless symbols.

| Form | Rules | A string of length n needs |
|---|---|---|
| **Chomsky (CNF)** | A → BC or A → a | **2n − 1** steps |
| **Greibach (GNF)** | A → aα, α = variables | **n** steps |

**Worked example.** S → aSb | ab in CNF: S → AX | AB, X → SB, A → a, B → b.

**CYK** tests membership with a CNF grammar in O(n³) time. A CNF parse tree of height h has at most 2^(h − 1) leaves.

### Pushdown automaton

**Start here.** Take a finite automaton and give it a stack of plates. It can now count, but it sees only the top plate.

A move reads an input symbol (or ε) and the top of the stack, then changes state and replaces the top.

**aⁿbⁿ:** push an A for each a; pop one for each b; accept if the stack is back to the bottom sign.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> p
  p --> p: a, push A
  p --> q: b, pop A
  q --> q: b, pop A
  q --> f: ε, only Z left
  f --> [*]
```

Accepting by *final state* and by *empty stack* are equal in power for nondeterministic PDAs.

| | DPDA | NPDA |
|---|---|---|
| Choices | None | Allowed |
| Power | **Less** | **More** |
| Example | w c wᴿ | w wᴿ, which must guess the middle |

**Trap.** For finite automata nondeterminism adds no power. For pushdown automata it **does**.

**PDA = CFG:** each CFG becomes a PDA (put the start symbol on the stack; replace variables by rules; match terminals), and each PDA becomes a CFG.

*Two stacks* have the power of a Turing machine.

### Pumping lemma for context-free languages

> w = uvxyz with ∣vxy∣ ≤ p, ∣vy∣ ≥ 1, and uvⁱxyⁱz in L for all i ≥ 0

*Two* pieces are pumped together. aⁿbⁿcⁿ is not context-free: v and y can touch at most two kinds of letters, so the third falls behind.

| Context-free | Not context-free |
|---|---|
| aⁿbⁿ, wwᴿ | aⁿbⁿcⁿ, **ww** |
| aⁱbʲcᵏ with i = j **or** j = k | i = j **and** j = k |
| aⁿbᵐcᵐdⁿ | aⁿbᵐcⁿdᵐ |
| aⁿb²ⁿ | aⁿ with n a square |

**Quick test:** can one stack do it? Nested pairs yes, crossing pairs no.

Over a **one-letter** alphabet each context-free language is regular.

### Closure

| Operation | Regular | Deterministic CFL | CFL |
|---|---|---|---|
| Union | Yes | No | **Yes** |
| Intersection | Yes | No | **No** |
| Complement | Yes | **Yes** | **No** |
| Concatenation, star | Yes | No | Yes |
| Intersection with a regular language | Yes | Yes | **Yes** |

**Why no intersection?** {aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ} = {aⁿbⁿcⁿ}.

| Question about a CFG | Decidable? |
|---|---|
| Membership, emptiness, finiteness | Yes |
| Ambiguity, equality, L = Σ*, empty intersection | **No** |

## Recall

**How many steps derive a string of length 6 with a CNF grammar?**

**11**.

---

**Is {aⁿbⁿ} ∩ {strings of even length} context-free?**

**Yes**: a CFL with a regular language.

---

**Is {aⁿb²ⁿcⁿ} context-free?**

**No**.

---

**Which has more power: DPDA or NPDA?**

**NPDA**.
