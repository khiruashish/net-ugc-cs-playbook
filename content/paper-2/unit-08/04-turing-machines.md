# Turing machines

The simplest model of a full computer, and context-sensitive languages

## Start

### The idea in one minute

Give a person endless paper, a pencil, an eraser and a list of rules. Everything a computer can calculate, this person can do too, only slowly. That is a Turing machine.

### Words you need first

| Word | Meaning |
|---|---|
| **Tape** | endless line of cells |
| **Head** | reads and writes one cell |
| **Halt** | stop |
| **Recursive** | always stops with an answer |
| **Recursively enumerable** | stops for yes, may run for ever for no |

### The whole picture

```mermaid
flowchart LR
T[Tape: a a b b _] --- H[Head reads one cell]
H --> R[Rule table]
R --> W[Write, move left or right, change state]
W --> H
```

### Standard Turing machine

One tape, one head. A rule says: in this state, with this symbol, write, move, change the state.

**Advantages**

- Simple but as strong as any computer

**Disadvantages and limits**

- Far too slow for real use; it is for thinking

### Variations

Several tapes, two-way tape, several heads, non-deterministic. All accept the same languages and differ only in speed.

**Advantages**

- Several tapes make machines easier to design and quicker

**Disadvantages and limits**

- They add no new power

### Universal Turing machine

One machine that reads the description of another and does its work.

**Picture it:** A phone that becomes a camera, a map or a game, depending on the app.

**Where it is used**

- The idea behind the stored-program computer

### Church-Turing thesis

Everything that can be calculated by clear steps can be calculated by a Turing machine.

**Where it is used**

- Lets us say "no computer can do this"

> **Common mistake:** It is a thesis and not a theorem: "clear steps" has no formal definition to prove it from.

### Recursive and recursively enumerable languages

Recursive: always an answer. Recursively enumerable: the yes comes, but for no you may wait for ever.

**Picture it:** Waiting for a friend who may never come: how long do you wait?

**Where it is used**

- If a language and its complement are both recursively enumerable, both are recursive

### Context-sensitive languages

Rules may not make a string shorter. The machine is a linear bounded automaton: a tape only as long as the input.

**Example:** aⁿbⁿcⁿ.

**Advantages**

- Can match three groups

**Disadvantages and limits**

- Recognising them can be very slow

### Unrestricted grammars and the Chomsky hierarchy

Type 0: any rule. Type 1: context-sensitive. Type 2: context-free. Type 3: regular. Each is inside the one before.

```mermaid
flowchart LR
subgraph T0[Type 0: unrestricted]
subgraph T1[Type 1: context-sensitive]
subgraph T2[Type 2: context-free]
R[Type 3: regular]
end
end
end
```

**Where it is used**

- Choosing the weakest machine that is enough

### Constructing a simple machine

For aⁿbⁿ: cross out one a, go right, cross out one b, go back, repeat. If all are crossed out together, accept.

**Disadvantages and limits**

- Even easy tasks need many small steps

## Lesson

### First walk-through

A **Turing machine (TM)** is the simplest model of a full computer. It has an endless **tape** of cells, a **head** that reads, writes and moves left or right, and a set of states. Imagine a person with a very long paper strip, a pencil, an eraser and a small rule book.

Each rule says: in this state, seeing this symbol → write this, move this way, go to that state.

**Worked example.** Check aⁿbⁿ: mark the first a as X, go right to the first b and mark it Y, come back, repeat. If all are marked together, accept.

**Results:** the machine may **accept**, **reject**, or **run forever**.

- **Recursive (decidable) language:** some TM always stops with yes or no.
- **Recursively enumerable (RE):** some TM says yes for members, but may run forever for the others.

**Church-Turing thesis:** anything that can be worked out by a step-by-step method can be done by a Turing machine.

**Same power as the basic TM:** many tapes, many heads, non-deterministic, two-way endless tape. They may be faster, but cannot solve more. A PDA with **two stacks** is also equal to a TM.

**Universal Turing machine:** reads the description of another machine and copies its behaviour. This is the idea behind stored programs.

**Context-sensitive languages** are accepted by a **linear bounded automaton**: a TM that may use only the space of its input. aⁿbⁿcⁿ is one. In its grammar rules, the right side is never shorter than the left.

**Exam tip.** If a language and its complement are both RE, then the language is recursive.

