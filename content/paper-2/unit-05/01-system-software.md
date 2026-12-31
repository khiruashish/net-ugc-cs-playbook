# System software

Helper programs: assemblers, macro processors, compilers, interpreters, linkers, loaders, debuggers

## Start

### The idea in one minute

You write a letter in English for a reader of French. You need a translator, someone to put in the enclosures, and someone to deliver it. System software does this for programs.

### Words you need first

| Word | Meaning |
|---|---|
| **Source program** | what you write |
| **Object program** | the machine form |
| **Library** | ready-made code |
| **Macro** | a short name for several lines |
| **Relocation** | adjusting addresses |

### The whole picture

```mermaid
flowchart LR
N0["Source program"]
N1["Compiler or assembler"]
N2["Object file"]
N3["Linker"]
N4["Loader"]
N5["Running program"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

### Machine, assembly and high-level languages: the basics

Machine: numbers. Assembly: short words, one for each instruction. High level: near to English and mathematics.

**Advantages**

- **High level:** quick to write, runs on many machines
- **Low level:** full control

**Disadvantages and limits**

- **High level:** must be translated
- **Low level:** slow to write, for one machine only

### Compilers

Translate the whole program before running.

**Advantages**

- Fast running
- Mistakes shown before running

**Disadvantages and limits**

- Must be compiled again after each change
- Made for one kind of machine

**Where it is used**

- C, C++, Rust

### Interpreters

Translate and run line by line.

**Advantages**

- Easy to test and change
- Works on every machine with the interpreter

**Disadvantages and limits**

- Slower
- An error appears only when the line is reached

**Where it is used**

- Python, shell, JavaScript (modern ones also compile while running)

### Loading

Puts the program into memory so that it can start.

**Main points**

- **Absolute:** always one place
- **Relocating:** any place
- **Dynamic:** a part only when needed

**Where it is used**

- Happens each time you open a program

### Linking

Joins your object files with library files and fills in missing addresses.

**Main points**

- **Static:** a copy goes into the program
- **Dynamic:** shared at run time

```mermaid
flowchart LR
A[main.o] --> L[Linker]
B[maths.o] --> L
C[Library] --> L
L --> E[Program file]
```

**Advantages**

- **Static:** no missing files
- **Dynamic:** small programs, shared updates

**Disadvantages and limits**

- **Static:** large files
- **Dynamic:** fails if the library is missing

### Relocation

Every address is changed by the amount the program was moved.

**Example:** Made for address 0, loaded at 5000: address 120 becomes 5120.

**Advantages**

- Many programs can be in memory at any place

**Disadvantages and limits**

- Costs time when loading, unless hardware does it

### Macros: the basics

The macro name is replaced by its text before translation.

**Advantages**

- No calling time

**Disadvantages and limits**

- The program grows with every use

> **Common mistake:** A macro is copied in each place. A function exists once and is called.

### Debuggers

Tools to run step by step, stop at a breakpoint and look at values.

**Where it is used**

- Finding why a program gives a wrong answer

## Lesson

### First walk-through

**System software** runs the computer and helps other programs. **Application software** does jobs for you, such as a browser.

From your code to a running program:

- **Preprocessor:** handles lines such as #include.
- **Compiler:** turns C code into assembly or object code.
- **Assembler:** turns assembly into object code.
- **Linker:** joins your code with library code into one file.
- **Loader:** puts the program into memory and starts it.

A **two-pass assembler** makes two trips. **Pass 1** gives addresses and builds the **symbol table**. **Pass 2** produces the machine code. This solves the **forward reference**: using a label before it is defined.

A **macro** is a short name for a group of lines. The **macro processor** pastes the full lines wherever the name appears.

**Worked example.** Macro or function? A macro used 10 times is copied 10 times: larger program, no call delay. A function has one copy: smaller program, a small delay for each call.

**Loader jobs:** **allocation** (find space), **linking**, **relocation** (adjust the addresses) and **loading**. An **absolute loader** uses fixed addresses. A **relocating loader** can place the program anywhere. **Dynamic linking** joins library code only at run time, so programs share one copy (DLL files).

An **interpreter** runs code directly. A **debugger** pauses a program so that you can look inside, using **breakpoints**.

**Exam tip.** Table names: MOT (machine opcodes), POT (pseudo-opcodes), ST (symbols), LT (literals), MNT and MDT (macro names and definitions).

**Quick check.** Which program joins several object files into one?

<details>
<summary>Show the answer</summary>

The linker.

</details>

### Machine, assembly and high-level languages

| | Machine | Assembly | High-level |
|---|---|---|---|
| Looks like | 1011 0001 | ADD R1, R2 | total = a + b |
| Needs | Nothing | Assembler | Compiler or interpreter |
| Portable | No | No | Yes |
| Speed of writing | Very slow | Slow | Fast |

### From source to running program

```mermaid
flowchart LR
  A[prog.c] -->|Preprocessor| B[prog.i] -->|Compiler| C[prog.s] -->|Assembler| D[prog.o] -->|Linker + libraries| E[prog.exe] -->|Loader| F[Running in memory]
