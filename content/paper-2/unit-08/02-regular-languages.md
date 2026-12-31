# Regular languages

Patterns a simple machine can check: DFA, NFA, regular expressions, pumping lemma, minimisation

## Start

### The idea in one minute

A ticket gate has two states: locked and open. A coin opens it, a push locks it again. It remembers nothing else. That is a finite automaton.

### Words you need first

| Word | Meaning |
|---|---|
| **State** | the present situation |
| **Transition** | change by an input |
| **Final state** | accept here |
| **Regular expression** | a short pattern for strings |
| **`*`** | zero or more times |

### The whole picture

```mermaid
stateDiagram-v2
direction LR
[*] --> Locked
Locked --> Open: coin
Open --> Locked: push
Locked --> Locked: push
Open --> Open: coin
```

### Deterministic finite automaton: the basics

For every state and symbol there is exactly one next state.

**Advantages**

- **Fast:** one step for each letter
- Very little memory

**Disadvantages and limits**

- Cannot count without limit
- May need many states

**Where it is used**

- Lexical analysis, lifts, vending machines, text search

### Non-deterministic finite automaton

May have several next states or none, and ε-moves. It accepts if any way leads to a final state.

**Advantages**

- Small and easy to design

**Disadvantages and limits**

- A real machine must follow all ways or be converted

### Equivalence of DFA and NFA

Each NFA can be turned into a DFA by the subset method: each new state is a set of old ones.

```mermaid
flowchart LR
N0["Regular expression"]
N1["NFA"]
N2["DFA"]
N3["Smallest DFA"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Disadvantages and limits**

- n states may become 2ⁿ

### Regular expressions: the basics

Patterns built with joining, choice (+) and repetition (`*`).

**Example:** (0 + 1)`*`1: all binary strings that end in 1.

**Where it is used**

- Search in editors, checking e-mail addresses

### Regular languages and grammars

Regular languages are those of finite automata, regular expressions and regular grammars (A → aB or A → a). All three have equal power.

**Where it is used**

- **Choose the form that suits you:** pattern for writing, automaton for running

### Properties of regular languages

Joining, union, intersection, complement and reversal keep a language regular. Emptiness and equality can be decided.

**Where it is used**

- Building a large pattern from small ones; proving that a language is not regular

### Pumping lemma: the basics

In a long string some state must repeat, so the middle part can be repeated freely. If that breaks the rule of the language, it is not regular.

**Disadvantages and limits**

- Some non-regular languages also satisfy it, so it cannot always help

> **Common mistake:** It proves that a language is not regular. It never proves that one is regular.

### Non-regular languages

They need counting or comparing without limit.

**Example:** aⁿbⁿ, palindromes, balanced brackets.

**Where it is used**

- A sign that you need a stack, as with brackets

### Lexical analysis

The first step of a compiler: cut the text into words with finite automata.

**Advantages**

- Simple and fast, made by tools such as Lex

## Lesson

### First walk-through

A **regular language** is one that a machine with no extra memory can check.

```mermaid
flowchart TD
  R["Regular expression"] --> N["NFA with ε"]
  N --> D["DFA"]
  D --> M["Smallest DFA"]
  D --> R
