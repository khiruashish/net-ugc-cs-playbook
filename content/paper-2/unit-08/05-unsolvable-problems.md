# Unsolvable problems

Questions no program can always answer: halting problem, decidability, Chomsky hierarchy

## Start

### The idea in one minute

A friend claims to own a program that tells of any program whether it will stop. Feed it a program that does the opposite of its prediction. The claim falls apart. Some problems have no solution.

### Words you need first

| Word | Meaning |
|---|---|
| **Unsolvable (undecidable)** | no program can always answer |
| **Reduction** | using one problem to solve another |
| **Instance** | one case of a problem |
| **Intractable** | solvable but far too slow |

### The whole picture

```mermaid
flowchart TD
R["All problems"]
R --> A0["Easy - P"]
R --> A1["Slow - intractable"]
R --> A2["Impossible - undecidable"]
```

### Unsolvable problems: the basics

No algorithm gives the right yes or no for every input. For single inputs we may still know the answer.

**Where it is used**

- **Tools give partial answers:** "yes", "no" or "do not know"

### Halting problem

"Does program P stop with input x?" Turing proved in 1936 that no general method exists.

**Where it is used**

- So no tool can find every endless loop

### Post correspondence problem: the basics

Dominoes with a top and a bottom text. Can you put some in a row so that both texts are equal?

**Example:** (a, ab) and (ba, a): together aba over aba.

**Where it is used**

- Used to prove that other problems are unsolvable

### Unsolvable problems for context-free languages

Is a grammar ambiguous? Do two grammars make the same language? Do they share a string? Does one make every string? None can be decided.

**Advantages**

- **Decidable:** is the language empty, is it finite, is this string in it?

### Measuring and classifying complexity

Count steps or cells: P, NP, PSPACE, EXPTIME.

**Where it is used**

- Comparing problems, not programs

### Tractable and intractable problems

Tractable: polynomial time. Intractable: solvable, but the time explodes.

**Example:** 2ⁿ steps with n = 100 would outlast the age of the universe.

**Disadvantages and limits**

- A polynomial such as n¹⁰⁰ is tractable by definition but useless in practice

> **Common mistake:** Intractable is not undecidable.

## Lesson

### First walk-through

Some questions can never be answered by any program for all inputs. They are **undecidable**.

**Halting problem:** given a program and its input, will it stop or run forever? No program can always tell.

**Worked example.** Why: suppose H always answers correctly. Build D: if H says "D stops", then D runs forever; if H says "D runs forever", then D stops. Whatever H says about D is wrong. So H cannot exist.

**Reduction:** if a solution to B would also solve the halting problem, then B is undecidable too.

**Rice's theorem:** every non-trivial question about the **language** of a Turing machine is undecidable. For example, "does it accept anything at all?".

**What can be decided?**

- **Regular languages:** membership, emptiness, finiteness, equality: all decidable.
- **Context-free:** membership, emptiness, finiteness: decidable. Equality, ambiguity, "does it make every string?": undecidable.
- **Context-sensitive:** membership decidable; emptiness undecidable.
- **RE:** membership, emptiness and equality: all undecidable.

**Post correspondence problem (PCP):** given dominoes with a top and a bottom word, can you line them up so that both rows read the same? Undecidable.

**Chomsky hierarchy:** regular ⊂ context-free ⊂ context-sensitive ⊂ recursively enumerable. Recursive languages sit between the last two.

**Exam tip.** The halting problem is RE but not recursive. Its complement is not even RE.

**Quick check.** Can a program check whether any two DFAs accept the same language?

<details>
<summary>Show the answer</summary>

Yes. That is decidable.

</details>

### The halting problem as a story

Suppose a perfect checker H tells for any program whether it stops. Write a program D that takes a program P, asks H about P running on itself, and does the **opposite**. Now run D on D. If H says "stops", D runs for ever. If H says "runs for ever", D stops. H is wrong either way. So H cannot exist.

```mermaid
flowchart TD
  D["Run D on itself"] --> H{"Checker H: does D stop?"}
  H -->|"says: stops"| L["D loops: H is wrong"]
  H -->|"says: loops"| S["D stops: H is wrong"]
```

You can still prove for many particular programs that they stop. What is impossible is one method for **all**.

