# Theory of Computation and Compilers

### Syllabus checklist

- [ ] Formal languages, Chomsky hierarchy, non-computational problems, diagonal argument, Russell's paradox
- [ ] Regular languages: DFA, NFA, regular expressions, pumping lemma, closure, minimisation
- [ ] Context-free languages: PDA, CFG, normal forms, ambiguity, parse trees, pumping lemma
- [ ] Turing machines: variants, Church-Turing thesis, universal TM, unrestricted grammars
- [ ] Unsolvable problems: halting problem, PCP, Rice's theorem, decidability
- [ ] Compilers: lexical analysis, top-down and bottom-up parsing, LL, LR, SLR, LALR
- [ ] Semantic analysis: attribute grammars, SDT; run-time systems: storage, activation records
- [ ] Intermediate code: three-address code, DAG; code generation and optimisation: loops, local and global, register allocation
- [ ] Further topics named in the official syllabus (section 2.10)

Compared with the official UGC NET syllabus PDF (code 87) on 26 December 2026.

### Concept notes

#### Languages and hierarchy

An **alphabet** Σ is a finite set of symbols. A **language** is any set of strings over Σ. Σ* is countable; the set of *all* languages over Σ is **uncountable** (diagonal argument). Since Turing machines are countable, some languages have no machine.

| Type | Grammar | Language | Machine | Rule form |
|---|---|---|---|---|
| 0 | Unrestricted | Recursively enumerable | Turing machine | α → β |
| 1 | Context-sensitive | CSL | Linear bounded automaton | \|α\| ≤ \|β\| |
| 2 | Context-free | CFL | Pushdown automaton | A → α |
| 3 | Regular | Regular | Finite automaton | A → aB or A → a |

Regular ⊂ DCFL ⊂ CFL ⊂ CSL ⊂ recursive ⊂ RE.

**Typical members**

| Language | Class |
|---|---|
| Strings with an even number of a's | Regular |
| aⁿbⁿ; wcwᴿ | DCFL |
| wwᴿ | CFL, not deterministic |
| aⁿbⁿcⁿ; ww | CSL, not CFL |
| Halting set | RE, not recursive |

#### Finite automata

DFA = (Q, Σ, δ, q₀, F). DFA, NFA and ε-NFA accept the same class. An NFA with n states may need up to **2ⁿ** DFA states.

- "Length divisible by k" or "number mod k": k states.
- "Contains a given substring of length n": n + 1 states. "Ends with a string of length n": n + 1 states.
- "The n-th symbol **from the end** is 1": NFA n + 1 states, DFA **2ⁿ**.
- **Myhill-Nerode:** the number of equivalence classes equals the number of states in the minimal DFA; infinite means not regular.

**Moore:** output depends on state; input length n gives n + 1 outputs. **Mealy:** output depends on state and input; gives n outputs.

**Regular expression identities:** `(a + b)* = (a*b*)* = (a* + b*)*`; `∅* = ε`; `r∅ = ∅`; `rε = r`. **Arden:** R = Q + RP gives `R = QP*` (if P does not contain ε).

**Pumping lemma (regular):** if L is regular, there is p so that each w in L with |w| ≥ p is xyz, |xy| ≤ p, |y| ≥ 1, xyⁱz in L for all i ≥ 0. It is used to prove a language is **not** regular. Satisfying it does not prove regularity.

#### Context-free languages

- **Ambiguous grammar:** some string has two parse trees (equivalently two leftmost derivations). **Inherently ambiguous language:** every grammar for it is ambiguous, for example {aⁱbʲcᵏ : i = j or j = k}.
- **CNF:** A → BC or A → a. A string of length n needs **2n − 1** steps. **CYK** uses CNF, O(n³).
- **GNF:** A → aα. n steps.
- **PDA** = finite automaton + stack. Nondeterministic PDA is **stronger** than deterministic PDA. Acceptance by final state and by empty stack are equivalent for NPDA.
- FA + 2 stacks = Turing machine power.