```

**DFA:** has states, one start, some accepting states, and exactly one move for each symbol. **NFA:** may have several moves or none, and may move on ε. Both are equally powerful. An NFA with n states can become a DFA with at most 2ⁿ states (**subset construction**).

**Worked example.** DFA for strings with an even number of 1s: two states, Even (start, accepting) and Odd. On 1, switch. On 0, stay. For 1010: Even → Odd → Odd → Even → Even. Accepted.

**Regular expressions** describe patterns: + means or, joining means "then", \* means zero or more. (0+1)\*01 is "all strings ending in 01".

**Fewest states, common results:**

- "n-th symbol from the end is 1": DFA 2ⁿ states, NFA n + 1.
- "Number divisible by n" in binary, n odd: n states.
- "Ends with a given word of length m": m + 1 states.

**Minimisation** joins states that no string can tell apart.

**Pumping lemma** proves that a language is **not** regular. A long enough string must have a middle part that can be repeated.

**Worked example.** aⁿbⁿ is not regular. The machine would have to remember how many a's it saw, without limit, but it has a fixed number of states.

**Closed under:** union, intersection, complement, concatenation, star and reversal.

**Moore machine:** output depends on the state. **Mealy machine:** output depends on the state and the input.

**Exam tip.** The pumping lemma can only show that a language is not regular, never that it is.

**Quick check.** How many states does the smallest DFA for "ends in 01" have?

<details>
<summary>Show the answer</summary>

3.

</details>

### DFA, formally and by example

A DFA has five parts (Q, Σ, δ, q₀, F): states, alphabet, moves, start, accepting states.

**Strings ending in 01:**

```mermaid
stateDiagram-v2
  direction LR
  [*] --> q0
  q0 --> q1: 0
  q0 --> q0: 1
  q1 --> q1: 0
  q1 --> q2: 1
  q2 --> q1: 0
  q2 --> q0: 1
  q2 --> [*]
```

q0 = nothing useful yet, q1 = just saw 0, q2 = just saw 01 (accept). For 1001: q0, q0, q1, q1, q2: accepted.

### NFA to DFA, worked

NFA for "ends in 01": p goes to p on 0 and 1, and also to q on 0; q goes to r on 1; r accepts.

| Set | on 0 | on 1 |
|---|---|---|
| {p} | {p, q} | {p} |
| {p, q} | {p, q} | {p, r} |
| {p, r} (accept) | {p, q} | {p} |

Three states: the same DFA as above. With ε moves, first add every state reachable by ε (**ε-closure**).

### Minimising a DFA, worked

1. Split the states into accepting and not accepting.
2. If two states in a group go to different groups on some symbol, split them.
3. Repeat until nothing splits. Each group is one state.

**Myhill-Nerode:** the fewest states equals the number of classes of strings that behave differently later. If there are endlessly many classes, the language is not regular.

### When are two machines equivalent?

Two finite machines are **equivalent** if they accept exactly the same strings (for machines with output: the same output for every input). The number of states need not match. **Test:** minimise both; they must be equal except for names.

**Regular languages** are closed under union, intersection, complement and difference. **They need not be closed under infinite union:** {ab} ∪ {aabb} ∪ {aaabbb} ∪ … is not regular.

**Worked example.** aⁿbⁿ with n ≤ 100 is finite, so it is regular.

### Regular expressions

| Expression | Means |
|---|---|
| (a+b)\* | All strings of a and b |
| (a+b)\*abb | Ends in abb |
| a(a+b)\*b | Starts with a, ends with b |
| b\*(ab\*ab\*)\* | An even number of a's |
| (0+1)(0+1) | Length exactly 2 |

**Laws:** r + r = r. (r\*)\* = r\*. ∅r = ∅. εr = r. (a + b)\* = (a\*b\*)\*.

**Arden's rule:** if R = Q + RP and P does not contain ε, then R = QP\*. It finds the expression of a DFA.

### Reading regular expressions from UNIX tools

| Sign | Means | Example |
|---|---|---|
| \* | Zero or more | ab\* : a, ab, abb |
| + | One or more | ab+ : ab, abb |
| ? | Zero or one | ab? : a, ab |
| [3-5] | One of 3, 4, 5 | |
| [^a] | Anything but a | |
| . | Any one character | |

**Worked example.** p+[3-5]\*[xyz] matches px, pp34y, p5z; not 34x (no p) and not p3 (no x, y or z).

**Careful:** in theory books, + between items means **or**.

**With ∅ and ε:** ∅\* = {ε}. ε\* = {ε}. L∅ = ∅. So ∅\* ∪ 1\* = **1\***, because 1\* already contains ε.

**Odd binary numbers** end in 1: (0+1)\*1.

### Regular grammars

Rules have at most one variable, at one end. **Right linear:** S → aS ∣ b. **Left linear:** S → Sa ∣ b. Both give regular languages, but do not mix the two kinds in one grammar.

**Worked example.** S → aS ∣ b gives a\*b.

### More rules for regular languages

| Rule | |
|---|---|
| L(r₁ + r₂) | L(r₁) ∪ L(r₂) |
| L(r₁ r₂) | L(r₁) L(r₂) |
| L(r\*) | (L(r))\* |

**Complement:** swap accepting and other states. This works for a complete **DFA**, not for an NFA.

**Reversal:** turn all arrows round, swap start and accepting states (gives an NFA). The reverse of a regular language is regular.

**NFA and DFA accept the same languages,** so nothing is accepted by an NFA only.

**Order of a pumping proof:** assume regular → choose a long string → consider every split xyz → pump and find a contradiction.

### Homomorphisms, substrings and final states

**Homomorphism:** replace each letter by a fixed word. Example: h(a) = 01, h(b) = 2: h(aba) = 01201, and h of (a + b)\*a is (01 + 2)\*01. Regular and context-free languages stay in their family.

**Substrings** of a word with n different letters: n(n + 1)/2 non-empty ones. Example: n = 4: 10; with ε: 11.

**A DFA with n states** can have from 0 to n accepting states. It has exactly **one** start state.

**"The first half of the words of a regular language"** is again regular. So is "the first third".

**Moore and Mealy** machines can do the same work. Mealy needs n outputs for n letters, Moore n + 1.

**Order in regular expressions, low to high:** union, joining, star.

### Pumping lemma, worked

**Claim:** L = {aⁿbⁿ} is not regular.

```mermaid
flowchart TD
  N0["Suppose L is regular"] --> N1
  N1["Take a long string w in L"] --> N2
  N2["Cut it: w = xyz"] --> N3
  N3["Repeat y"] --> N4
  N4["The new string is not in L"] --> N5
  N5["So L is not regular"]
