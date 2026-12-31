# Code generation and optimization

Writing machine code, then making it faster: basic blocks, loops, data flow

## Start

### The idea in one minute

You have five errands. If you plan the route, you walk half as far and buy the same things. Code optimisation changes the route and never the shopping list.

### Words you need first

| Word | Meaning |
|---|---|
| **Basic block** | steps without a jump in between |
| **Flow graph** | blocks joined by arrows |
| **Live variable** | its value will still be used |
| **Dead code** | has no effect |
| **Register** | fastest storage |

### The whole picture

```mermaid
flowchart LR
N0["Intermediate code"]
N1["Basic blocks"]
N2["Flow graph"]
N3["Optimise"]
N4["Machine code"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Code generation: the basics

Choose instructions, choose registers, choose the order.

**Disadvantages and limits**

- The perfect choice is NP-complete in general, so compilers use good rules

### Control flow analysis

Cut the code into blocks and find loops.

**Example:** A leader: the first line, the target of a jump, the line after a jump.

**Where it is used**

- The first step of every optimiser

### Data-flow analysis: the basics

Where does each value come from and where is it used? Reaching definitions and available expressions go forward; live variables go backward.

**Where it is used**

- Finding unused variables and values that are used before they are set

### Local optimisation

Inside one block: do not calculate the same thing twice, calculate constants at once, remove dead code.

**Example:** x = 2 × 3.14 becomes x = 6.28.

**Advantages**

- Quick and simple

**Disadvantages and limits**

- Sees only one block

### Global optimisation

Across all blocks of a function, with data-flow information.

**Advantages**

- Finds more

**Disadvantages and limits**

- Takes more compile time

### Loop optimisation: the basics

Most time is spent in loops.

**Main points**

- **Code motion:** take fixed work outside
- **Strength reduction:** + in place of ×
- **Unrolling:** fewer jumps
- **Fusion:** join loops

```mermaid
flowchart LR
N0["Loop repeats a fixed calculation"]
N1["Move it before the loop"]
N2["Calculated only once"]
N0 --> N1
N1 --> N2
```

**Advantages**

- Greatest gain

**Disadvantages and limits**

- Unrolling makes the program longer

### Peephole optimisation: the basics

Look at a few neighbouring instructions and improve them.

**Example:** Remove "x = x + 0"; replace × 2 by a shift.

**Advantages**

- Easy; works on any machine code

**Disadvantages and limits**

- Sees only a small window

### Instruction scheduling: the basics

Change the order so that the processor need not wait.

**Advantages**

- Better use of pipelines

**Disadvantages and limits**

- Moves may need more registers

> **Common mistake:** Results must stay the same, so dependent steps keep their order.

## Lesson

### First walk-through

**Code generation** turns intermediate code into machine instructions. It must choose the instructions, choose the **registers** (few and precious) and choose the order.

**Basic block:** lines that always run together, entered only at the top and left only at the bottom.

**Leaders** begin blocks: the first line, any target of a jump, and any line right after a jump.

**Flow graph:** blocks joined by arrows showing where control can go.

**Register allocation** can be seen as **graph colouring**: values needed at the same time are neighbours and need different registers. If there are too few, some values go to memory (**spilling**).

**Optimization** makes code faster or smaller without changing its result:

- **Constant folding:** 3 × 4 becomes 12.
- **Constant and copy propagation:** use the known value.
- **Common subexpression elimination:** work out b × c once.
- **Dead code elimination:** remove what is never used.
- **Strength reduction:** x × 2 becomes x + x.
- **Loop work:** **code motion** (move fixed work out of the loop), **induction variable** removal, **unrolling**.
- **Peephole:** look at a few lines at a time.

**Worked example.** for i = 1 to 100: x = y × z + i. y × z never changes, so do t = y × z before the loop. 100 multiplications become 1.

**Local** works in one block, **global** in one function. **Data-flow analysis** finds facts: **live variables** (backward), **reaching definitions** (forward), **available expressions** (forward).

**Exam tip.** A variable is **live** if its present value may be used later. This decides whether it needs a register.

**Quick check.** x = 5 is written but x is never used again. Which optimization removes it?

<details>
<summary>Show the answer</summary>

Dead code elimination.

</details>

### Basic blocks and flow graph, worked

```text
1  i = 1
2  t = i * 4
3  s = s + a[t]
4  i = i + 1
5  if i <= 10 goto 2
6  print s
```

**Leaders:** 1 (first line), 2 (target of a jump), 6 (after a jump). **Blocks:** {1}, {2–5}, {6}.

```mermaid
flowchart TD
  B1["B1: line 1"] --> B2["B2: lines 2 to 5"] --> B3["B3: line 6"]
  B2 --> B2
```

The arrow from B2 to itself is the loop.

**Dominator:** d dominates n if every way to n passes d. A **natural loop** comes from a back edge n → d where d dominates n.

### Local optimisation, worked

```mermaid
flowchart LR
  R["Local optimisations"] --> N0["Constant folding: 2 × 3 → 6"]
  R --> N1["Common subexpression: compute once"]
  R --> N2["Dead code: remove"]
  R --> N3["Strength reduction: x × 2 → x + x"]