### Proving a problem undecidable by reduction

**Does program P ever print "hello"?** Suppose a checker C could tell. Take any program M with input w. Build P: run M on w silently, then print "hello". P prints it exactly when M stops. So C would solve the halting problem. Impossible, so C does not exist.

```mermaid
flowchart TD
  M["Any program M and input w"] --> P["Build P: run M on w, then print hello"]
  P --> C["Checker C: does P print hello?"]
  C -->|Yes| Y["M stops on w"]
  C -->|No| N["M runs for ever"]
```

*If C existed, this chart would solve the halting problem.*

**Direction:** halting → new problem.

### Post correspondence problem, worked

| Domino | 1 | 2 | 3 |
|---|---|---|---|
| Top | a | ab | bba |
| Bottom | baa | aa | bb |

Order 3, 2, 3, 1: top = bba ab bba a = bbaabbbaa. Bottom = bb aa bb baa = bbaabbbaa. They match.

One solution is easy to check, but no method can always tell whether a solution exists. With an alphabet of a single letter it is decidable.

### What is decidable? A table

![Language classes inside each other: regular, context-free, context-sensitive, recursive, recursively enumerable](/assets/diagrams/language-classes.svg)

| Question | Regular | CFL | CSL | RE |
|---|---|---|---|---|
| Is w in L? | Yes | Yes | Yes | No |
| Is L empty? | Yes | Yes | No | No |
| Is L finite? | Yes | Yes | No | No |
| Is L everything (Σ\*)? | Yes | No | No | No |
| Are two equal? | Yes | No | No | No |
| Is the grammar ambiguous? | Yes | No | No | No |

"No" means undecidable.

### Measuring complexity: tractable and intractable

**Tractable:** solvable in polynomial time, such as n³. **Intractable:** needs more, such as 2ⁿ.

**Worked example.** With a billion steps a second and n = 60: n³ takes about 0.0002 seconds. 2ⁿ takes about 36 years.

| Class | Means |
|---|---|
| P | Polynomial time |
| NP | Polynomial time with lucky guesses; answers checked quickly |
| PSPACE | Polynomial memory |
| EXPTIME | Exponential time |

P ⊆ NP ⊆ PSPACE ⊆ EXPTIME, and P ≠ EXPTIME is proved. **Savitch:** non-determinism saves little memory, so NPSPACE = PSPACE.

## Examples

### Decidable or not?

For machines with less power, more questions can be decided.

**1.** Does a given DFA accept a given string?

<details><summary>Show the working</summary>

- Run it. It stops after the last letter.
- **Decidable**

</details>

**2.** Is the language of a given DFA empty?

<details><summary>Show the working</summary>

- See if a final state can be reached.
- **Decidable**

</details>

**3.** Do two given DFAs accept the same language?

<details><summary>Show the working</summary>

- Make both smallest and compare them.
- **Decidable**

</details>

**4.** Does a given context-free grammar make a given string?

<details><summary>Show the working</summary>

- The CYK method answers it.
- **Decidable**

</details>

**5.** Is the language of a given context-free grammar empty?

<details><summary>Show the working</summary>

- Mark the symbols that can give a string of terminals.
- **Decidable**

</details>

**6.** Is the language of a given context-free grammar finite?

<details><summary>Show the working</summary>

- Look for a loop among useful symbols.
- **Decidable**

</details>

**7.** Is a given context-free grammar ambiguous?

<details><summary>Show the working</summary>

- No method works for all grammars.
- **Undecidable**

</details>

**8.** Do two given context-free grammars make the same language?

<details><summary>Show the working</summary>

- This is true even though emptiness is decidable.
- **Undecidable**

</details>

**9.** Does a context-free grammar make all strings over its alphabet?

<details><summary>Show the working</summary>

- This is the universality question.
- **Undecidable**

</details>

**10.** Does a given Turing machine stop on a given input?

<details><summary>Show the working</summary>

- You can run it and say yes if it stops, but you may wait for ever.
- **Undecidable, but recursively enumerable**

</details>

**11.** Does a given Turing machine never stop on a given input?

<details><summary>Show the working</summary>

- It is the complement of the halting problem.
- **Not even recursively enumerable**

</details>

**12.** Does a given Turing machine accept the empty string?