**Quick check.** Is every recursive language also RE?

<details>
<summary>Show the answer</summary>

Yes. The reverse is not true.

</details>

### A Turing machine at work

Add 1 to a binary number: go to the right end, then change 1s to 0 while moving left; when you meet 0 or a blank, write 1 and stop.

![Turing machine adding 1 to 1011: the tape and head after each step](/assets/diagrams/turing-machine-tape.svg)

**Worked example.** 1011: last 1 → 0, next 1 → 0, then 0 → 1. Result 1100. (11 + 1 = 12.)

| State | Read | Write | Move | Next |
|---|---|---|---|---|
| right | 0 or 1 | same | R | right |
| right | blank | blank | L | carry |
| carry | 1 | 0 | L | carry |
| carry | 0 or blank | 1 | stay | done |

### Variations of the Turing machine

Many tapes, many heads, a two-way endless tape, a two-dimensional tape, a "stay" move, non-determinism: all have **the same power**. They differ only in speed. A many-tape machine with t steps can be copied on one tape in about t² steps. Copying a non-deterministic one may take exponential time.

**Weaker:** read-only head (only regular languages), tape limited to the input (**LBA**).

### Turing machines with several tapes

With k tapes, δ takes the state and **k** symbols, and gives a new state, k symbols and k moves: δ : Q × Γᵏ → Q × Γᵏ × {L, R, S}ᵏ.

It is **not stronger** than one tape, only quicker: one tape needs about the square of the time.

**Turing machine for aⁿbⁿ:** mark an a as X → go right, mark a b as Y → go back → repeat → at the end only X and Y are left.

### Models of computation and the Church-Turing thesis

Lambda calculus, recursive functions, Post systems, two-stack machines, counter machines with two counters, and your laptop with endless memory can all compute the same things. This is why we believe the **Church-Turing thesis**. It is a thesis and not a theorem, because "step-by-step method" is not a mathematical term.

### The universal Turing machine

Write a machine's table as a string of 0s and 1s and put it on the tape with the input. A **universal** machine reads both and acts as that machine. So one machine can run all programs, as your phone does.

### Recursive and recursively enumerable, compared

```mermaid
flowchart TD
  W["Is w in L?"] --> R["Recursive: always stops with yes or no"]
  W --> E["RE: stops with yes, may run for ever on no"]
```

| | Recursive | RE |
|---|---|---|
| Machine on "yes" | Stops | Stops |
| Machine on "no" | Stops | May run for ever |
| Complement | Recursive | RE only if the language is recursive |
| Union, intersection | Closed | Closed |
| Also called | Decidable | Semi-decidable |

**Useful facts:** if L and its complement are both RE, both are recursive: run the two machines side by side. An **enumerator** is a machine that prints all strings of an RE language.

### Grammars and the Chomsky hierarchy

| Type | Rules | Machine | Example |
|---|---|---|---|
| 0 Unrestricted | Any α → β | Turing machine | Halting language |
| 1 Context-sensitive | Right side not shorter | LBA | aⁿbⁿcⁿ |
| 2 Context-free | One variable on the left | PDA | aⁿbⁿ |
| 3 Regular | Variable at one end | DFA | a\*b\* |

Every type is properly inside the one above it (leaving aside the empty string for type 1).

### Machines compared by power

```mermaid
flowchart TD
  N0["Finite automaton: regular"] --> N1
  N1["Pushdown automaton: context-free"] --> N2
  N2["Linear bounded automaton: context-sensitive"] --> N3
  N3["Turing machine: recursively enumerable"]
```

| Machine | Does non-determinism add power? |
|---|---|
| Finite automaton | No |
| Pushdown automaton | **Yes** |
| Linear bounded automaton | Not known |
| Turing machine | No |

**Adding memory:** finite automaton + 1 stack = PDA. + 2 stacks = Turing machine. + 3 or more stacks: still a Turing machine. A finite automaton with one **queue** is also as strong as a Turing machine.

**Counting languages:** RE languages are countable. **Non-RE** languages are uncountable.

### Primitive recursion and Ackermann's function

Start with zero, "add one" and "pick an input", and combine them by composition and by **primitive recursion**:

```text
add(x, 0) = x          add(x, y + 1) = add(x, y) + 1
mul(x, 0) = 0          mul(x, y + 1) = mul(x, y) + x
```

In the same way pred gives subtraction, and mul gives powers. All of them stop for certain.