```

1. Suppose it is, with pumping length p.
2. Take w = aᵖbᵖ.
3. Split w = xyz with |xy| ≤ p and y not empty. So y holds only a's.
4. Repeat y: xy²z has more a's than b's, so it is not in L. A contradiction.

**Not regular:** aⁿbⁿ, equal numbers of a and b, palindromes, ww, aⁿ with n prime or n a square. **Regular:** aⁿbᵐ, any finite language, "length divisible by 3".

### Lexical analysis as an application

The scanner is a DFA. Identifier: letter(letter + digit)\*. It takes the **longest match**: >= is one token, not two. If two rules match the same length, the first rule wins, so keywords are listed before identifiers.

## Examples

### Writing regular expressions

Here + means "or", * means "zero or more times". Each answer was tested on all strings up to length 7.

**1.** Write a regular expression for strings that start with a over {a, b}.

<details><summary>Show the working</summary>

- In the language: a, aa, ab, aaa. Not in it: ε, b, ba.
- **`a(a+b)*`**

</details>

**2.** Write a regular expression for strings that end with b over {a, b}.

<details><summary>Show the working</summary>

- In the language: b, ab, bb, aab. Not in it: ε, a, aa.
- **`(a+b)*b`**

</details>

**3.** Write a regular expression for strings that contain ab over {a, b}.

<details><summary>Show the working</summary>

- In the language: ab, aab, aba, abb. Not in it: ε, a, b.
- **`(a+b)*ab(a+b)*`**

</details>

**4.** Write a regular expression for strings that start and end with a over {a, b}.

<details><summary>Show the working</summary>

- In the language: a, aa, aaa, aba. Not in it: ε, b, ab.
- **`a + a(a+b)*a`**

</details>

**5.** Write a regular expression for strings of even length over {a, b}.

<details><summary>Show the working</summary>

- In the language: ε, aa, ab, ba. Not in it: a, b, aaa.
- **`((a+b)(a+b))*`**

</details>

**6.** Write a regular expression for strings of odd length over {a, b}.

<details><summary>Show the working</summary>

- In the language: a, b, aaa, aab. Not in it: ε, aa, ab.
- **`(a+b)((a+b)(a+b))*`**

</details>

**7.** Write a regular expression for strings with an even number of a’s over {a, b}.

<details><summary>Show the working</summary>

- In the language: ε, b, aa, bb. Not in it: a, ab, ba.
- **`(b + ab*a)*`**

</details>

**8.** Write a regular expression for strings with exactly one a over {a, b}.

<details><summary>Show the working</summary>

- In the language: a, ab, ba, abb. Not in it: ε, b, aa.
- **`b*ab*`**

</details>

**9.** Write a regular expression for strings with at least two a’s over {a, b}.

<details><summary>Show the working</summary>

- In the language: aa, aaa, aab, aba. Not in it: ε, a, b.
- **`(a+b)*a(a+b)*a(a+b)*`**

</details>

**10.** Write a regular expression for strings with at most one a over {a, b}.

<details><summary>Show the working</summary>

- In the language: ε, a, b, ab. Not in it: aa, aaa, aab.
- **`b* + b*ab*`**

</details>

**11.** Write a regular expression for strings that do not contain ab over {a, b}.

<details><summary>Show the working</summary>

- In the language: ε, a, b, aa. Not in it: ab, aab, aba.
- **`b*a*`**

</details>

**12.** Write a regular expression for strings that do not contain aa over {a, b}.

<details><summary>Show the working</summary>

- In the language: ε, a, b, ab. Not in it: aa, aaa, aab.
- **`(b + ab)*(ε + a)`**

</details>

**13.** Write a regular expression for strings whose second letter is a over {a, b}.

<details><summary>Show the working</summary>

- In the language: aa, ba, aaa, aab. Not in it: ε, a, b.
- **`(a+b)a(a+b)*`**

</details>

**14.** Write a regular expression for strings whose second letter from the end is a over {a, b}.

<details><summary>Show the working</summary>

- In the language: aa, ab, aaa, aab. Not in it: ε, a, b.
- **`(a+b)*a(a+b)`**

</details>

**15.** Write a regular expression for strings whose length is a multiple of 3 over {a, b}.

<details><summary>Show the working</summary>

- In the language: ε, aaa, aab, aba. Not in it: a, b, aa.
- **`((a+b)(a+b)(a+b))*`**

</details>

**16.** Write a regular expression for strings that end with aa or bb over {a, b}.

<details><summary>Show the working</summary>

- In the language: aa, bb, aaa, abb. Not in it: ε, a, b.
- **`(a+b)*(aa + bb)`**

</details>

**17.** Write a regular expression for strings that start and end with different letters over {a, b}.

<details><summary>Show the working</summary>

- In the language: ab, ba, aab, abb. Not in it: ε, a, b.
- **`a(a+b)*b + b(a+b)*a`**

</details>

**18.** Write a regular expression for strings of length at least 2 over {a, b}.

<details><summary>Show the working</summary>

- In the language: aa, ab, ba, bb. Not in it: ε, a, b.
- **`(a+b)(a+b)(a+b)*`**

</details>

**19.** Write a regular expression for strings of length at most 2 over {a, b}.

<details><summary>Show the working</summary>

- In the language: ε, a, b, aa. Not in it: aaa, aab, aba.
- **`(ε + a + b)(ε + a + b)`**

</details>

**20.** Write a regular expression for strings with any a’s first and then at least one b over {a, b}.

<details><summary>Show the working</summary>

- In the language: b, ab, bb, aab. Not in it: ε, a, aa.
- **`a*bb*`**

</details>

### Running a DFA

Start at the start state and follow one arrow for each letter. Only the last state matters.

**1.** A DFA starts in q0 and accepts in q0. Its moves are: q0 on 0 to q1, on 1 to q0; q1 on 0 to q1, on 1 to q1. Does it accept 10110?

<details><summary>Show the working</summary>

- q0 → q0 → q1 → q1 → q1 → q1
- It stops in q1. **Rejected**

</details>

**2.** A DFA starts in q0 and accepts in q2. Its moves are: q0 on 0 to q1, on 1 to q2; q1 on 0 to q2, on 1 to q1; q2 on 0 to q2, on 1 to q1. Does it accept 110110?

<details><summary>Show the working</summary>

- q0 → q2 → q1 → q2 → q1 → q1 → q2
- It stops in q2. **Accepted**

</details>

**3.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q0, on 1 to q1; q1 on 0 to q0, on 1 to q1. Does it accept 000100?

<details><summary>Show the working</summary>

- q0 → q0 → q0 → q0 → q1 → q0 → q0
- It stops in q0. **Rejected**

</details>

**4.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q1; q1 on 0 to q1, on 1 to q0. Does it accept 10011?

<details><summary>Show the working</summary>

- q0 → q1 → q1 → q1 → q0 → q1
- It stops in q1. **Accepted**

</details>

**5.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q0; q1 on 0 to q0, on 1 to q0. Does it accept 011101?

<details><summary>Show the working</summary>

- q0 → q1 → q0 → q0 → q0 → q1 → q0
- It stops in q0. **Rejected**

</details>

**6.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q1; q1 on 0 to q0, on 1 to q0. Does it accept 101111?

<details><summary>Show the working</summary>

- q0 → q1 → q0 → q1 → q0 → q1 → q0
- It stops in q0. **Rejected**

</details>

**7.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q0, on 1 to q1; q1 on 0 to q1, on 1 to q1. Does it accept 1011?

<details><summary>Show the working</summary>

- q0 → q1 → q1 → q1 → q1
- It stops in q1. **Accepted**

</details>

**8.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q1; q1 on 0 to q1, on 1 to q1. Does it accept 00000?

<details><summary>Show the working</summary>

- q0 → q1 → q1 → q1 → q1 → q1
- It stops in q1. **Accepted**

</details>

**9.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q0; q1 on 0 to q0, on 1 to q0. Does it accept 11011?

<details><summary>Show the working</summary>

- q0 → q0 → q0 → q1 → q0 → q0
- It stops in q0. **Rejected**

</details>

**10.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q0, on 1 to q2; q1 on 0 to q1, on 1 to q2; q2 on 0 to q1, on 1 to q1. Does it accept 11101?

<details><summary>Show the working</summary>

- q0 → q2 → q1 → q2 → q1 → q2
- It stops in q2. **Rejected**

</details>

**11.** A DFA starts in q0 and accepts in q0. Its moves are: q0 on 0 to q0, on 1 to q2; q1 on 0 to q0, on 1 to q1; q2 on 0 to q0, on 1 to q1. Does it accept 110011?

<details><summary>Show the working</summary>

- q0 → q2 → q1 → q0 → q0 → q2 → q1
- It stops in q1. **Rejected**

</details>

**12.** A DFA starts in q0 and accepts in q0. Its moves are: q0 on 0 to q1, on 1 to q0; q1 on 0 to q0, on 1 to q0. Does it accept 10010?

<details><summary>Show the working</summary>

- q0 → q0 → q1 → q0 → q0 → q1
- It stops in q1. **Rejected**

</details>

**13.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q0; q1 on 0 to q0, on 1 to q1. Does it accept 0110?

<details><summary>Show the working</summary>

- q0 → q1 → q1 → q1 → q0
- It stops in q0. **Rejected**

</details>

**14.** A DFA starts in q0 and accepts in q2. Its moves are: q0 on 0 to q2, on 1 to q1; q1 on 0 to q0, on 1 to q1; q2 on 0 to q0, on 1 to q0. Does it accept 00001?

<details><summary>Show the working</summary>

- q0 → q2 → q0 → q2 → q0 → q1
- It stops in q1. **Rejected**

</details>

**15.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q1; q1 on 0 to q1, on 1 to q1. Does it accept 00001?

<details><summary>Show the working</summary>

- q0 → q1 → q1 → q1 → q1 → q1
- It stops in q1. **Accepted**

</details>

**16.** A DFA starts in q0 and accepts in q0. Its moves are: q0 on 0 to q1, on 1 to q1; q1 on 0 to q2, on 1 to q1; q2 on 0 to q2, on 1 to q0. Does it accept 010011?

<details><summary>Show the working</summary>

- q0 → q1 → q1 → q2 → q2 → q0 → q1
- It stops in q1. **Rejected**

</details>

**17.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q1, on 1 to q0; q1 on 0 to q1, on 1 to q0. Does it accept 1110?

<details><summary>Show the working</summary>

- q0 → q0 → q0 → q0 → q1
- It stops in q1. **Accepted**

</details>

**18.** A DFA starts in q0 and accepts in q0. Its moves are: q0 on 0 to q1, on 1 to q1; q1 on 0 to q1, on 1 to q0. Does it accept 011111?

<details><summary>Show the working</summary>

- q0 → q1 → q0 → q1 → q0 → q1 → q0
- It stops in q0. **Accepted**

</details>

**19.** A DFA starts in q0 and accepts in q2. Its moves are: q0 on 0 to q0, on 1 to q1; q1 on 0 to q1, on 1 to q2; q2 on 0 to q1, on 1 to q0. Does it accept 10110?

<details><summary>Show the working</summary>

- q0 → q1 → q1 → q2 → q0 → q0
- It stops in q0. **Rejected**

</details>

**20.** A DFA starts in q0 and accepts in q1. Its moves are: q0 on 0 to q0, on 1 to q1; q1 on 0 to q0, on 1 to q1. Does it accept 0011?

<details><summary>Show the working</summary>

- q0 → q0 → q0 → q1 → q1
- It stops in q1. **Accepted**

</details>

### States in the smallest DFA

Ask what the machine must remember after reading some letters. The numbers were worked out in code.

**1.** How many states does the smallest DFA have for strings that start with a over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**2.** How many states does the smallest DFA have for strings that end with b over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **2 states**

</details>

**3.** How many states does the smallest DFA have for strings that contain ab over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**4.** How many states does the smallest DFA have for strings that start and end with a over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **4 states**

</details>

**5.** How many states does the smallest DFA have for strings of even length over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **2 states**

</details>

**6.** How many states does the smallest DFA have for strings of odd length over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **2 states**

</details>

**7.** How many states does the smallest DFA have for strings with an even number of a’s over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **2 states**

</details>

**8.** How many states does the smallest DFA have for strings with exactly one a over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**9.** How many states does the smallest DFA have for strings with at least two a’s over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**10.** How many states does the smallest DFA have for strings with at most one a over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**11.** How many states does the smallest DFA have for strings that do not contain ab over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**12.** How many states does the smallest DFA have for strings that do not contain aa over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**13.** How many states does the smallest DFA have for strings whose second letter is a over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **4 states**

</details>

**14.** How many states does the smallest DFA have for strings whose second letter from the end is a over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **4 states**

</details>

**15.** How many states does the smallest DFA have for strings whose length is a multiple of 3 over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**16.** How many states does the smallest DFA have for strings that end with aa or bb over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **5 states**

</details>

**17.** How many states does the smallest DFA have for strings that start and end with different letters over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **5 states**

</details>

**18.** How many states does the smallest DFA have for strings of length at least 2 over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

**19.** How many states does the smallest DFA have for strings of length at most 2 over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **4 states**

</details>

**20.** How many states does the smallest DFA have for strings with any a’s first and then at least one b over {a, b}?

<details><summary>Show the working</summary>

- Count the different things the machine must remember. A dead (trap) state counts too.
- **3 states**

</details>

## Remember

### Deterministic finite automaton

**Start here.** A turnstile is locked or unlocked. A coin or a push changes its state. It remembers nothing else. That is a finite automaton: *states and arrows, no other memory*.

A DFA is (Q, Σ, δ, q₀, F). From each state there is **exactly one** arrow for each symbol.

**Example:** strings over {0, 1} that end in 01.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> A
  A --> B: 0
  A --> A: 1
  B --> B: 0
  B --> C: 1
  C --> B: 0
  C --> A: 1
  C --> [*]
```