**Closure**

| Operation | Regular | DCFL | CFL | Recursive | RE |
|---|---|---|---|---|---|
| Union | Y | N | Y | Y | Y |
| Intersection | Y | N | N | Y | Y |
| Complement | Y | Y | N | Y | N |
| Concatenation | Y | N | Y | Y | Y |
| Kleene star | Y | N | Y | Y | Y |
| Intersection with regular | Y | Y | Y | Y | Y |

#### Turing machines

Multi-tape, multi-track, two-way infinite and nondeterministic machines have the **same** power as the basic TM. They may differ in speed.

**Church-Turing thesis:** every effectively computable function can be computed by a TM. It is a thesis, not a theorem.

- **Recursive (decidable):** a TM halts on every input. **RE (semi-decidable):** it halts and accepts members, may loop on others.
- **L is recursive if and only if both L and its complement are RE.**

#### Decidability

| Problem | Regular | CFL | Recursive | RE |
|---|---|---|---|---|
| Membership | D | D | D | U |
| Emptiness | D | D | U | U |
| Finiteness | D | D | U | U |
| Equivalence | D | U | U | U |
| Universality (= Σ*) | D | U | U | U |
| Intersection empty | D | U | U | U |

(D decidable, U undecidable. Ambiguity of a CFG is undecidable. Equivalence of DCFLs *is* decidable.)

- **Halting problem:** undecidable, but RE.
- **PCP:** undecidable (for alphabets of two or more symbols); decidable for one symbol.
- **Rice's theorem:** every non-trivial property of the *language* of a TM is undecidable. It does not concern properties of the machine itself, such as the number of states.
- **Reduction:** if A ≤ B and A is undecidable, B is undecidable.

**Russell's paradox** (the set of all sets that do not contain themselves) and Cantor's diagonal argument share the self-reference idea of the halting proof.

#### Compiler phases

```mermaid
flowchart LR
  S[Source] --> L[Lexical] --> P[Syntax] --> M[Semantic] --> I[Intermediate code] --> O[Optimisation] --> G[Code generation] --> T[Target]
```

The **symbol table** and **error handler** serve all phases. *Front end:* depends on the source language. *Back end:* depends on the target machine.

| Phase | Output | Finds |
|---|---|---|
| Lexical | Tokens (regular expressions, DFA; tool Lex) | Illegal character |
| Syntax | Parse tree (CFG; tool Yacc) | Missing bracket |
| Semantic | Annotated tree | Type mismatch, undeclared name |

**Token** (class), **lexeme** (actual text), **pattern** (rule).

#### Parsing

**Top-down** needs no left recursion and usually left factoring.

- Remove A → Aα | β: **A → βA', A' → αA' | ε**.
- **FIRST(α):** terminals that can begin strings from α. **FOLLOW(A):** terminals that can appear just after A; $ is in FOLLOW(start). FOLLOW never contains ε.
- **LL(1) condition** for A → α | β: FIRST sets are disjoint; if β gives ε, FIRST(α) and FOLLOW(A) are disjoint. An LL(1) grammar is unambiguous and not left-recursive.

**Bottom-up** (shift-reduce) builds a *rightmost derivation in reverse*. A **handle** is the substring reduced at each step.

| Parser | Power and size |
|---|---|
| LR(0) | Weakest; reduces on every input |
| SLR(1) | Reduces on FOLLOW |
| LALR(1) | Merges LR(1) states with the same core; used by Yacc |
| CLR(1) | Most powerful, most states |

LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1). States: LR(0) = SLR = LALR ≤ CLR. Every LL(1) grammar is LR(1). Merging to LALR may create **reduce-reduce** but never new shift-reduce conflicts.

**Operator precedence** parsing: no ε-productions and no two adjacent non-terminals.

Dangling else: shift-reduce conflict; normally solved by *shift*.