```

### Compiler and interpreter compared

```mermaid
flowchart TD
  S["Source program"] --> C["Compiler: translate all, then run"]
  S --> I["Interpreter: translate and run line by line"]
```

| | Compiler | Interpreter |
|---|---|---|
| Translates | Whole program | One statement at a time |
| Running speed | Faster | Slower |
| Errors | Shown together | Stops at the first |
| Makes a separate file | Yes | No |
| Examples | C, C++ | Python shell, BASIC |

A **just-in-time (JIT)** compiler translates the busy parts while running, as in Java. A **cross compiler** runs on one machine and makes code for another. A compiler written in its own language is built by **bootstrapping**.

### Macros in detail

```text
MACRO
INCR  &X
      LDA &X
      ADD ONE
      STA &X
MEND
INCR  TOTAL      / becomes three lines with TOTAL
```

&X is a **parameter**. **Conditional macros** (AIF, AGO) keep or skip lines. **Nested macros** use one macro inside another. Expansion happens before assembly, so it adds no delay when running.

### Linking and relocation, worked

File A is placed at address 0 and calls function f, which is in file B. The linker puts B after A, at address 200. If f is at place 30 in B, its final address is 230, and the call in A is corrected to 230.

- **External reference:** a name used here and defined elsewhere.
- **Relocation:** adjusting addresses because the program was moved.
- **Static linking:** library code is copied in. Large file, no surprises.
- **Dynamic linking:** joined while loading or running. Small file, shared copy (.dll, .so).

### Loaders and debuggers

```mermaid
flowchart TD
  N0["Allocation: find space"] --> N1
  N1["Linking: join the parts"] --> N2
  N2["Relocation: fix the addresses"] --> N3
  N3["Loading: copy to memory"]
```

| Loader | Point |
|---|---|
| Compile-and-go | Runs at once; nothing saved |
| Absolute | Fixed addresses given by the programmer |
| Relocating | Can go anywhere |
| Direct linking | Joins several parts; the most general |
| Dynamic | Loads a part only when needed |

A **debugger** lets you stop at a breakpoint, run one step, look at variables and see which function called which (**stack trace**).

### Load-and-go assembler

It writes the machine code **straight into memory** and starts it. No object file is made, so it is quick for small student programs, but the program must be assembled again every time.

### Lex, YACC and what the linker does

**Lex** takes regular expressions and makes a scanner. **YACC** takes a grammar and makes an LALR parser.

**Linker:** joins object files, resolves external names, relocates. **Loader:** brings the program into memory. **Not** a linker's job: allocating memory at run time.

**Good programming habits (modular programming):** small modules, one entry and one exit, clear interfaces, little shared data, meaningful names. **Structured programming** uses only sequence, choice and loop: the **Böhm-Jacopini** theorem says these are enough.

### Matching the system programs

| Program | In one line |
|---|---|
| Macro processor | Expands short names into code |
| Assembler | Assembly → object code |
| Compiler | High-level → object or machine code |
| Loader | Gives memory, relocates, starts |
| Linker | Joins object files |
| Cross compiler | Runs on machine A, makes code for machine B |

## Examples

### Which system program does this?

Compiler, assembler, linker, loader and friends.

**1.** It changes MOV and ADD into machine code.

<details><summary>Show the working</summary>

- Its input is assembly language.
- **Assembler**

</details>

**2.** It changes the whole C program at once, before running.

<details><summary>Show the working</summary>

- You run the result later without the compiler.
- **Compiler**

</details>

**3.** It reads one statement, runs it, and goes to the next.

<details><summary>Show the working</summary>

- It stops at the first line with an error that it meets.
- **Interpreter**

</details>

**4.** It joins your object file with library code.

<details><summary>Show the working</summary>

- It fills in addresses of outside names.
- **Linker**

</details>

**5.** It puts the program in memory and starts it.

<details><summary>Show the working</summary>

- It is the last step before running.
- **Loader**

</details>

**6.** It replaces #include and #define lines.

<details><summary>Show the working</summary>

- It works before the compiler.
- **Preprocessor (macro processor)**

</details>

**7.** It lets you stop at a line and look at the variables.

<details><summary>Show the working</summary>

- A stopping place is a breakpoint.
- **Debugger**

</details>

**8.** It checks if a C program is written in correct form and makes a parse tree.

<details><summary>Show the working</summary>

- This is syntax analysis.
- **Parser, a part of the compiler**

</details>

**9.** A program on one machine makes code for another machine.

<details><summary>Show the working</summary>

- It is used for phones and small devices.
- **Cross compiler**

</details>

**10.** Java source becomes bytecode, and the JVM runs it.

<details><summary>Show the working</summary>

- javac compiles, and the JVM interprets or uses JIT.
- **Both compiler and interpreter**

</details>

**11.** Parts of bytecode are changed to machine code while the program runs.

<details><summary>Show the working</summary>

- Parts that run often become fast.
- **Just-in-time (JIT) compiler**

</details>

**12.** A symbol is used before it is defined in assembly.

<details><summary>Show the working</summary>

- A two-pass assembler solves it.
- **Forward reference**

</details>

**13.** What does pass 1 of an assembler make?

<details><summary>Show the working</summary>

- It gives an address to each label.
- **The symbol table**

</details>

**14.** What does pass 2 of an assembler make?

<details><summary>Show the working</summary>

- It uses the symbol table from pass 1.
- **The machine code**

</details>

**15.** A short name is replaced by its full lines at each use.

<details><summary>Show the working</summary>

- No jump is made, but the program gets longer.
- **Macro**

</details>

**16.** One copy of code is reached by a jump from many places.

<details><summary>Show the working</summary>

- It saves space but costs a call and a return.
- **Subroutine**

</details>

**17.** Library code is joined only when the program runs.

<details><summary>Show the working</summary>

- Many programs share one copy.
- **Dynamic linking**

</details>

**18.** START, END and DS in an assembly program.

<details><summary>Show the working</summary>

- They guide the assembler. START and END make no machine code.
- **Assembler directives (pseudo-instructions)**

</details>

**19.** Addresses in a program are changed because it is loaded at another place.

<details><summary>Show the working</summary>

- The loader or linker adds the new start.
- **Relocation**

</details>

**20.** It keeps the versions of your source files.

<details><summary>Show the working</summary>

- It is a development tool, not a translator.
- **Version control tool, such as Git**

</details>

## Remember

### From source code to a running program

**Start here.** You write `x = a + b`. The processor understands only numbers. Several programs translate in between.

```mermaid
flowchart LR
  S[main.c] --> P[Preprocessor] --> C[Compiler] --> A[Assembler] --> O[main.o]
  O --> L[Linker]
  LIB[Libraries] --> L
  L --> E[Executable] --> LD[Loader] --> M[Process in memory]
