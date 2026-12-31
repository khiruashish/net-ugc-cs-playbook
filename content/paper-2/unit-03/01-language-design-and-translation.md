# Language design and translation

How languages are designed and turned into machine steps: models, binding, virtual computers

## Start

### The idea in one minute

A letter written in Hindi must be translated for a reader who knows only Tamil. A program written by you must be translated for a machine that knows only 0 and 1.

### Words you need first

| Word | Meaning |
|---|---|
| **Syntax** | the form of a sentence |
| **Semantics** | its meaning |
| **Token** | the smallest word of a program |
| **Binding** | joining a name with a property |
| **Paradigm** | a style of programming |
| **Compiler** | translates the whole program first |
| **Interpreter** | translates and runs step by step |

### The whole picture

```mermaid
flowchart LR
N0["Characters"]
N1["Tokens"]
N2["Parse tree"]
N3["Meaning check"]
N4["Better code"]
N5["Machine code"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

### Programming language concepts

A good language is clear, regular, safe and suited to its job.

**Main points**

- Readable
- Easy to write
- Reliable
- Reasonable cost

**Where it is used**

- Comparing languages and learning a new one quickly

> **Common mistake:** No language is best for everything. Speed, safety and ease pull in different directions.

### Paradigms and models

A paradigm is a way of thinking about a program.

**Main points**

- **Imperative:** do this, then that (C)
- **Object-oriented:** objects that send messages (Java)
- **Functional:** calculate with functions (Haskell)
- **Logic:** state facts and ask (Prolog)

**Where it is used**

- Many modern languages, such as Python, mix several

### Programming environments

The tools around a language: editor, compiler, debugger, libraries, version control.

**Advantages**

- Finds mistakes early and saves typing

**Disadvantages and limits**

- Large tools can be slow to learn

### Virtual computers

A machine made by software on top of the real one. The Java Virtual Machine runs the same bytecode on any system.

**Advantages**

- Write once, run anywhere
- Safer

**Disadvantages and limits**

- Some loss of speed

### Binding times: the basics

When a property is fixed: at language design, compile, link, load or run time.

**Example:** In C, "int x" binds the type while compiling. In Python, the type is bound while running.

**Advantages**

- **Early binding:** fast
- **Late binding:** flexible

### Programming language syntax

Rules for correct form, usually written as a grammar (BNF).

**Example:** x = 5 + ; breaks the syntax. "The stone eats music" has good syntax and poor meaning.

**Advantages**

- **Exact grammar:** people and compilers agree

**Disadvantages and limits**

- Says nothing about meaning

### Stages in translation: the basics

Analysis reads and understands the program: lexical, syntactic, semantic. Synthesis builds the result: optimisation, code generation, linking.

**Where it is used**

- Explains which messages come from the scanner, the parser and the linker

### Formal translation models: the basics

Regular grammars describe tokens, context-free grammars describe structure, and attribute grammars add meaning.

**Where it is used**

- Tools that write scanners and parsers for you

## Lesson

### First walk-through

A **program** is a set of instructions. People write it in a **high-level language** such as C or Java. The machine understands only 0s and 1s, so it must be translated.

```mermaid
flowchart LR
  R["Languages"] --> N0["Imperative: C"]
  R --> N1["Object-oriented: Java"]
  R --> N2["Functional: Haskell"]
  R --> N3["Logic: Prolog"]
```

- A **compiler** translates the whole program first, then you run it. Like translating a full book.
- An **interpreter** translates and runs line by line. Like a live translator.

**Language styles (paradigms):**

- **Imperative / procedural:** give steps in order (C).
- **Object-oriented:** objects with data and actions (C++, Java).
- **Functional:** build answers from functions (Lisp, Haskell).
- **Logic:** state facts and rules, then ask questions (Prolog).

**Syntax** is the grammar of the language. **Semantics** is the meaning. "The chair ate Monday" has correct syntax and no sensible meaning.

**Binding** means fixing a property, such as a variable's type or address. **Static binding** happens before running. **Dynamic binding** happens while running.

A **virtual computer** is a machine imagined in software. Java programs run on the Java Virtual Machine, so the same program runs on many systems.

Good languages are clear, consistent, easy to read, reliable, portable and cheap to use.

**Worked example.** Find the binding times for "int x = 5" as a local variable in C: the type int is bound at compile time. The memory address of a local x is bound at run time, when the function starts.

**Exam tip.** Early binding is usually faster. Late binding is more flexible.

**Quick check.** Which shows errors one line at a time as it runs?

<details>
<summary>Show the answer</summary>

An interpreter.

</details>

### Language models and programming environments

A **programming environment** is the set of tools you work with: editor, compiler, debugger, library. An **IDE** puts them together, such as Eclipse or VS Code.

**A good language has:** clarity, **orthogonality** (features combine freely without special exceptions), support for abstraction, easy checking, portability and low cost of use.

### Binding times

A **binding** joins a name to a property. Its time matters.

```mermaid
flowchart TD
  N0["Language design: meaning of +"] --> N1
  N1["Language implementation: size of int"] --> N2
  N2["Compile time: type of x"] --> N3
  N3["Load time: address of a global"] --> N4
  N4["Run time: value of x"]