#### Semantics and run time

- **Synthesised** attributes: from children. **Inherited:** from parent or siblings.
- **S-attributed:** only synthesised; evaluated bottom-up. **L-attributed:** inherited attributes depend only on the parent and *left* siblings; evaluated in one left-to-right depth-first pass. Every S-attributed definition is L-attributed.

**Storage:** *static* (no recursion), *stack* (activation records, recursion), *heap* (arbitrary lifetime; garbage collection).

#### Intermediate code and optimisation

**Three-address code** forms: *quadruple* (op, arg1, arg2, result), *triple* (op, arg1, arg2; refers to positions), *indirect triple* (list of pointers to triples). Quadruples are easier to reorder.

**DAG** finds common subexpressions. **SSA:** each variable is assigned once; φ-functions join values.

| Optimisation | Example |
|---|---|
| Constant folding | 2 * 3 becomes 6 |
| Constant/copy propagation | x = 5; y = x becomes y = 5 |
| Common subexpression elimination | Compute a + b once |
| Dead code elimination | Remove unused assignment |
| Strength reduction | x * 2 becomes x + x |
| Loop-invariant code motion | Move a constant expression out of the loop |
| Induction variable elimination | |

**Basic block:** one entry, one exit. **Leaders:** first statement; target of a jump; statement after a jump. *Local* optimisation works in a block; *global* across blocks using **data-flow analysis**; *peephole* works on a small window of target code.

| Analysis | Direction |
|---|---|
| Reaching definitions, available expressions | Forward |
| Live variables, very busy expressions | Backward |

**Register allocation:** graph colouring of the interference graph; *spill* to memory when registers run out.

#### Further topics named in the official syllabus

**Regular grammars:** right-linear (A → aB) or left-linear (A → Ba), but *mixing* both kinds may generate a non-regular language.

**Equivalence of PDA and CFG:** any CFG becomes a one-state NPDA that expands variables and matches terminals; any NPDA becomes a CFG with variables [q, X, p].

**Constructing a Turing machine for aⁿbⁿ:** change the leftmost a to X, move right to the first b, change it to Y, move left to the X, repeat. Accept when only X and Y remain. It takes O(n²) steps on one tape.

**Universal Turing machine:** takes the description of a machine M and an input w, and simulates M on w. It is the idea behind the stored-program computer.

**Classifying complexity:** *tractable* problems are in P. P ⊆ NP ⊆ PSPACE ⊆ EXPTIME, and P ≠ EXPTIME. **Savitch:** NSPACE(f) ⊆ DSPACE(f²), so PSPACE = NPSPACE. *Intractable* is not *undecidable*: an intractable problem can be solved, but not efficiently.

**Precedence and associativity:** a grammar gives higher precedence to operators *lower* in the tree. Left recursion gives left associativity, right recursion right associativity.

```text
E -> E + T | T        (+ left associative, lowest)
T -> T * F | F        (* left associative)
F -> G ^ F | G        (^ right associative, highest)
G -> ( E ) | id
```

**Recursive descent:** one procedure for each non-terminal. *Predictive* parsing is recursive descent without backtracking; the table-driven form uses a stack and an LL(1) table.

**Filling the LL(1) table:** for A → α, put the rule in M[A, a] for every a in FIRST(α). If α can give ε, also in M[A, b] for every b in FOLLOW(A). Two entries in one cell: the grammar is not LL(1).

**Dependency graph:** nodes are attributes, edges show which must be computed first. An evaluation order is a *topological sort*; a cycle makes evaluation impossible.

**Type checking:** *static* or *dynamic*. A type expression may use array, pointer, record, product and function constructors. Type systems may allow coercion, overloading and polymorphism.

**Activation tree:** nodes are procedure calls; control flow is a depth-first walk. The live activations at any time form a path from the root, which is the run-time stack.