**Ackermann's function** always stops too, but grows too fast to be primitive recursive. So: primitive recursive ⊂ total recursive ⊂ partial recursive (= Turing machines).

**One step of a Turing machine:** read → write → move → change state. **Families, small to large:** regular, context-free, Turing-decidable, Turing-acceptable (RE).

## Examples

### Running a Turing machine

The state in brackets stands just before the letter that is being read. Each rule says: state, letter read → new state, letter written, move. ␣ is a blank.

**1.** A Turing machine starts in q0 on the first letter of 1, and qf is the final state. Its rules are: q0, 1 → q0, 1, R; q0, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]1 ⊢ 1[q0]␣ ⊢ 11[qf]␣
- It adds one 1 at the end.
- **Accepted** after 2 steps, tape: 11

</details>

**2.** A Turing machine starts in q0 on the first letter of 1011, and qf is the final state. Its rules are: q0, 0 → q0, 0, R; q0, 1 → q0, 1, R; q0, blank → q1, blank, L; q1, 1 → q1, 0, L; q1, 0 → qf, 1, R; q1, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]1011 ⊢ 1[q0]011 ⊢ 10[q0]11 ⊢ 101[q0]1 ⊢ 1011[q0]␣ ⊢ 101[q1]1 ⊢ 10[q1]10 ⊢ 1[q1]000 ⊢ 11[qf]00
- It adds 1 to a binary number.
- **Accepted** after 8 steps, tape: 1100

</details>

**3.** A Turing machine starts in q0 on the first letter of 10, and qf is the final state. Its rules are: q0, 0 → q0, 1, R; q0, 1 → q0, 0, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]10 ⊢ 0[q0]0 ⊢ 01[q0]␣ ⊢ 01␣[qf]␣
- It turns over every bit.
- **Accepted** after 3 steps, tape: 01

</details>

**4.** A Turing machine starts in q0 on the first letter of 11111, and qf is the final state. Its rules are: q0, 1 → q1, 1, R; q1, 1 → q0, 1, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]11111 ⊢ 1[q1]1111 ⊢ 11[q0]111 ⊢ 111[q1]11 ⊢ 1111[q0]1 ⊢ 11111[q1]␣
- It accepts an even number of 1s.
- **Rejected: there is no rule, so it stops in q1** after 5 steps, tape: 11111

</details>

**5.** A Turing machine starts in q0 on the first letter of 11001, and qf is the final state. Its rules are: q0, 0 → q0, 1, R; q0, 1 → q0, 0, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]11001 ⊢ 0[q0]1001 ⊢ 00[q0]001 ⊢ 001[q0]01 ⊢ 0011[q0]1 ⊢ 00110[q0]␣ ⊢ 00110␣[qf]␣
- It turns over every bit.
- **Accepted** after 6 steps, tape: 00110

</details>

**6.** A Turing machine starts in q0 on the first letter of 11, and qf is the final state. Its rules are: q0, 1 → q0, 1, R; q0, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]11 ⊢ 1[q0]1 ⊢ 11[q0]␣ ⊢ 111[qf]␣
- It adds one 1 at the end.
- **Accepted** after 3 steps, tape: 111

</details>

**7.** A Turing machine starts in q0 on the first letter of 111111, and qf is the final state. Its rules are: q0, 1 → q1, 1, R; q1, 1 → q0, 1, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]111111 ⊢ 1[q1]11111 ⊢ 11[q0]1111 ⊢ 111[q1]111 ⊢ 1111[q0]11 ⊢ 11111[q1]1 ⊢ 111111[q0]␣ ⊢ 111111␣[qf]␣
- It accepts an even number of 1s.
- **Accepted** after 7 steps, tape: 111111

</details>

**8.** A Turing machine starts in q0 on the first letter of 1001, and qf is the final state. Its rules are: q0, 0 → q0, 0, R; q0, 1 → q0, 1, R; q0, blank → q1, blank, L; q1, 1 → q1, 0, L; q1, 0 → qf, 1, R; q1, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]1001 ⊢ 1[q0]001 ⊢ 10[q0]01 ⊢ 100[q0]1 ⊢ 1001[q0]␣ ⊢ 100[q1]1 ⊢ 10[q1]00 ⊢ 101[qf]0
- It adds 1 to a binary number.
- **Accepted** after 7 steps, tape: 1010