```

| Time | Example |
|---|---|
| Language design | + means addition |
| Language implementation | How many bytes an int has |
| Compile | x is an int |
| Link | Which code printf refers to |
| Load | Address of a global variable |
| Run | Value of x; address of a local variable |

### Syntax: BNF and EBNF

Grammar is written in **BNF** (Backus-Naur form). ::= means "is made of".

```text
<digit>  ::= 0 | 1 | 2 | ... | 9
<number> ::= <digit> | <digit> <number>
```

**EBNF** adds { } for repeat and [ ] for optional: number = digit { digit }. **Syntax diagrams** show the same with arrows.

**Regular grammars** describe words (tokens). **Context-free grammars** describe sentences (statements).

### Stages in translation

```mermaid
flowchart LR
  S[Source code] --> L[Lexical: words] --> P[Syntax: structure] --> M[Semantic: meaning] --> O[Optimise] --> C[Generate code] --> K[Link and load]
```

The first three are the **analysis** (front end). The rest are the **synthesis** (back end). See [lexical and syntax analysis](/content/paper-2/unit-08/06-lexical-and-syntax-analysis.md).

### Formal translation models

Theory gives each stage a machine: a **finite automaton** for words, a **pushdown automaton** for grammar, and **attribute grammars** for meaning.

**Three ways to define meaning (semantics):**

- **Operational:** show what a simple machine would do.
- **Denotational:** treat the program as a mathematical function.
- **Axiomatic:** use logic. {P} S {Q} means: if P is true before S, then Q is true after it (**Hoare logic**).

**Worked example.** {x = 5} x := x + 1 {x = 6}. This is true, so the statement is correct for this purpose.

## Examples

### When does the binding happen?

Binding means fixing a property to a name. Ask: at what moment is this decided?

**1.** The meaning of + for whole numbers is fixed.

<details><summary>Show the working</summary>

- The designers of the language chose it.
- **Language design time**

</details>

**2.** The number of bytes in an int is fixed on one compiler.

<details><summary>Show the working</summary>

- The maker of the compiler decides, within the limits of the language.
- **Language implementation time**

</details>

**3.** In C, the type of x in int x; is fixed.

<details><summary>Show the working</summary>

- The compiler reads the declaration.
- **Compile time**

</details>

**4.** A call to printf is joined to its library code (static linking).

<details><summary>Show the working</summary>

- The linker joins separate object files.
- **Link time**

</details>

**5.** A C global variable gets its place in memory when the program is put in memory.

<details><summary>Show the working</summary>

- The loader places it, before the program starts to run.
- **Load time**

</details>

**6.** x gets the value 5 in x = 5;

<details><summary>Show the working</summary>

- Values are given while the program runs.
- **Run time**

</details>

**7.** In Python, x becomes a string after x = "hi".

<details><summary>Show the working</summary>

- Python has dynamic typing: the type goes with the value.
- **Run time**

</details>

**8.** A local variable of a C function gets its place on the stack.

<details><summary>Show the working</summary>

- Its place is made each time the function is called.
- **Run time**

</details>

**9.** A virtual function call in C++ picks its body.

<details><summary>Show the working</summary>

- It depends on the real object. This is late binding.
- **Run time**

</details>

**10.** An overloaded C++ function is chosen by its argument types.

<details><summary>Show the working</summary>

- The compiler knows the types. This is early binding.
- **Compile time**

</details>

**11.** A C macro such as #define N 10 is replaced.

<details><summary>Show the working</summary>

- The compiler itself never sees the name N.
- **Before compile time proper, in the preprocessor**

</details>

**12.** The word while is made a keyword.

<details><summary>Show the working</summary>

- It is part of the language itself.
- **Language design time**

</details>

**13.** The largest value of int on a machine is chosen.

<details><summary>Show the working</summary>

- It follows from the size that the compiler maker chose.
- **Language implementation time**

</details>

**14.** A Java method that is not static, final or private picks its body.

<details><summary>Show the working</summary>

- Java looks at the real object.
- **Run time**

</details>

**15.** The memory for malloc(100) is found.

<details><summary>Show the working</summary>

- The heap is used while the program runs.
- **Run time**

</details>

**16.** The value of const int N = 10; in C++ is known to the compiler.

<details><summary>Show the working</summary>

- It is a constant given in the program.
- **Compile time**

</details>

**17.** A shared library (.so or .dll) is opened by the program when it asks for it.

<details><summary>Show the working</summary>

- This is dynamic loading.
- **Run time**

</details>

**18.** A static local variable of C gets its fixed place.

<details><summary>Show the working</summary>

- It keeps one place for the whole run.
- **Load time, before main runs**

</details>

**19.** The name of a C++ template type T becomes int in big(3, 9).

<details><summary>Show the working</summary>

- The compiler makes a version for int.
- **Compile time**

</details>

**20.** The operator precedence, × before +, is fixed.

<details><summary>Show the working</summary>

- It is a rule of the language grammar.
- **Language design time**

</details>

## Remember

### Paradigms

**Start here.** A paradigm is a way of thinking about a program. For "sum of the even numbers":

| Paradigm | You describe | Languages |
|---|---|---|
| Imperative | Steps that change memory | C, Pascal |
| Object-oriented | Objects that exchange messages | Java, C++, Smalltalk |
| Functional | Functions without side effects | Haskell, Lisp, ML |
| Logic | Facts and rules; the system searches | Prolog |

Java streams are functional in style: `list.stream().filter(x -> x % 2 == 0).mapToInt(x -> x).sum()`.

**A good language** is clear, orthogonal (features combine freely), natural for its use, easy to verify, portable and cheap to use.

**Environment:** editor, compiler, debugger, libraries. Separate compilation needs *interfaces*, such as C header files.

### Virtual computers and binding

**Start here.** A *virtual computer* is a machine made by software. The JVM is one: the program sees its bytecode instructions, not the real processor.

```mermaid
flowchart BT
  H[Hardware] --> OS[Operating system] --> J[JVM] --> S[Spring application] --> U[Your business rules]
