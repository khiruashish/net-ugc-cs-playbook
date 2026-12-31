# Lexical and syntax analysis

A compiler reads words, then grammar: tokens, top-down LL, bottom-up LR parsing

## Start

### The idea in one minute

To understand "The cat drinks milk" you first find the words, then see who does what. A compiler does the same: lexical analysis, then syntax analysis.

### Words you need first

| Word | Meaning |
|---|---|
| **Token** | a word of the program |
| **Parser** | checks the structure |
| **Left recursion** | a rule that begins with itself |
| **FIRST** | symbols that can begin |
| **FOLLOW** | symbols that can come after |
| **Shift, reduce** | read a token, replace a group |

### The whole picture

```mermaid
flowchart LR
N0["x = a + 5"]
N1["id = id + number"]
N2["Parse tree"]
N0 --> N1
N1 --> N2
```

### Associativity and precedence: the basics

Precedence: × before +. Associativity: which of two equal operators first.

**Example:** 8 − 3 − 2 = 3 (left). 2^3^2 = 2⁹ = 512 (right).

**Where it is used**

- Calculators, compilers, spreadsheets

### Grammar transformations

Remove left recursion and take out common beginnings (left factoring), so that a top-down parser can work.

**Example:** A → Ab ∣ c becomes A → cA′, A′ → bA′ ∣ ε.

**Advantages**

- The language stays the same

**Disadvantages and limits**

- The new grammar is harder to read

### Top-down parsing

Start with S and try to reach the text.

**Advantages**

- Easy to write by hand

**Disadvantages and limits**

- Cannot use left recursion

### Recursive descent and predictive parsing

One function for each variable. Predictive: looks at the next token and never goes back.

**Where it is used**

- Many real compilers are written so

### LL(1) parsing

Reads from the Left, makes a Leftmost derivation, looks 1 token ahead. A table tells the rule.

**Disadvantages and limits**

- **Two entries in one cell:** the grammar is not LL(1)

### Bottom-up parsing: the basics

Start with the text and join pieces until S is reached. It finds a rightmost derivation backwards.

**Picture it:** Building a house from bricks, and not cutting a house into bricks.

```mermaid
flowchart LR
N0["id + id"]
N1["E + id"]
N2["E + E"]
N3["E"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Advantages**

- Stronger than top-down with the same look-ahead

**Disadvantages and limits**

- Harder to write by hand and to explain

### LR parsing

A table-driven bottom-up method: LR(0), SLR, LALR, CLR.

**Advantages**

- Handles nearly all programming languages
- Finds errors early

**Disadvantages and limits**

- Tables are too large to make by hand

### LALR(1) parser

Joins similar states of CLR.

**Advantages**

- Small table, almost the same power

**Disadvantages and limits**

- May create reduce-reduce conflicts

**Where it is used**

- The tool Yacc

## Lesson

### First walk-through

A **compiler** works in stages, like reading a sentence: letters into words, words into grammar, grammar into meaning.

```mermaid
flowchart TD
  N0["Characters"] --> N1
  N1["Lexical analyser"] --> N2
  N2["Tokens"] --> N3
  N3["Parser"] --> N4
  N4["Parse tree"]