</details>

**9.** A Turing machine starts in q0 on the first letter of 10001, and qf is the final state. Its rules are: q0, 0 → q0, 1, R; q0, 1 → q0, 0, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]10001 ⊢ 0[q0]0001 ⊢ 01[q0]001 ⊢ 011[q0]01 ⊢ 0111[q0]1 ⊢ 01110[q0]␣ ⊢ 01110␣[qf]␣
- It turns over every bit.
- **Accepted** after 6 steps, tape: 01110

</details>

**10.** A Turing machine starts in q0 on the first letter of 111, and qf is the final state. Its rules are: q0, 1 → q0, 1, R; q0, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]111 ⊢ 1[q0]11 ⊢ 11[q0]1 ⊢ 111[q0]␣ ⊢ 1111[qf]␣
- It adds one 1 at the end.
- **Accepted** after 4 steps, tape: 1111

</details>

**11.** A Turing machine starts in q0 on the first letter of 1111, and qf is the final state. Its rules are: q0, 1 → q0, 1, R; q0, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]1111 ⊢ 1[q0]111 ⊢ 11[q0]11 ⊢ 111[q0]1 ⊢ 1111[q0]␣ ⊢ 11111[qf]␣
- It adds one 1 at the end.
- **Accepted** after 5 steps, tape: 11111

</details>

**12.** A Turing machine starts in q0 on the first letter of 110, and qf is the final state. Its rules are: q0, 0 → q0, 0, R; q0, 1 → q0, 1, R; q0, blank → q1, blank, L; q1, 1 → q1, 0, L; q1, 0 → qf, 1, R; q1, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]110 ⊢ 1[q0]10 ⊢ 11[q0]0 ⊢ 110[q0]␣ ⊢ 11[q1]0 ⊢ 111[qf]␣
- It adds 1 to a binary number.
- **Accepted** after 5 steps, tape: 111

</details>

**13.** A Turing machine starts in q0 on the first letter of 101, and qf is the final state. Its rules are: q0, 0 → q0, 1, R; q0, 1 → q0, 0, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]101 ⊢ 0[q0]01 ⊢ 01[q0]1 ⊢ 010[q0]␣ ⊢ 010␣[qf]␣
- It turns over every bit.
- **Accepted** after 4 steps, tape: 010

</details>

**14.** A Turing machine starts in q0 on the first letter of 1, and qf is the final state. Its rules are: q0, 1 → q1, 1, R; q1, 1 → q0, 1, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]1 ⊢ 1[q1]␣
- It accepts an even number of 1s.
- **Rejected: there is no rule, so it stops in q1** after 1 steps, tape: 1

</details>

**15.** A Turing machine starts in q0 on the first letter of 1110, and qf is the final state. Its rules are: q0, 0 → q0, 0, R; q0, 1 → q0, 1, R; q0, blank → q1, blank, L; q1, 1 → q1, 0, L; q1, 0 → qf, 1, R; q1, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]1110 ⊢ 1[q0]110 ⊢ 11[q0]10 ⊢ 111[q0]0 ⊢ 1110[q0]␣ ⊢ 111[q1]0 ⊢ 1111[qf]␣
- It adds 1 to a binary number.
- **Accepted** after 6 steps, tape: 1111

</details>

**16.** A Turing machine starts in q0 on the first letter of 111, and qf is the final state. Its rules are: q0, 0 → q0, 1, R; q0, 1 → q0, 0, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]111 ⊢ 0[q0]11 ⊢ 00[q0]1 ⊢ 000[q0]␣ ⊢ 000␣[qf]␣
- It turns over every bit.
- **Accepted** after 4 steps, tape: 000

</details>

**17.** A Turing machine starts in q0 on the first letter of 1010, and qf is the final state. Its rules are: q0, 0 → q0, 1, R; q0, 1 → q0, 0, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]1010 ⊢ 0[q0]010 ⊢ 01[q0]10 ⊢ 010[q0]0 ⊢ 0101[q0]␣ ⊢ 0101␣[qf]␣
- It turns over every bit.
- **Accepted** after 5 steps, tape: 0101

</details>

**18.** A Turing machine starts in q0 on the first letter of 111, and qf is the final state. Its rules are: q0, 1 → q1, 1, R; q1, 1 → q0, 1, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]111 ⊢ 1[q1]11 ⊢ 11[q0]1 ⊢ 111[q1]␣
- It accepts an even number of 1s.
- **Rejected: there is no rule, so it stops in q1** after 3 steps, tape: 111