```

**Binding** = fixing a property of a name.

| Binding time | Example |
|---|---|
| Language definition | `+` means addition |
| Language implementation | Size of `int` in C |
| Compile time | Type of a variable in Java |
| Link time | Address of a library function |
| Load time | Address of a C global variable |
| Run time | Value of a variable; which overridden method runs |

**Early binding** = faster and safer. **Late binding** = more flexible.

### Syntax and translation

*Syntax* is the form; *semantics* is the meaning. Syntax is written in **BNF**:

```text
<expr> ::= <expr> + <term> | <term>
<term> ::= <term> * <factor> | <factor>
<factor> ::= ( <expr> ) | id
```

Here `*` is deeper in the grammar, so it binds **more strongly**. Left recursion makes `+` **left-associative**. EBNF adds { } for repetition and [ ] for optional parts.

```mermaid
flowchart LR
  A[Source] --> B[Lexical] --> C[Syntax] --> D[Semantic] --> E[Optimise] --> F[Generate code] --> G[Link and load]
  B -.- S[(Symbol table)]
  C -.- S
  D -.- S
  F -.- S
```

**Formal transition models:** finite automata recognise *tokens*; pushdown automata recognise *nested structure*. See Unit 8.

**Describing meaning:** *operational* (steps on a machine), *denotational* (mathematical functions), *axiomatic* (logic: {P} S {Q}). *Example:* the weakest precondition of `x = x + 1` for x > 5 is **x > 4**.

## Recall

**When is the size of `int` in C fixed?**

**Language implementation time**.

---

**Which paradigm is Prolog?**

**Logic**.