```

| Language level | Example | One line gives |
|---|---|---|
| Machine | 10110000 01100001 | – |
| Assembly | MOV AL, 61h | About one machine instruction |
| High level | x = a + b; | Several |

| | Compiler | Interpreter |
|---|---|---|
| Translates | Whole program first | Statement by statement while running |
| Speed of the program | Faster | Slower |
| Errors | Reported together before the run | Found when reached |
| Example | C | Classic shell, BASIC |

Java uses both: `javac` makes bytecode; the JVM interprets it and compiles the busy parts (JIT).

### Assembler

- **Pass 1:** count addresses with the *location counter*, and put labels in the symbol table.
- **Pass 2:** produce machine code.

A **forward reference** (a label used before it is defined) is the reason for two passes. A one-pass assembler leaves a gap and fills it later (*backpatching*).

### Macros

A macro is a named piece of text that is **copied** into the program before translation.

| | Macro | Subroutine |
|---|---|---|
| Copies of the code | One for each use | One |
| Call and return cost | None | Yes |
| Memory | More | Less |

**Trap in C.** `#define SQ(x) x*x` makes SQ(2+3) into 2+3*2+3 = **11**. Write `((x)*(x))`.

### Linking, relocation, loading

**Linker** joins object files and resolves *external references*: main.o calls `printf`, which is in the library.

**Relocation.** Each file was compiled as if it began at 0. When it is placed at 5000, its addresses must be adjusted by 5000.

| Address binding at | Can the program move later? |
|---|---|
| Compile time | No; must be recompiled |
| Load time | Not after loading |
| Run time | **Yes**, with MMU hardware |

| | Static linking | Dynamic linking |
|---|---|---|
| Library code | Copied into the program | Shared, found when loaded or run |
| File size | Larger | Smaller |
| Library update | Relink | Automatic |
| Risk | – | Missing or wrong version |

**Loader's four jobs:** allocation, linking, relocation, loading. An *absolute* loader only loads. **Debugger:** breakpoints, single steps, watching variables.

## Recall

**Which program resolves a call to a function in another object file?**

The **linker**.

---

**Which binding time allows a process to be moved while running?**

**Run time**.