```

| Before | After | Name |
|---|---|---|
| x = 2 \* 3 | x = 6 | Constant folding |
| y = x; z = y + 1 | z = x + 1 | Copy propagation |
| a = b + c; d = b + c | d = a | Common subexpression |
| x = x + 0; y = y \* 1 | removed | Algebraic identity |
| t = 5, never used | removed | Dead code |

Common subexpressions are safe only if b, c and a were not changed in between.

### Loop optimisation

- **Code motion:** move work that never changes out of the loop.
- **Strength reduction:** t = i \* 4 becomes t = t + 4.
- **Induction variable elimination:** if t always equals 4i, keep only one of them.
- **Unrolling:** do two rounds in one, with fewer jumps.
- **Fusion:** join two loops over the same range.

Most running time is spent in inner loops, so these gain the most.

### Peephole optimisation

Look through a small window at a few machine instructions.

- MOV R0, a followed by MOV a, R0: the second is not needed.
- A jump to a jump: go straight to the end.
- Code after an unconditional jump with no label: remove it.
- ADD R, #1 becomes INC R.

### Kinds of peephole optimisation

In the order often listed in books:

1. **Redundant instructions:** a load right after a store of the same value.
2. **Flow of control:** jumps to jumps.
3. **Algebraic simplification:** x + 0, x × 1.
4. **Machine idioms:** use special instructions, such as auto-increment for i = i + 1.

**Machine-independent** optimisation works on intermediate code (common subexpressions, loops). **Machine-dependent** works on registers and special instructions.

### Global data-flow analysis

| Analysis | Asks | Direction | Joins by |
|---|---|---|---|
| Reaching definitions | Which settings of x may arrive here? | Forward | Union |
| Available expressions | Is a + b surely already worked out? | Forward | Intersection |
| Live variables | Will x be used later? | Backward | Union |
| Very busy expressions | Will a + b surely be needed? | Backward | Intersection |

**Pattern (forward):** OUT = GEN ∪ (IN − KILL).

**Worked example.** Live variables in t = a + b; c = t; return c. Before the first line: {a, b}. After it: {t}. After the second: {c}.

### Register allocation, worked

Values a and b are live together, and b and c are live together, but not a and c. Graph: a–b–c. Two colours are enough: a and c share R1, and b has R2.

With k registers: remove a value with fewer than k neighbours, continue, then colour in reverse. If every value has k or more, one may have to be **spilled** to memory.

**Sethi-Ullman number:** registers needed for an expression without storing. Leaves: 1 for a left leaf, 0 for a right leaf (in the usual version). If both sides need equal n, then n + 1; otherwise the larger. (a + b) \* (c + d) needs 2.

### Instruction scheduling

Change the order so that the CPU does not wait, without changing the result.

```text
Before                After
LOAD R1, a            LOAD R1, a
ADD  R2, R1, 1        LOAD R3, b
LOAD R3, b            ADD  R2, R1, 1
ADD  R4, R3, 1        ADD  R4, R3, 1
```

After the change, each ADD has had time to get its loaded value. **List scheduling** draws the dependencies and picks ready instructions by priority. It must respect RAW, WAR and WAW.

### Trees and optimisation, short facts

A **syntax tree** helps with type checking, optimisation and code generation. **Constant folding** works out fixed sums while compiling. The **order of phases** is lexical, syntax, semantic, intermediate code, optimisation, code generation.

## Examples

### Which optimisation is it?

Compare the code before and after.

**1.** x = 4 &#42; 5 becomes x = 20.

<details><summary>Show the working</summary>

- The compiler does the sum.
- **Constant folding**

</details>

**2.** x = 5; y = x + 2 becomes y = 5 + 2.

<details><summary>Show the working</summary>

- The known value is put in.
- **Constant propagation**

</details>

**3.** y = x; z = y + 1 becomes z = x + 1.

<details><summary>Show the working</summary>

- The copy is replaced by the first name.
- **Copy propagation**

</details>

**4.** a = b &#42; c; d = b &#42; c + 1 becomes a = b &#42; c; d = a + 1.

<details><summary>Show the working</summary>

- The value is found only once.
- **Common subexpression elimination**

</details>

**5.** A value is stored in t but never used, so the line is removed.

<details><summary>Show the working</summary>

- Nobody reads it.
- **Dead code elimination**

</details>

**6.** Code after return is removed.

<details><summary>Show the working</summary>

- It can never run.
- **Unreachable code elimination**

</details>

**7.** x &#42; 2 becomes x + x.

<details><summary>Show the working</summary>

- A cheaper operation gives the same result.
- **Strength reduction**

</details>

**8.** x &#42; 8 becomes x &lt;&lt; 3.

<details><summary>Show the working</summary>

- A shift costs less than multiplying.
- **Strength reduction**

</details>

**9.** x + 0 becomes x.

<details><summary>Show the working</summary>

- The operation does nothing.
- **Algebraic simplification**

</details>

**10.** n &#42; 2 inside a loop, where n never changes, is moved before the loop.

<details><summary>Show the working</summary>

- It is done once, not each time.
- **Loop-invariant code motion**

</details>

**11.** In a loop, t = 4 &#42; i becomes t = t + 4.

<details><summary>Show the working</summary>

- i grows by 1, so t grows by 4.
- **Strength reduction on an induction variable**

</details>

**12.** A loop of 100 rounds becomes 50 rounds with the body written twice.

<details><summary>Show the working</summary>

- There are fewer tests and jumps.
- **Loop unrolling**

</details>

**13.** Two loops with the same range become one loop.

<details><summary>Show the working</summary>

- There is less loop control.
- **Loop fusion (jamming)**

</details>

**14.** A test inside a loop that never changes is moved outside, giving two loops.

<details><summary>Show the working</summary>

- The test is done only once.
- **Loop unswitching**

</details>

**15.** A small function’s body is put in place of the call.

<details><summary>Show the working</summary>

- The cost of call and return is saved.
- **Inline expansion**

</details>

**16.** MOV R1, a and then MOV a, R1: the second is removed.

<details><summary>Show the working</summary>

- It looks at a few instructions at a time.
- **Peephole optimisation**

</details>

**17.** A jump to a jump becomes one direct jump.

<details><summary>Show the working</summary>

- The middle step is saved.
- **Peephole optimisation (flow of control)**

</details>

**18.** Two variables that are never alive at the same time share one register.

<details><summary>Show the working</summary>

- They have no edge between them in the graph.
- **Register allocation by graph colouring**

</details>

**19.** Leaders: the first line, targets of jumps, and lines after jumps. What do they begin?

<details><summary>Show the working</summary>

- Control enters only at the top of a block.
- **Basic blocks**

</details>

**20.** Code: 1: i = 1, 2: t = i &#42; 2, 3: i = i + 1, 4: if i &lt; 9 goto 2, 5: x = t. How many basic blocks?

<details><summary>Show the working</summary>

- Leaders are 1 (first), 2 (target) and 5 (after a jump).
- **3 blocks: 1, 2 to 4, and 5**

</details>

## Remember

### Optimisation

**Basic block:** code with one entrance at the top and one exit at the end. **Leaders** (first lines): the first statement, each jump target, and each statement after a jump. The blocks and the jumps form the **control-flow graph**. The code above has leaders at L1, `goto L4`, L2, `goto L1`, L3 and L4.

| Method | Before | After |
|---|---|---|
| Constant folding | x = 3 × 4 | x = 12 |
| Constant propagation | x = 12; y = x + 1 | y = 13 |
| Copy propagation | x = y; z = x | z = y |
| Common subexpression | a = b + c; d = b + c | d = a |
| Dead code | x = 5, never used | Removed |
| **Strength reduction** | i × 4 in a loop | add 4 each round |
| **Code motion** | `while (i < n − 2)` | t = n − 2 before the loop |
| Induction variables | i and 4i both count | Keep one |
| Loop unrolling | 100 rounds of 1 | 25 rounds of 4 |
| Loop fusion | Two loops with equal range | One loop |

| Level | Works on |
|---|---|
| Local | One block (DAG) |
| Global | A whole function (data flow) |
| Loop | Inner loops, where most time goes |
| **Peephole** | A small window of the final code: removes needless loads, jumps to jumps |

#### Data-flow analysis

| Analysis | Asks | Direction | Joins by |
|---|---|---|---|
| Reaching definitions | Which assignments may reach here? | Forward | Union |
| Available expressions | Which are surely computed already? | Forward | Intersection |
| **Live variables** | Will this value be used later? | **Backward** | Union |

> Live: IN = USE ∪ (OUT − DEF)

*Example.* Block: a = b + c; d = a. Out live = {d}. USE = {b, c}, DEF = {a, d}. IN = **{b, c}**.

### Code generation

**Issues:** choice of instructions, registers, order.

- **Register allocation:** variables that are live together need different registers. This is *graph colouring*. If there are too few, some values *spill* to memory.
- **Sethi-Ullman number** (least registers without stores): a left leaf 1, a right leaf 0 in the version for two-address machines; for a node with children l and r: max(l, r) if different, l + 1 if equal. If *every* leaf needs a register (load-store machine), all leaves are 1.
- **Example.** (a + b) × (c + d) with all leaves 1: each sum needs 2, equal, so **3** registers.
- **Instruction scheduling:** put useful work between a load and its use to avoid pipeline stalls, without breaking dependencies.

**Expert note.** Best register allocation is NP-complete in general, but on SSA form the interference graph is *chordal*, and can be coloured in polynomial time. Java's JIT compiles a method first simply, and again with strong optimisation once it is "hot".

## Recall

**Which data-flow analysis runs backwards?**

**Live variables**.