</details>

**19.** A Turing machine starts in q0 on the first letter of 11110, and qf is the final state. Its rules are: q0, 0 → q0, 1, R; q0, 1 → q0, 0, R; q0, blank → qf, blank, R. What happens?

<details><summary>Show the working</summary>

- [q0]11110 ⊢ 0[q0]1110 ⊢ 00[q0]110 ⊢ 000[q0]10 ⊢ 0000[q0]0 ⊢ 00001[q0]␣ ⊢ 00001␣[qf]␣
- It turns over every bit.
- **Accepted** after 6 steps, tape: 00001

</details>

**20.** A Turing machine starts in q0 on the first letter of 1100, and qf is the final state. Its rules are: q0, 0 → q0, 0, R; q0, 1 → q0, 1, R; q0, blank → q1, blank, L; q1, 1 → q1, 0, L; q1, 0 → qf, 1, R; q1, blank → qf, 1, R. What happens?

<details><summary>Show the working</summary>

- [q0]1100 ⊢ 1[q0]100 ⊢ 11[q0]00 ⊢ 110[q0]0 ⊢ 1100[q0]␣ ⊢ 110[q1]0 ⊢ 1101[qf]␣
- It adds 1 to a binary number.
- **Accepted** after 6 steps, tape: 1101

</details>

## Remember

### Turing machine

**Start here.** Imagine a clerk with an endless paper strip. He looks at one square, may change it, moves one step left or right, and remembers which rule he is using. This simple clerk can do everything that any computer can.

δ(q, X) = (p, Y, L or R): in state q reading X, write Y, move, go to state p.

**Three results:** accept, reject, or run for ever.

#### Machine for aⁿbⁿ

Mark one a, go right and mark one b, come back, repeat.

| State | a | b | X | Y | Blank |
|---|---|---|---|---|---|
| q₀ | X, R, q₁ | – | – | Y, R, q₃ | – |
| q₁ | a, R, q₁ | Y, L, q₂ | – | Y, R, q₁ | – |
| q₂ | a, L, q₂ | – | X, R, q₀ | Y, L, q₂ | – |
| q₃ | – | – | – | Y, R, q₃ | **accept** |

On aabb the tape becomes: Xabb → XaYb → XXYb → **XXYY**, accept. It takes O(n²) steps.

**Variations with equal power:** many tapes, two-way tape, many heads, nondeterminism, stay move, two stacks, a queue. They change only the *speed*: k tapes cost at most a square; nondeterminism seems to cost an exponential.

**Less power:** a machine that cannot write = DFA. A tape limited to the input = *linear bounded automaton*.

**Universal machine:** reads the *description* of a machine M and an input w, and imitates M. It is the idea of the stored program, as the JVM reads bytecode.

**Church-Turing thesis:** whatever can be computed by any clear step-by-step method can be computed by a Turing machine. It is a *thesis*, not a theorem, because "clear method" has no formal definition.

### Two kinds of languages

| | Recursive (decidable) | Recursively enumerable (RE) |
|---|---|---|
| For w in L | Halts and accepts | Halts and accepts |
| For w not in L | Halts and rejects | Rejects **or runs for ever** |

> L is recursive **if and only if** both L and its complement are RE.

| Closed under | Recursive | RE |
|---|---|---|
| Union, intersection | Yes | Yes |
| Complement | **Yes** | **No** |

If L is RE but not recursive, its complement is **not** RE.

### Chomsky hierarchy

| Type | Language | Grammar | Machine |
|---|---|---|---|
| 0 | RE | Unrestricted | Turing machine |
| 1 | Context-sensitive | αAβ → αγβ, never shorter | Linear bounded automaton |
| 2 | Context-free | A → γ | NPDA |
| 3 | Regular | A → aB, A → a | Finite automaton |

```mermaid
flowchart LR
  R[Regular] --> D[Deterministic CFL] --> C[CFL] --> S[Context-sensitive] --> E[Recursive] --> RE[RE] --> A[All languages]
```

Each is a *proper* part of the next. Examples: aⁿbⁿcⁿ is context-sensitive; the halting problem is RE but not recursive.

## Recall

**Which machine accepts context-sensitive languages?**

**Linear bounded automaton**.