```

**Stages:** lexical → syntax → semantic → intermediate code → optimization → code generation. The **symbol table** and **error handler** help all of them.

**Lexical analysis (scanner)** groups letters into **tokens** and removes spaces and comments. It uses regular expressions and DFAs. The tool is **Lex**.

**Worked example.** count = a + 5; has 6 tokens: count, =, a, +, 5 and ;

**Syntax analysis (parser)** checks the grammar and builds a parse tree. It uses context-free grammars. The tool is **YACC**.

**Top-down** starts from S and goes down. **LL(1)** reads left to right with one symbol of look-ahead.

- Remove **left recursion:** A → Aα | β becomes A → βA′, A′ → αA′ | ε.
- Do **left factoring** when two rules begin alike.
- **FIRST(A):** symbols that can begin A. **FOLLOW(A):** symbols that can come right after A.

**Worked example.** S → aB, B → b | ε. FIRST(B) = {b, ε}. FOLLOW(B) = FOLLOW(S) = {$}. The table has no clash, so it is LL(1).

**Bottom-up** starts from the string and goes up, by **shift** (read on) and **reduce** (replace by the left side).

**Power:** LR(0) &lt; SLR(1) &lt; LALR(1) &lt; CLR(1). YACC uses **LALR**. LALR and SLR have the same number of states; CLR can have many more.

**Exam tip.** Every LL(1) grammar is LR(1). No ambiguous grammar is LL or LR.

**Quick check.** Which stage reports a missing semicolon?

<details>
<summary>Show the answer</summary>

Syntax analysis.

</details>

### What each compiler part produces

| Part | Takes | Gives |
|---|---|---|
| Scanner | Characters | Tokens |
| Parser | Tokens | Parse tree |
| Semantic analysis | Parse tree | Checked, annotated tree |
| Intermediate code | Annotated tree | Three-address code |
| Optimiser | Intermediate code | Better intermediate code |
| Code generator | Intermediate code | Machine code |

A **top-down** parser gives a **leftmost** derivation. A **bottom-up** parser gives a **rightmost** derivation in reverse.

### Associativity and precedence

**Precedence:** × before +. **Associativity:** the order for equal operators. 9 − 5 − 2 = 2 from left to right, but 6 if done from the right. Most are **left** associative; power and = are **right** associative: 2^3^2 = 2^9 = 512.

In a grammar, **left recursion gives left associativity** and right recursion gives right.

### Grammar transformations, worked

**Left recursion:** E → E + T ∣ T becomes

```text
E  → T E'
E' → + T E' | ε
```

**Left factoring:** S → if C then S else S ∣ if C then S becomes

```text
S  → if C then S X
X  → else S | ε
```

A top-down parser would loop for ever on left recursion, and could not choose between two rules that begin alike.

### FIRST and FOLLOW, worked

```text
E → T E'    E' → + T E' | ε
T → F T'    T' → * F T' | ε
F → ( E ) | id
```

| | FIRST | FOLLOW |
|---|---|---|
| E | ( id | $ ) |
| E′ | + ε | $ ) |
| T | ( id | + $ ) |
| T′ | \* ε | + $ ) |
| F | ( id | \* + $ ) |

**FOLLOW rules:** put $ after the start symbol. In A → αBβ, FOLLOW(B) gets FIRST(β) without ε. If β can vanish, it also gets FOLLOW(A).

### FIRST, FOLLOW and table counting, worked

S → a B D, B → b B ∣ ε, D → d ∣ ε.

- FIRST(B) = {b, ε}, FIRST(D) = {d, ε}
- FOLLOW(B) = FIRST(D) without ε, and FOLLOW(S) because D can vanish = {d, $}
- FOLLOW(D) = {$}

| | a | b | d | $ |
|---|---|---|---|---|
| **S** | aBD | | | |
| **B** | | bB | ε | ε |
| **D** | | | d | ε |

Row B has 3 filled boxes and D has 2. No box has two rules, so it is **LL(1)**.

**What goes into each phase?** Characters → lexical; tokens → syntax; syntax tree → semantic; intermediate code → code generator. **Shift-reduce parser parts:** stack, input buffer, parsing table.

### Building and using an LL(1) table

For A → α: put it under every symbol in FIRST(α). If α can vanish, put it under every symbol in FOLLOW(A). Two rules in one box means the grammar is not LL(1).

**Recursive descent:** write one function for each variable. **Predictive** means it never has to go back.

```text
function F: if next is '(' : match '('; E(); match ')'
            else match id
```

### Bottom-up: shift and reduce, worked

Grammar: E → E + T ∣ T, T → id. Input id + id.

```mermaid
flowchart LR
  R["Parsers"] --> N0["Top-down: LL(1), recursive descent"]
  R --> N1["Bottom-up: SLR, LALR, CLR"]
  R --> N2["Power: SLR < LALR < CLR"]