C is the accepting state (the arrow to the end mark).

**Least number of states**

| Language | States |
|---|---|
| Length divisible by n | n |
| Binary number divisible by n (n odd) | n |
| Contains a fixed string of length n | n + 1 |
| Ends with a fixed string of length n | n + 1 |
| Length exactly n | n + 2 (with a dead state) |
| Length at most n | n + 2 |
| Length at least n | n + 1 |
| n-th symbol from the **right** is 1 | **2ⁿ** (NFA: n + 1) |
| Number of a's divisible by m and b's by n | mn |

### Nondeterministic automaton

**Start here.** An NFA may have no arrow, one or several for a symbol, and may move on ε. It accepts if **some** path ends in an accepting state.

**NFA and DFA have the same power.** The *subset construction* makes each DFA state a set of NFA states. An NFA with n states gives a DFA with **at most 2ⁿ**.

**Worked example.** The NFA for "ends in 01": q₀ loops on 0 and 1; q₀ –0→ q₁; q₁ –1→ q₂.

| DFA state | 0 | 1 |
|---|---|---|
| {q₀} | {q₀, q₁} | {q₀} |
| {q₀, q₁} | {q₀, q₁} | {q₀, q₂} |
| **{q₀, q₂}** | {q₀, q₁} | {q₀} |