<details><summary>Show the working</summary>

- By Rice’s theorem.
- **Undecidable**

</details>

**13.** Is the language of a given Turing machine regular?

<details><summary>Show the working</summary>

- By Rice’s theorem: it is a property of the language.
- **Undecidable**

</details>

**14.** Does a given Turing machine have more than 5 states?

<details><summary>Show the working</summary>

- Count them. It is about the machine, not its language.
- **Decidable**

</details>

**15.** Does a given Turing machine stop on this input within 100 steps?

<details><summary>Show the working</summary>

- Run it for 100 steps and look.
- **Decidable**

</details>

**16.** Does a given linear bounded automaton accept a given string?

<details><summary>Show the working</summary>

- It has only a finite number of configurations.
- **Decidable**

</details>

**17.** Is the language of a given linear bounded automaton empty?

<details><summary>Show the working</summary>

- Acceptance can be decided, but emptiness cannot.
- **Undecidable**

</details>

**18.** The Post correspondence problem with two or more letters.

<details><summary>Show the working</summary>

- There is no general method to find a match.
- **Undecidable**

</details>

**19.** L and its complement are both recursively enumerable. What is L?

<details><summary>Show the working</summary>

- Run both machines together. One of them must stop.
- **Recursive (decidable)**

</details>

**20.** L is undecidable and L reduces to M. What is M?

<details><summary>Show the working</summary>

- If M were decidable, L would be too.
- **Undecidable**

</details>

## Remember

### The halting problem

**Start here.** Could a program H look at any program and input and say, always correctly, "it stops" or "it runs for ever"? No.

**Proof.** Suppose H exists. Write:

```text
D(program p):
    if H(p, p) says "stops": loop for ever
    else: stop
```

Run D(D). If H says that it stops, it loops. If H says that it loops, it stops. H is wrong in either case, so H cannot exist. It is Russell's paradox again.

Halting is **RE**: just run the program, and say yes if it stops.

### Reductions

If you could solve B, you could solve A. But A is unsolvable, so B is too. This is **A ≤ B**.

- A ≤ B and A undecidable → B undecidable.
- A ≤ B and B decidable → A decidable.

**Rice's theorem:** every *non-trivial* property of the **language** of a Turing machine is undecidable. "Does it accept ε?" "Is its language finite?" are undecidable. "Has it more than 5 states?" is about the *machine*, so it is decidable.

#### Post correspondence problem

Dominoes have a top and a bottom string. Can you lay a row (repeats allowed) so that the top reads like the bottom?

| Domino | 1 | 2 | 3 |
|---|---|---|---|
| Top | a | ab | bba |
| Bottom | baa | aa | bb |

The row 3, 2, 3, 1 gives top **bba·ab·bba·a** and bottom **bb·aa·bb·baa**: both are bbaabbbaa. So it has a solution. In general the question is **undecidable** (with a one-letter alphabet it is decidable).

### Decidability table

| Question | Regular | CFL | Context-sensitive | Recursive | RE |
|---|---|---|---|---|---|
| w in L? | Yes | Yes | Yes | Yes | **No** |
| L empty? | Yes | Yes | No | No | No |
| L finite? | Yes | Yes | No | No | No |
| L = Σ*? | Yes | No | No | No | No |
| L₁ = L₂? | Yes | **No** | No | No | No |

(Yes = decidable. For *deterministic* CFLs equality is decidable.)

### Complexity

Decidable problems still differ in cost. Time and space are measured on a Turing machine.

- **Tractable:** polynomial time (P). **Intractable:** no polynomial method exists, or none is known.
- P ⊆ NP ⊆ PSPACE ⊆ EXPTIME, and P ≠ EXPTIME is proved.
- **Savitch:** NPSPACE = PSPACE.

P, NP and reductions are explained in [Unit 7](/content/paper-2/unit-07/08-complexity-theory.md).

**Expert note.** *Busy beaver:* the greatest number of steps of a halting n-state machine grows faster than any computable function. If it were computable, halting could be decided.

## Recall

**L and its complement are both RE. What is L?**

**Recursive**.

---

**Is "does program P have a line that is never executed?" decidable?**

**No**, in general.

---

**A ≤ B, and A is decidable. What do we know about B?**

**Nothing**.