```

| Stack | Input | Action |
|---|---|---|
| | id + id $ | Shift |
| id | + id $ | Reduce T → id |
| T | + id $ | Reduce E → T |
| E | + id $ | Shift |
| E + | id $ | Shift |
| E + id | $ | Reduce T → id |
| E + T | $ | Reduce E → E + T |
| E | $ | Accept |

A **handle** is the part ready to be reduced. This is a rightmost derivation in reverse.

### Finding handles

A **handle** is the piece to be reduced next in bottom-up parsing.

**Worked example.** E → E + n ∣ n, word n + n: reduce **n** to E; then E + n is the handle; reduce it to E. The handles are n, then E + n.

**An LR parser** reads from left to right and builds a rightmost derivation backwards. The item for an ε-rule A → ε is A → • : only one.

**yacc** makes **LALR(1)** parsers. **Weak to strong:** LR(0), SLR(1), LALR(1), LR(1).

### LR items and conflicts

An **item** has a dot that shows how far we have read: E → E · + T. A set of items is one parser state.

- **Shift-reduce conflict:** both seem possible. The "dangling else" is one; tools choose shift.
- **Reduce-reduce conflict:** two rules fit.

| Parser | Reduces when | States |
|---|---|---|
| LR(0) | Always, in that state | Few |
| SLR(1) | Next symbol is in FOLLOW | Same as LR(0) |
| LALR(1) | Next symbol is in the merged look-ahead | Same as LR(0) |
| CLR(1) | Next symbol is in the exact look-ahead | Many |

Joining CLR states into LALR can create a new **reduce-reduce** conflict but never a new shift-reduce one.

### Start and end of LL and LR parsing

w is the input and $ marks the end. The top of the stack is written on the right for LR and on the left for LL.

| | Stack | Input |
|---|---|---|
| LL starts | S $ | w $ |
| LL ends | $ | $ |
| LR starts | $ | w $ |
| LR ends | $ S | $ |

**Why so different?** LL begins with the start symbol and breaks it down. LR begins with an empty stack and builds up to the start symbol.

### Operator precedence and error recovery

**Operator precedence parsing** compares neighbouring operators with &lt;·, ≐ and ·>. It suits expressions and needs a grammar with no ε rules and no two variables side by side.

**After an error:** **panic mode** (skip to a safe symbol such as ;), **phrase level** (small repair), **error productions** (rules for common mistakes), **global correction** (fewest changes; mostly theory).

## Examples

### Counting tokens

A token is one smallest unit: keyword, name, number, string, operator or punctuation mark. Spaces and comments are not tokens.

**1.** How many tokens are there in `int x = 10;`?

<details><summary>Show the working</summary>

- Tokens: `int` `x` `=` `10` `;`
- **5 tokens**

</details>

**2.** How many tokens are there in `a = b + c * d;`?

<details><summary>Show the working</summary>

- Tokens: `a` `=` `b` `+` `c` `*` `d` `;`
- **8 tokens**

</details>

**3.** How many tokens are there in `if (x > 5) y = 0;`?

<details><summary>Show the working</summary>

- Tokens: `if` `(` `x` `>` `5` `)` `y` `=` `0` `;`
- **10 tokens**

</details>

**4.** How many tokens are there in `printf("Hi %d", n);`?

<details><summary>Show the working</summary>

- Tokens: `printf` `(` `"Hi %d"` `,` `n` `)` `;`
- **7 tokens**

</details>

**5.** How many tokens are there in `i++;`?

<details><summary>Show the working</summary>

- Tokens: `i` `++` `;`
- **3 tokens**

</details>

**6.** How many tokens are there in `x += 2;`?

<details><summary>Show the working</summary>

- Tokens: `x` `+=` `2` `;`
- **4 tokens**

</details>

**7.** How many tokens are there in `return a[i];`?

<details><summary>Show the working</summary>

- Tokens: `return` `a` `[` `i` `]` `;`
- **6 tokens**

</details>

**8.** How many tokens are there in `for (i = 0; i < n; i++)`?

<details><summary>Show the working</summary>

- Tokens: `for` `(` `i` `=` `0` `;` `i` `<` `n` `;` `i` `++` `)`
- **13 tokens**

</details>

**9.** How many tokens are there in `while (a != b)`?

<details><summary>Show the working</summary>

- Tokens: `while` `(` `a` `!=` `b` `)`
- **6 tokens**

</details>

**10.** How many tokens are there in `float r = 3.14;`?

<details><summary>Show the working</summary>

- Tokens: `float` `r` `=` `3.14` `;`
- **5 tokens**

</details>

**11.** How many tokens are there in `p->next = NULL;`?

<details><summary>Show the working</summary>

- Tokens: `p` `->` `next` `=` `NULL` `;`
- **6 tokens**

</details>

**12.** How many tokens are there in `x = y == z;`?

<details><summary>Show the working</summary>

- Tokens: `x` `=` `y` `==` `z` `;`
- **6 tokens**

</details>

**13.** How many tokens are there in `char c = 'a';`?

<details><summary>Show the working</summary>

- Tokens: `char` `c` `=` `'a'` `;`
- **5 tokens**

</details>

**14.** How many tokens are there in `/* add */ s = a + b;`?

<details><summary>Show the working</summary>

- Tokens: `s` `=` `a` `+` `b` `;`
- **6 tokens**

</details>

**15.** How many tokens are there in `z = f(a, b);`?

<details><summary>Show the working</summary>

- Tokens: `z` `=` `f` `(` `a` `,` `b` `)` `;`
- **9 tokens**

</details>

**16.** How many tokens are there in `a[i] = a[i+1];`?

<details><summary>Show the working</summary>

- Tokens: `a` `[` `i` `]` `=` `a` `[` `i` `+` `1` `]` `;`
- **12 tokens**

</details>

**17.** How many tokens are there in `x = -y;`?

<details><summary>Show the working</summary>

- Tokens: `x` `=` `-` `y` `;`
- **5 tokens**

</details>

**18.** How many tokens are there in `if (a && b) c--;`?

<details><summary>Show the working</summary>

- Tokens: `if` `(` `a` `&&` `b` `)` `c` `--` `;`
- **9 tokens**

</details>

**19.** How many tokens are there in `int a, b, c;`?

<details><summary>Show the working</summary>

- Tokens: `int` `a` `,` `b` `,` `c` `;`
- **7 tokens**

</details>

**20.** How many tokens are there in `{ x = 1; }`?

<details><summary>Show the working</summary>

- Tokens: `{` `x` `=` `1` `;` `}`
- **6 tokens**

</details>

### FIRST, FOLLOW and LL(1)

FIRST: what can a part begin with? FOLLOW: what can come just after it? $ marks the end of the input.

**1.** Find FIRST and FOLLOW: S → aB ∣ b; B → c ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a, b}; B = {c, ε}
- FOLLOW: S = {$}; B = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**2.** Find FIRST and FOLLOW: S → AB; A → a ∣ ε; B → b

<details><summary>Show the working</summary>

- FIRST: S = {a, b}; A = {a, ε}; B = {b}
- FOLLOW: S = {$}; A = {b}; B = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**3.** Find FIRST and FOLLOW: S → AB; A → a ∣ ε; B → b ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a, b, ε}; A = {a, ε}; B = {b, ε}
- FOLLOW: S = {$}; A = {b, $}; B = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**4.** Find FIRST and FOLLOW: S → aSb ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a, ε}
- FOLLOW: S = {b, $}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**5.** Find FIRST and FOLLOW: S → (S) ∣ a

<details><summary>Show the working</summary>

- FIRST: S = {(, a}
- FOLLOW: S = {), $}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**6.** Find FIRST and FOLLOW: E → TX; X → +TX ∣ ε; T → i

<details><summary>Show the working</summary>

- FIRST: E = {i}; X = {+, ε}; T = {i}
- FOLLOW: E = {$}; X = {$}; T = {+, $}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**7.** Find FIRST and FOLLOW: S → ABc; A → a ∣ ε; B → b ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a, b, c}; A = {a, ε}; B = {b, ε}
- FOLLOW: S = {$}; A = {b, c}; B = {c}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**8.** Find FIRST and FOLLOW: S → Aa; A → b ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a, b}; A = {b, ε}
- FOLLOW: S = {$}; A = {a}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**9.** Find FIRST and FOLLOW: S → aAb; A → cA ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a}; A = {c, ε}
- FOLLOW: S = {$}; A = {b}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**10.** Find FIRST and FOLLOW: S → AS ∣ b; A → a

<details><summary>Show the working</summary>

- FIRST: S = {a, b}; A = {a}
- FOLLOW: S = {$}; A = {a, b}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**11.** Find FIRST and FOLLOW: S → Bd; B → bB ∣ c

<details><summary>Show the working</summary>

- FIRST: S = {b, c}; B = {b, c}
- FOLLOW: S = {$}; B = {d}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**12.** Find FIRST and FOLLOW: S → iSX ∣ a; X → eS ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a, i}; X = {e, ε}
- FOLLOW: S = {e, $}; X = {e, $}
- **The grammar is not LL(1)**: two choices clash.

</details>

**13.** Find FIRST and FOLLOW: L → aM; M → ,aM ∣ ε

<details><summary>Show the working</summary>

- FIRST: L = {a}; M = {,, ε}
- FOLLOW: L = {$}; M = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**14.** Find FIRST and FOLLOW: S → AaB; A → c ∣ ε; B → d ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {a, c}; A = {c, ε}; B = {d, ε}
- FOLLOW: S = {$}; A = {a}; B = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**15.** Find FIRST and FOLLOW: S → aAC; A → b ∣ ε; C → c

<details><summary>Show the working</summary>

- FIRST: S = {a}; A = {b, ε}; C = {c}
- FOLLOW: S = {$}; A = {c}; C = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**16.** Find FIRST and FOLLOW: S → XY; X → xX ∣ ε; Y → yY ∣ ε

<details><summary>Show the working</summary>

- FIRST: S = {x, y, ε}; X = {x, ε}; Y = {y, ε}
- FOLLOW: S = {$}; X = {y, $}; Y = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**17.** Find FIRST and FOLLOW: T → FY; Y → &#42;FY ∣ ε; F → i ∣ (T)

<details><summary>Show the working</summary>

- FIRST: T = {(, i}; Y = {&#42;, ε}; F = {(, i}
- FOLLOW: T = {), $}; Y = {), $}; F = {), &#42;, $}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**18.** Find FIRST and FOLLOW: S → aSa ∣ b

<details><summary>Show the working</summary>

- FIRST: S = {a, b}
- FOLLOW: S = {a, $}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**19.** Find FIRST and FOLLOW: S → A ∣ B; A → aA ∣ c; B → bB ∣ d

<details><summary>Show the working</summary>

- FIRST: S = {a, b, c, d}; A = {a, c}; B = {b, d}
- FOLLOW: S = {$}; A = {$}; B = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

**20.** Find FIRST and FOLLOW: D → tL; L → iM; M → ,iM ∣ ε

<details><summary>Show the working</summary>

- FIRST: D = {t}; L = {i}; M = {,, ε}
- FOLLOW: D = {$}; L = {$}; M = {$}
- **The grammar is LL(1)**: no two choices start in the same way.

</details>

## Remember

### Lexical analysis

The first phase of a compiler is a DFA at work. It cuts text into **tokens**.

| Word | Meaning | Example |
|---|---|---|
| Lexeme | The actual text | count |
| Token | Its class | identifier |
| Pattern | The rule | letter(letter + digit)* |

`int x = 10;` has **5** tokens. The lexer removes blanks and comments, puts names in the symbol table, and takes the **longest match**. *Lex* makes one from regular expressions.

### The job of a parser

**Start here.** The lexer gives words. The parser checks the *sentence* and builds its tree, as you do when you split a sentence into subject, verb and object.

```mermaid
flowchart TD
  P[Parsers] --> T[Top-down: from the start symbol]
  P --> B[Bottom-up: from the tokens]
  T --> T1[Recursive descent]
  T --> T2["LL(1)"]
  B --> B1[Operator precedence]
  B --> B2["LR: LR(0), SLR, LALR, CLR"]
