# Data types and control

Kinds of data, and how a program chooses and repeats: abstraction, inheritance, subprograms

## Start

### The idea in one minute

A box for eggs and a box for shoes have different shapes. A data type tells the computer what shape of box is needed and what may be done with its content.

### Words you need first

| Word | Meaning |
|---|---|
| **Data object** | a place that holds a value |
| **Scalar** | one value |
| **Composite** | made of several values |
| **Scope** | where a name can be used |
| **Lifetime** | how long the object exists |

### The whole picture

```mermaid
flowchart TD
R["Data types"]
R --> A0["Scalar - number character Boolean"]
R --> A1["Composite - array record union set"]
```

### Types and objects

An object has a type, a value, a place and a lifetime. The type decides the size, the allowed values and the allowed operations.

**Main points**

- **Static typing:** checked before running
- **Dynamic typing:** checked while running
- **Strong:** few hidden conversions

**Advantages**

- Types catch mistakes early

**Disadvantages and limits**

- Strict types need more writing

### Scalar data types

One value at a time: integer, real, character, Boolean, enumeration, pointer.

**Where it is used**

- Counters, prices, yes or no answers

### Composite data types

Several values under one name.

**Main points**

- **Array:** same type, reached by number
- **Record or structure:** different types, reached by name
- **Union:** different types sharing one place
- String
- Set
- File

**Advantages**

- **Array:** quick access by index
- **Union:** saves memory

**Disadvantages and limits**

- **Array:** fixed size in many languages
- **Union:** you must remember what is stored

### Sequence control

The order of work: sequence, selection (if, switch), repetition (for, while).

**Where it is used**

- Every program is built from sequence, choice and repetition

> **Common mistake:** These three are enough for every program (Böhm and Jacopini).

### Subprogram control

Calling a function moves control there and back. Parameters carry the data.

**Main points**

- **Call by value:** gets a copy
- **Call by reference:** gets the original
- **Call by name:** the expression is used again each time

**Example:** You give a photocopy of a form (value) or the form itself (reference).

**Advantages**

- Write once, use often

**Disadvantages and limits**

- Every call costs a little time and memory

### Scope

In static scope a name is found from the program text. In dynamic scope it is found from the chain of calls.

**Advantages**

- **Static:** easy to read and check

## Lesson

### First walk-through

A **data type** tells the computer what kind of value something is and what you can do with it.

- **Elementary types:** integer, real, character, Boolean (true or false).
- **Structured types:** arrays (many of one kind), records (mixed fields), lists, sets.

**Type checking** stops mistakes such as adding a name to a number. **Static** checking happens before running, **dynamic** during running. A **strongly typed** language catches all such errors.

**Control** decides the order of steps: **sequence** (one after another), **selection** (if this, do that) and **iteration** (repeat).

**Subprograms** are small named programs you can reuse, like a recipe called from another recipe. Ways to pass information:

- **Call by value:** a copy is sent. The original is safe.
- **Call by reference:** the address is sent. Changes affect the original.
- **Call by value-result:** copy in, then copy back at the end.
- **Call by name:** the expression itself is used again each time.

**Abstraction** shows what something does and hides how. **Inheritance** lets a new type reuse an old one.

**Scope** is where a name can be used. **Static scope** looks at where the code is written. **Dynamic scope** looks at who called it.

**Worked example.** x = 5, and f(a) does a = a + 1. After f(x): call by value leaves x = 5, call by reference makes x = 6.

**Exam tip.** Recursion needs a stack, because each unfinished call must be remembered.

**Quick check.** In call by value, can the function change the caller's variable?

<details>
<summary>Show the answer</summary>

No. It only has a copy.

</details>

### Data objects, variables and constants

A **data object** is a place that holds a value while the program runs. A **variable** can change. A **constant** cannot. Each has a name, type, address, value, scope and **lifetime** (when it exists).

### Scalar types and how they are stored

| Type | Stored as |
|---|---|
| Integer | 2's complement |
| Real | Floating point |
| Character | ASCII or Unicode number |
| Boolean | One byte or one bit |
| Enumeration | Small whole numbers: {Mon, Tue} as 0, 1 |
| Subrange | A part of another type: 1..100 |
| Pointer | An address |

### Composite types

A **composite** type is built from others.

![A 3 by 4 array stored row by row and column by column; a[1][2] is at place 6 or place 7](/assets/diagrams/array-storage-order.svg)