**Symbol table:** linear list, binary search tree or hash table; nested scopes use a stack of tables.

**Translating control flow:** Boolean expressions use *short-circuit* jumps. **Backpatching** fills in jump targets later by keeping lists (`truelist`, `falselist`, `nextlist`), so one pass is sufficient.

```text
if (a < b) x = 1; else x = 2;

100: if a < b goto 102
101: goto 104
102: x = 1
103: goto 105
104: x = 2
105:
```

**Array reference:** A[i] with lower bound low and width w: base + (i − low) × w = i × w + (base − low × w). The bracket can be computed at compile time.

**Flow graph and loops:** node d *dominates* n if each path from the entry to n passes d. A **back edge** n → d where d dominates n defines a *natural loop*.

**Instruction scheduling:** reorder instructions to avoid pipeline stalls without breaking dependencies; *list scheduling* works within a block, *software pipelining* overlaps loop iterations.

**Peephole examples:** remove a load just after a store of the same value, remove jumps to jumps, drop x = x + 0 and x = x * 1.

### Comparison to remember

| LL parser | LR parser |
|---|---|
| Top-down, leftmost derivation | Bottom-up, reverse rightmost |
| No left recursion | Left recursion is fine |
| Simpler | More powerful |

### Formulas

- DFA states from NFA: ≤ 2ⁿ
- Product automaton for intersection: ≤ m × n states
- CNF derivation: 2n − 1 steps; GNF: n steps
- Substrings of a string of length n with distinct symbols: n(n + 1)/2 + 1 (including ε)

### Solved examples

**1. DFA count.** Binary strings with even 0s and odd 1s: 2 × 2 = **4 states**.

**2. Divisible by 6 in binary.** 6 = 2 × 3. Minimal DFA has 3 + 1 = **4 states** (value mod 3, and ends in 0).

**3. Third symbol from the end is 1.** NFA 4 states; minimal DFA 2³ = **8**.

**4. Not regular.** L = {aⁿbⁿ}. Take aᵖbᵖ. y consists only of a's, so xy²z has more a's than b's. Contradiction.

**5. FIRST and FOLLOW.** S → AB; A → a | ε; B → b.
FIRST(A) = {a, ε}; FIRST(S) = {a, b}; FOLLOW(A) = {b}; FOLLOW(B) = {$}.

**6. Left recursion.** E → E + T | T becomes **E → T E', E' → + T E' | ε**.

**7. Ambiguity.** E → E + E | id. The string id + id + id has **2** parse trees.

**8. Three-address code** for a = b * −c + b * −c with a DAG: t1 = −c; t2 = b * t1; t3 = t2 + t2; a = t3.

**9. SDT.** E → E₁ * T {E.v = E₁.v × T.v} | T; T → T₁ + F {T.v = T₁.v + F.v} | F; F → num. For 2 * 3 + 4, + binds tighter here: 2 × (3 + 4) = **14**.

**10. Decidability.** "Does TM M accept a finite language?" is a non-trivial language property: **undecidable** by Rice. "Does M have more than 10 states?" is **decidable**.

### Common traps

- A subset of a regular language need not be regular.
- Every finite language is regular.
- CFLs are *not* closed under intersection and complement.
- The complement of a non-recursive RE language is not RE.
- FOLLOW does not include ε.
- LALR and SLR have equal numbers of states; they differ in lookaheads.

### Memory aids

- S-attributed: **S**ynthesised. L-attributed: **L**eft to right.
- CFL fails **I**ntersection and **C**omplement: "**IC** problem".

### Quick revision

- DFA = NFA in power; DPDA < NPDA; DTM = NTM in power.
- L and its complement RE ⇒ recursive.
- Halting: undecidable, RE.
- LR(0) ⊂ SLR ⊂ LALR ⊂ CLR.
- Yacc: LALR.
- Live variables: backward. Reaching definitions: forward.
- Quadruple has a result field; triple has not.