```

### Prepare the grammar

**Precedence:** operators lower in the grammar bind more strongly. **Associativity:** left recursion gives left, right recursion gives right.

**Remove left recursion** (top-down parsers would loop for ever):

> A → Aα | β becomes A → βA′, A′ → αA′ | ε

**Left factoring** (when two rules begin alike):

> A → αβ | αγ becomes A → αA′, A′ → β | γ

**Worked example.** E → E + T | T; T → T * F | F; F → (E) | id becomes

```text
E  -> T E'
E' -> + T E' | ε
T  -> F T'
T' -> * F T' | ε
F  -> ( E ) | id
```

### FIRST and FOLLOW

- **FIRST(X):** terminals that can *begin* a string from X (and ε if X can vanish).
- **FOLLOW(A):** terminals that can stand *just after* A. The start symbol has $.

**Rules for FOLLOW.** In A → αBβ: add FIRST(β) without ε to FOLLOW(B). If β can vanish or is absent: add FOLLOW(A) to FOLLOW(B).

| | FIRST | FOLLOW |
|---|---|---|
| E | ( id | ) $ |
| E′ | + ε | ) $ |
| T | ( id | + ) $ |
| T′ | * ε | + ) $ |
| F | ( id | * + ) $ |

FOLLOW never contains ε.

### LL(1)

**L**eft to right, **L**eftmost derivation, **1** symbol of look-ahead.

**Table:** for A → α, put the rule in the cells of FIRST(α). If α can become ε, also in the cells of FOLLOW(A).

| | id | + | * | ( | ) | $ |
|---|---|---|---|---|---|---|
| E | TE′ | | | TE′ | | |
| E′ | | +TE′ | | | ε | ε |
| T | FT′ | | | FT′ | | |
| T′ | | ε | *FT′ | | ε | ε |
| F | id | | | (E) | | |

One rule at most in each cell means that the grammar **is LL(1)**.

**Quick test for A → α | β:** FIRST(α) and FIRST(β) have nothing in common; and if one can vanish, FIRST of the other and FOLLOW(A) have nothing in common.

**Not LL(1):** left-recursive, ambiguous, or not left-factored grammars.

**Recursive descent:** one function for each variable. *Predictive* = without going back.

### Bottom-up parsing

**Start here.** Read tokens and push them (*shift*). When the top of the stack looks like the right side of a rule, replace it by the left side (*reduce*). That right side is the **handle**. It is a *rightmost derivation in reverse*.

id + id * id with the expression grammar:

| Stack | Input | Action |
|---|---|---|
| $ | id + id * id $ | shift |
| $ id | + id * id $ | reduce to F, T, E |
| $ E | + id * id $ | shift, shift |
| $ E + id | * id $ | reduce to F, T |
| $ E + T | * id $ | **shift**: * binds more strongly |
| $ E + T * id | $ | shifted twice; reduce to F |
| $ E + T * F | $ | reduce to T |
| $ E + T | $ | reduce to E |
| $ E | $ | accept |

**Conflicts:** *shift-reduce* and *reduce-reduce*. The **dangling else** is shift-reduce; tools choose shift, which ties the `else` to the nearest `if`.

### The LR family

An **item** is a rule with a dot: A → α·β, "α is seen, β is expected". States are sets of items.

| Parser | Reduces A → α on | States | Power |
|---|---|---|---|
| LR(0) | Every symbol | Few | Least |
| SLR(1) | FOLLOW(A) | Same as LR(0) | |
| **LALR(1)** | Merged look-aheads | **Same as LR(0)** | |
| CLR(1) | Exact look-ahead | Many | Most |

> LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)

**Worked example.** S → CC, C → cC | d has **7** LR(0) states, **10** in CLR(1), and **7** in LALR(1).

LALR merges CLR states with equal rules but different look-aheads. This merging can create a **reduce-reduce** conflict, but never a new shift-reduce one. **YACC** and Bison make LALR(1) parsers.

- Every LL(1) grammar is LR(1). The reverse is false.
- An **ambiguous** grammar is never LL or LR; precedence rules can still make a parser work.
- LR(0) states are built with **closure** and **goto**.

**Error recovery:** panic mode (skip to `;`), phrase level, error rules, global correction.

**Expert note.** The *languages* of LR(1) grammars are exactly the deterministic context-free languages. For each of these there is also an SLR(1) grammar, so the difference in the family is about grammars, not languages.

## Recall

**Count the tokens in `if (a <= b) a++;`**

**9**: if ( a <= b ) a ++ ;

---

**Remove the left recursion from A → Aa | Ab | c.**

**A → cA′, A′ → aA′ | bA′ | ε**.

---

**S → aSb | ε. Find FOLLOW(S).**

**{b, $}**.

---

**Which conflict can appear when CLR becomes LALR?**

**Reduce-reduce**.

---

**Is S → aS | a an LL(1) grammar?**

**No**. Both rules begin with a; it needs left factoring.