These are exactly A, B and C above.

**Minimise a DFA:** remove unreachable states. Separate accepting from the rest. Split a group whenever two members go to *different groups* on some symbol. Repeat. The least DFA is **unique** (apart from names). **Myhill-Nerode:** its states = the number of classes of strings that no ending can tell apart.

**Mealy and Moore** machines give output. For input of length n, Mealy gives n outputs and Moore n + 1.

### Regular expressions

| Expression | Language |
|---|---|
| a + b | a or b |
| ab | a then b |
| a* | Zero or more |
| (0 + 1)*01 | Ends in 01 |
| (0 + 1)*11(0 + 1)* | Contains 11 |
| 0*(10*10*)* | Even number of 1s |

**Laws.** ∅* = ε. (a\*)\* = a\*. (a + b)\* = (a\*b\*)\* = (a\* + b\*)\*. But (a + b)\* ≠ a\* + b\*.

**Arden's rule:** R = Q + RP has the one solution **R = QP\*** if P does not contain ε.

**Three equal descriptions**

```mermaid
flowchart LR
  R[Regular expression] <--> N[NFA] <--> D[DFA] <--> G["Regular grammar: A → aB or a"]
```

Right-linear *or* left-linear grammars are regular. A **mixture** of both may not be.

### Closure and decisions