- **Array:** same type, reached by number.
- **Record (struct):** different types, reached by name.
- **Union:** one place, several possible types, one at a time.
- **String, list, set, file.**

**Worked example.** Column-major storage (used in Fortran) stores an array column by column. For a[3][4] counting from 0 with base 100 and size 1, the address of a[1][2] is 100 + 2 × 3 + 1 = 107. Row-major (used in C) gives 100 + 1 × 4 + 2 = 106.

### Type equivalence, conversion and coercion

**Name equivalence:** same type name. **Structural equivalence:** same shape inside. **Conversion (casting)** is asked for by you: (int) 3.9 gives 3. **Coercion** is done silently: 2 + 3.5 makes 2 into 2.0.

**Widening** (int to float) is usually safe. **Narrowing** (float to int) may lose data.

### Implicit conversion order

When types are mixed, C raises the smaller one:

```text
char, short → int → unsigned int → long → unsigned long → float → double → long double
```

**Worked example.** int + double: the int becomes a double. char + char gives an int.

| Type | printf |
|---|---|
| long int | %ld |
| unsigned int | %u |
| double | %f (scanf %lf) |
| long double | %Lf |
| char, unsigned char | %c |
| address | %p |

### Strong, weak, static and dynamic typing

Two separate questions: **when** are types checked, and **how strict** are they?

| | Static (before running) | Dynamic (while running) |
|---|---|---|
| **Strong** (few silent changes) | Java, Haskell | Python |
| **Weak** (many silent changes) | C | JavaScript |

**Worked example.** In JavaScript "5" \* 2 gives 10. In Python "5" + 2 is an error.

**Duck typing:** if it has the needed action, use it; do not ask for its class.

### Scope: static and dynamic, worked

```mermaid
flowchart TD
  A["Name not found here"] --> S["Static scope: look in the enclosing block of the text"]
  A --> D["Dynamic scope: look in the function that called"]
```

```text
x = 1
procedure P: print x
procedure Q: x = 2 (local); call P
main: call Q
```

**Static scope:** P sees the x around its own text, so it prints **1**. **Dynamic scope:** P looks at its caller Q, so it prints **2**. C, Java and Python use static scope.

### Parameter passing, worked

```mermaid
flowchart LR
  R["Parameter passing"] --> N0["By value: a copy goes in"]
  R --> N1["By reference: the address goes in"]
  R --> N2["By value-result: copy in, copy out"]
  R --> N3["By name: the text is put in"]
```

```text
procedure swap(a, b): t = a; a = b; b = t
i = 1; A[1] = 2; A[2] = 9
swap(i, A[i])
```

- **By value:** nothing changes outside.
- **By reference:** i = 2 and A[1] = 1.
- **By name:** t = i = 1; i = A[1] = 2; then A[i] is now A[2], so A[2] = 1. The final values are i = 2, A[1] = 2, A[2] = 1. The swap fails, because A[i] is worked out again each time.

## Examples

### Name the type or control idea

Match the short story to the right term.

**1.** One variable holds roll number, name and marks together.

<details><summary>Show the working</summary>

- Different types under one name.
- **Record (structure)**

</details>

**2.** One name holds 50 marks, reached by a number.

<details><summary>Show the working</summary>

- The same type, reached by an index.
- **Array**

</details>

**3.** int, float or char share the same bytes, and only one is valid at a time.

<details><summary>Show the working</summary>

- All members begin at the same address.
- **Union**

</details>

**4.** A type whose values are only RED, GREEN and BLUE.

<details><summary>Show the working</summary>

- You list all the values yourself.
- **Enumeration**

</details>

**5.** A type that takes only 1 to 31 from the integers.

<details><summary>Show the working</summary>

- A part of another ordered type.
- **Subrange**

</details>

**6.** A variable that holds the address of another variable.

<details><summary>Show the working</summary>

- It points to a place in memory.
- **Pointer**

</details>

**7.** 2 + 3.5 works because 2 becomes 2.0 without being asked.

<details><summary>Show the working</summary>

- The language changes the type by itself.
- **Coercion**

</details>

**8.** (int) 3.7 gives 3 because the programmer asked.

<details><summary>Show the working</summary>

- The programmer writes the change.
- **Casting (explicit conversion)**

</details>

**9.** A pointer still holds an address after free(p).

<details><summary>Show the working</summary>