Regular languages are **closed** under union, intersection, complement, difference, concatenation, star, reversal, homomorphism. **Not** under infinite union, and a *subset* of a regular language need not be regular.

- Every **finite** language is regular.
- **Decidable:** membership, emptiness, finiteness, equivalence.
- Complement: exchange accepting and other states of a **DFA** (not of an NFA).

### Pumping lemma

**Start here.** A DFA with p states that reads p symbols must visit some state twice. That loop can run any number of times.

> If L is regular there is a p such that each w in L with ∣w∣ ≥ p can be cut as w = xyz with ∣xy∣ ≤ p, ∣y∣ ≥ 1 and xyⁱz in L for all i ≥ 0.

**Worked example: aⁿbⁿ is not regular.** Suppose it is, with p. Take aᵖbᵖ. Since ∣xy∣ ≤ p, y has only a's. Then xy²z has more a's than b's: contradiction.

| Regular | Not regular |
|---|---|
| aⁿbᵐ | aⁿbⁿ |
| Equal numbers of 01 and 10 | Equal numbers of 0s and 1s |
| (aa)ⁿ | aⁿ with n prime, or n a square |
| w x wᴿ over {a, b} with w, x of length ≥ 1 | w wᴿ, ww |

(In the last regular case, choose ∣w∣ = 1: it only says that the first and last letters are equal.)

**Trap.** The lemma can only show that a language is **not** regular. Some non-regular languages also satisfy it.

## Recall

**How many states has the least DFA for "the third symbol from the right is 1"?**

**8**.

---

**Is the language {aⁿ : n is divisible by 3 or 5} regular?**

**Yes**, a union of two regular languages.

---

**How many strings are in the language of (a + ε)(b + ε)?**

**4**: ε, a, b, ab.