- The memory is gone but the address stays.
- **Dangling pointer**

</details>

**10.** Memory was taken with malloc, but no pointer to it is left.

<details><summary>Show the working</summary>

- Nobody can use it or free it.
- **Memory leak (garbage)**

</details>

**11.** In C, a = b = 5 gives 5 to b first.

<details><summary>Show the working</summary>

- The = operator groups from the right.
- **Right associativity**

</details>

**12.** In p != 0 && &#42;p > 3, the second part is skipped if p is 0.

<details><summary>Show the working</summary>

- The answer is already known from the first part.
- **Short-circuit evaluation**

</details>

**13.** The compiler reports int x = "hi"; before running.

<details><summary>Show the working</summary>

- Types are checked while compiling.
- **Static type checking**

</details>

**14.** Python stops with a type error only when the line runs.

<details><summary>Show the working</summary>

- Types are checked at run time.
- **Dynamic type checking**

</details>

**15.** A function gets a copy, so the caller’s variable stays the same.

<details><summary>Show the working</summary>

- Only the value is passed.
- **Call by value**

</details>

**16.** A function changes the caller’s variable through its address.

<details><summary>Show the working</summary>

- The two names share one place.
- **Call by reference**

</details>

**17.** A value is copied in at the call and copied back at the end.

<details><summary>Show the working</summary>

- The caller sees the change only at the end.
- **Call by value-result (copy-in copy-out)**

</details>

**18.** A name used in a function is looked for in the block around it in the program text.

<details><summary>Show the working</summary>

- You can find it by reading the text.
- **Static (lexical) scope**

</details>

**19.** A name used in a function is looked for in the function that called it.

<details><summary>Show the working</summary>

- It depends on the order of calls.
- **Dynamic scope**

</details>

**20.** Two functions take turns, and each goes on from where it stopped.

<details><summary>Show the working</summary>

- Neither one is only the caller.
- **Coroutines**

</details>

## Remember

### Data objects and types

A **data object** is a container at run time. It has a name, address, type, value, lifetime and scope.

| Type system | Meaning | Example |
|---|---|---|
| Static | Checked at compile time | Java, C |
| Dynamic | Checked at run time | Python |
| Strong | Type errors are always found | Java, Python |
| Weak | Some mixes pass | C |

These are two separate questions. Python is *dynamic and strong*.

**Conversion:** *coercion* is automatic (`int` to `double`); *cast* is written. *Widening* is safe; *narrowing* may lose data.

**Equivalence:** *name* (same type name) or *structure* (same parts). C uses name equivalence for structs.

| Scalar | Composite |
|---|---|
| Integer, real, character, Boolean, enumeration, pointer | Array, record, union, string, set, list, file |

**Array descriptor:** type, bounds and size of an element. Address formulas are in [Linear structures](/content/paper-2/unit-07/01-arrays-stacks-queues-linked-lists.md).

### Scope and lifetime

| Static scope | Dynamic scope |
|---|---|
| Look at the program **text** | Look at the **callers** |
| C, Java | Old Lisp, Bash |

```c
int x = 1;
void show() { print(x); }
void test() { int x = 2; show(); }   // main calls test()
```

Static scope prints **1**. Dynamic scope prints **2**.

*Lifetime* is about time, *scope* about place. A `static` local variable in C lives for the whole run but is visible only in its function.

### Passing parameters

| Method | What is passed | Can the caller's variable change? |
|---|---|---|
| Value | A copy | No |
| Reference | The address | Yes, at once |
| Value-result | Copy in, copy out | Yes, at the end |
| Name | The expression itself (ALGOL 60) | Evaluated at each use |

**Worked example.** a = 10; `f(x, y) { x = x + 5; y = y * 2; }` and the call is f(a, a).

- Value: a = **10**.
- Reference: both are a, so 15, then **30**.
- Value-result: x = 15, y = 20; the last copy out wins, so left to right gives **20**.

**Trap.** Java always passes **by value**. For an object, the value is the *reference*. So a method can change the object, but not make the caller's variable point elsewhere.

**Dangling pointer:** points to freed memory. **Garbage:** memory with no pointer to it. *Reference counting* cannot free cycles; *mark and sweep* can.

## Recall

**a = 3; `f(x, y) { x = 7; y = y + x; }`, call f(a, a) by reference. What is a?**

**14**.

---

**Which memory problem does reference counting not solve?**

**Cycles** of garbage.
