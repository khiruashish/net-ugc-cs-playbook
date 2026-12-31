# Arrays, stacks, queues, linked lists

Ways of keeping data in line, like a stack of plates or a ticket queue

## Start

### The idea in one minute

Plates in a pile: you take the top one. People in a queue: the first is served first. Train coaches: each is joined to the next. These are a stack, a queue and a linked list.

### Words you need first

| Word | Meaning |
|---|---|
| **Data structure** | a way to arrange data |
| **Index** | a position number |
| **Node** | a box with data and a link |
| **Pointer** | the address of another box |
| **LIFO** | last in, first out |
| **FIFO** | first in, first out |

### The whole picture

```mermaid
flowchart TD
R["Linear structures"]
R --> A0["Array"]
R --> A1["Linked list"]
R --> A2["Stack"]
R --> A3["Queue"]
```

### Arrays and their applications

Equal boxes side by side with numbers.

**Example:** Base 1000, 4-byte items, from 0: item 5 is at 1000 + 5 × 4 = 1020.

**Advantages**

- Any box at once, O(1)
- Little extra memory

**Disadvantages and limits**

- Fixed size
- Inserting in the middle moves the rest, O(n)

**Where it is used**

- Lists of marks, pictures, matrices, other structures

### Sparse matrix: the basics

A table that is mostly 0. Store only the others as (row, column, value).

**Advantages**

- Saves much memory

**Disadvantages and limits**

- Harder to calculate with

**Where it is used**

- Large networks, page links

### Stacks: the basics

Put (push) and take (pop) only at the top.

```mermaid
flowchart TD
P[push: put on top] --> A[C, newest] --- B[B] --- C[A, oldest]
A --> O[pop: C leaves first]
```

**Advantages**

- Simple and fast, O(1)

**Disadvantages and limits**

- Only the top can be reached

**Where it is used**

- Undo button, function calls, checking brackets, expressions

### Queues: the basics

Enter at the back, leave at the front. A circular queue uses the freed places again. A deque works at both ends.

```mermaid
flowchart LR
N0["Enter at the back"]
N1["C"]
N2["B"]
N3["A"]
N4["A leaves at the front"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

**Advantages**

- Fair order

**Disadvantages and limits**

- A simple array queue wastes the front places

**Where it is used**

- Printer jobs, breadth-first search, CPU scheduling

### Priority queues: the basics

The most important leaves first, usually made with a heap.

**Example:** Insert and remove take O(log n).

**Where it is used**

- Emergency ward, Dijkstra, event simulation

### Linked lists: the basics

Boxes anywhere in memory, each holding the address of the next.

**Main points**

- **Singly:** forward only
- **Doubly:** both ways
- **Circular:** last joins first

```mermaid
flowchart LR
N0["Head"]
N1["10"]
N2["20"]
N3["30"]
N4["NULL"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

**Advantages**

- Grows easily
- Insert at a known place in O(1)

**Disadvantages and limits**

- No jump to item number 50
- Extra memory for links

**Where it is used**

- Music lists, hash chains, free memory lists

## Lesson

### First walk-through

A **data structure** is a way of arranging data so that it is easy to use.

![Array, stack, queue and linked list drawn side by side](/assets/diagrams/array-stack-queue-list.svg)

- **Array:** boxes in a row, numbered from 0. Jump to any box at once, but inserting in the middle means shifting others.

**Worked example.** Address of a[i] = base + i × size. Base 1000, size 4: a[5] is at 1020.

- **2-D array, row by row:** address of a[i][j] = base + (i × columns + j) × size, counting from 0.
- **Stack:** last in, first out, like plates. **push** adds, **pop** removes. Used for undo, function calls and checking brackets.
- **Queue:** first in, first out, like a ticket line. **enqueue** at the rear, **dequeue** at the front. A **circular queue** reuses freed space. In a **priority queue** the most important goes first. A **deque** works at both ends.
- **Linked list:** each item holds its data and the address of the next, like a treasure hunt. Inserting is easy, but you cannot jump to the 10th item. **Doubly linked** also points back. **Circular** joins the last to the first.

**Expressions:** **infix** A + B, **prefix** + A B, **postfix** A B +. Computers like postfix, because it needs no brackets.

**Worked example.** Convert A + B × C to postfix. × comes first: B C ×. Then add A: A B C × +.

**Worked example.** Circular queue of size n, one place kept empty: full when (rear + 1) mod n = front; empty when front = rear.

**Exam tip.** Array access is O(1), linked list access is O(n). Inserting at the head of a linked list is O(1).

**Quick check.** Push 1, 2, 3, then pop twice. What is left?

<details>
<summary>Show the answer</summary>

1.

</details>

### Arrays and address calculation, worked

**1-D:** address of a[i] = base + (i − lower bound) × size.

**Worked example.** Array a[5…20], base 200, size 2: a[10] is at 200 + 5 × 2 = 210.

**2-D, 0-based, r rows and c columns:**

| Order | Address of a[i][j] |
|---|---|
| Row-major | base + (i × c + j) × size |
| Column-major | base + (j × r + i) × size |

**Worked example.** 4 × 5 array, base 1000, size 4: a[2][3] row-major = 1000 + 13 × 4 = 1052. Column-major = 1000 + 14 × 4 = 1056.

### Sparse matrix

A matrix that is mostly zeros wastes space. Store only the non-zero items as **triples** (row, column, value).

**Worked example.** A 100 × 100 matrix with 50 non-zero items: 10,000 places normally, but only 50 × 3 = 150 with triples (plus one row for the sizes).

**Special shapes:** a **lower triangular** n × n matrix needs only n(n + 1)/2 places. A **tridiagonal** one needs 3n − 2.

### Stack uses, worked

**Bracket check for { [ ( ) ] }:** push each opening bracket. For a closing one, pop and compare. At the end the stack must be empty.

**Infix to postfix for (A + B) × C − D:**

| Read | Stack | Output |
|---|---|---|
| ( | ( | |
| A | ( | A |
| + | ( + | A |
| B | ( + | A B |
| ) | | A B + |
| × | × | A B + |
| C | × | A B + C |
| − | − | A B + C × |
| D | − | A B + C × D |
| end | | A B + C × D − |

**Worked example.** **Prefix** of the same: − × + A B C D.

**Worked example.** How many output orders can a stack give for 1, 2, 3 pushed in order? The Catalan number 5. The impossible one is 3, 1, 2.

### Queues, circular queues and deques

In a simple array queue, freed places at the front are wasted. A **circular queue** wraps round with (rear + 1) mod n.

**Worked example.** Size 5, front = 3, rear = 1, where rear is the next free place: items = (1 − 3 + 5) mod 5 = 3.

**Two stacks make a queue:** push into S1. To remove, if S2 is empty, move everything from S1 to S2 (this reverses the order), then pop S2. **Uses:** printers, CPU scheduling, BFS.

### Restricted deques and pushing through a stack and queue

**Deque:** add and remove at both ends. **Input-restricted:** add at one end only, remove at both. **Output-restricted:** add at both, remove at one.

**Worked example.** Queue holds a, b, c (a in front). Move all to a stack and back to the queue: c, b, a. A stack **reverses**; a queue does not.

### Priority queues

The most important item leaves first, like an emergency ward.

| Built with | Insert | Remove best |
|---|---|---|
| Unsorted array | O(1) | O(n) |
| Sorted array | O(n) | O(1) |
| Heap | O(log n) | O(log n) |

### Linked lists: insert and delete

```mermaid
flowchart LR
  A["A"] -.->|"old link"| C["C"]
  A -->|"2. A points to B"| B["B: new"]
  B -->|"1. B points to C"| C
```

```text
Insert X after node P:      Delete the node after P:
X.next = P.next             P.next = P.next.next
P.next = X
```

The order matters: if you change P.next first, the rest of the list is lost.

| | Array | Linked list |
|---|---|---|
| Go to item i | O(1) | O(n) |
| Insert at the front | O(n) | O(1) |
| Extra space | None | Pointers |
| Cache | Friendly | Not friendly |

**Reverse a list** with three pointers: previous, current, next. **Find a loop** with one slow and one fast pointer: they meet if there is a loop (**Floyd**).

### XOR linked list

A doubly linked list with **one** pointer field: store previous XOR next.

**Worked example.** A–B–C at addresses 4, 6, 9. In B store 4 XOR 9 = 0100 XOR 1001 = 1101 = 13. Coming from A (4): 13 XOR 4 = 9, the address of C. Coming from C (9): 13 XOR 9 = 4.

It saves space, but you must know where you came from.

**Prefix evaluation:** read from **right to left**; push numbers; at an operator take two, the **first** popped is the left one. Example: − × 5 4 / 12 3: 12/3 = 4, 5 × 4 = 20, 20 − 4 = **16**.

## Examples

### Address of an array item

Count how many items come before it, then multiply by the size.

**1.** A[1..16][1..16] starts at 2700 with 8 bytes for each item, stored row by row. Find the address of A[10][8].

<details><summary>Show the working</summary>

- There are 16 rows and 16 columns.
- Items before it: 9 × 16 + 7 = 151
- 2700 + 151 × 8 = **3908**

</details>

**2.** A[0..5][0..16] starts at 1100 with 8 bytes for each item, stored column by column. Find the address of A[2][6].

<details><summary>Show the working</summary>

- There are 6 rows and 17 columns.
- Items before it: 6 × 6 + 2 = 38
- 1100 + 38 × 8 = **1404**

</details>

**3.** A[0..18][0..8] starts at 4600 with 1 byte for each item, stored row by row. Find the address of A[6][4].

<details><summary>Show the working</summary>

- There are 19 rows and 9 columns.
- Items before it: 6 × 9 + 4 = 58
- 4600 + 58 × 1 = **4658**

</details>

**4.** Array A starts at address 3200 and its first index is 0. Each item takes 2 bytes. Find the address of A[2].

<details><summary>Show the working</summary>

- 3200 + (2 − 0) × 2
- **3204**

</details>

**5.** A[0..13][0..13] starts at 1100 with 1 byte for each item, stored column by column. Find the address of A[6][10].

<details><summary>Show the working</summary>

- There are 14 rows and 14 columns.
- Items before it: 10 × 14 + 6 = 146
- 1100 + 146 × 1 = **1246**

</details>

**6.** A[1..8][1..12] starts at 1100 with 4 bytes for each item, stored column by column. Find the address of A[7][9].

<details><summary>Show the working</summary>

- There are 8 rows and 12 columns.
- Items before it: 8 × 8 + 6 = 70
- 1100 + 70 × 4 = **1380**

</details>

**7.** A[1..11][1..13] starts at 3300 with 1 byte for each item, stored column by column. Find the address of A[7][9].

<details><summary>Show the working</summary>

- There are 11 rows and 13 columns.
- Items before it: 8 × 11 + 6 = 94
- 3300 + 94 × 1 = **3394**

</details>

**8.** Array A starts at address 3200 and its first index is 0. Each item takes 1 byte. Find the address of A[4].

<details><summary>Show the working</summary>

- 3200 + (4 − 0) × 1
- **3204**

</details>

**9.** A[1..16][1..20] starts at 2000 with 1 byte for each item, stored column by column. Find the address of A[13][2].

<details><summary>Show the working</summary>

- There are 16 rows and 20 columns.
- Items before it: 1 × 16 + 12 = 28
- 2000 + 28 × 1 = **2028**

</details>

**10.** Array A starts at address 1500 and its first index is 1. Each item takes 4 bytes. Find the address of A[8].

<details><summary>Show the working</summary>

- 1500 + (8 − 1) × 4
- **1528**

</details>

**11.** Array A starts at address 2300 and its first index is 1. Each item takes 8 bytes. Find the address of A[3].

<details><summary>Show the working</summary>

- 2300 + (3 − 1) × 8
- **2316**

</details>

**12.** A[1..14][1..19] starts at 3500 with 4 bytes for each item, stored column by column. Find the address of A[5][7].

<details><summary>Show the working</summary>

- There are 14 rows and 19 columns.
- Items before it: 6 × 14 + 4 = 88
- 3500 + 88 × 4 = **3852**

</details>

**13.** A[1..13][1..8] starts at 4500 with 4 bytes for each item, stored row by row. Find the address of A[11][2].

<details><summary>Show the working</summary>

- There are 13 rows and 8 columns.
- Items before it: 10 × 8 + 1 = 81
- 4500 + 81 × 4 = **4824**

</details>

**14.** Array A starts at address 3300 and its first index is 1. Each item takes 8 bytes. Find the address of A[2].

<details><summary>Show the working</summary>

- 3300 + (2 − 1) × 8
- **3308**

</details>

**15.** Array A starts at address 4500 and its first index is 1. Each item takes 4 bytes. Find the address of A[7].

<details><summary>Show the working</summary>

- 4500 + (7 − 1) × 4
- **4524**

</details>

**16.** A[0..9][0..9] starts at 1700 with 2 bytes for each item, stored row by row. Find the address of A[2][8].

<details><summary>Show the working</summary>

- There are 10 rows and 10 columns.
- Items before it: 2 × 10 + 8 = 28
- 1700 + 28 × 2 = **1756**

</details>

**17.** A[0..7][0..7] starts at 1100 with 8 bytes for each item, stored column by column. Find the address of A[2][5].

<details><summary>Show the working</summary>

- There are 8 rows and 8 columns.
- Items before it: 5 × 8 + 2 = 42
- 1100 + 42 × 8 = **1436**

</details>

**18.** Array A starts at address 1300 and its first index is 1. Each item takes 2 bytes. Find the address of A[3].

<details><summary>Show the working</summary>

- 1300 + (3 − 1) × 2
- **1304**

</details>

**19.** A[1..18][1..17] starts at 2400 with 4 bytes for each item, stored row by row. Find the address of A[4][16].

<details><summary>Show the working</summary>

- There are 18 rows and 17 columns.
- Items before it: 3 × 17 + 15 = 66
- 2400 + 66 × 4 = **2664**

</details>

**20.** Array A starts at address 3600 and its first index is 0. Each item takes 1 byte. Find the address of A[4].

<details><summary>Show the working</summary>

- 3600 + (4 − 0) × 1
- **3604**

</details>

### Infix to postfix and prefix

^ is highest, then × and /, then + and −. ^ works from right to left, the others from left to right.

**1.** Change (A+B)^C to prefix.

<details><summary>Show the working</summary>

- Put each operator in front of its two parts, starting with the one done first.
- **^+ABC**

</details>

**2.** Change A−B−C×D to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| − | − | A |
| B | − | AB |
| − | − | AB− |
| C | − | AB−C |
| × | −× | AB−C |
| D | −× | AB−CD |

- Empty the stack at the end: **AB−CD×−**

</details>

**3.** Change A/(B/C) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| / | / | A |
| ( | /( | A |
| B | /( | AB |
| / | /(/ | AB |
| C | /(/ | ABC |
| ) | / | ABC/ |

- Empty the stack at the end: **ABC//**

</details>

**4.** Change (A/B−(C+D))^E to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| ( | ( | – |
| A | ( | A |
| / | (/ | A |
| B | (/ | AB |
| − | (− | AB/ |
| ( | (−( | AB/ |
| C | (−( | AB/C |
| + | (−(+ | AB/C |
| D | (−(+ | AB/CD |
| ) | (− | AB/CD+ |
| ) | empty | AB/CD+− |
| ^ | ^ | AB/CD+− |
| E | ^ | AB/CD+−E |

- Empty the stack at the end: **AB/CD+−E^**

</details>

**5.** Change A+B×C to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| + | + | A |
| B | + | AB |
| × | +× | AB |
| C | +× | ABC |

- Empty the stack at the end: **ABC×+**

</details>

**6.** Change (A+B)×(C/D) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| ( | ( | – |
| A | ( | A |
| + | (+ | A |
| B | (+ | AB |
| ) | empty | AB+ |
| × | × | AB+ |
| ( | ×( | AB+ |
| C | ×( | AB+C |
| / | ×(/ | AB+C |
| D | ×(/ | AB+CD |
| ) | × | AB+CD/ |

- Empty the stack at the end: **AB+CD/×**

</details>

**7.** Change A×B+(C−D) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| × | × | A |
| B | × | AB |
| + | + | AB× |
| ( | +( | AB× |
| C | +( | AB×C |
| − | +(− | AB×C |
| D | +(− | AB×CD |
| ) | + | AB×CD− |

- Empty the stack at the end: **AB×CD−+**

</details>

**8.** Change A×(B+C)^D to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| × | × | A |
| ( | ×( | A |
| B | ×( | AB |
| + | ×(+ | AB |
| C | ×(+ | ABC |
| ) | × | ABC+ |
| ^ | ×^ | ABC+ |
| D | ×^ | ABC+D |

- Empty the stack at the end: **ABC+D^×**

</details>

**9.** Change A/B−C to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| / | / | A |
| B | / | AB |
| − | − | AB/ |
| C | − | AB/C |

- Empty the stack at the end: **AB/C−**

</details>

**10.** Change (A+B)×C to prefix.

<details><summary>Show the working</summary>

- Put each operator in front of its two parts, starting with the one done first.
- **×+ABC**

</details>

**11.** Change A/(B+C) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| / | / | A |
| ( | /( | A |
| B | /( | AB |
| + | /(+ | AB |
| C | /(+ | ABC |
| ) | / | ABC+ |

- Empty the stack at the end: **ABC+/**

</details>

**12.** Change A×(B−C)−D×E to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| × | × | A |
| ( | ×( | A |
| B | ×( | AB |
| − | ×(− | AB |
| C | ×(− | ABC |
| ) | × | ABC− |
| − | − | ABC−× |
| D | − | ABC−×D |
| × | −× | ABC−×D |
| E | −× | ABC−×DE |

- Empty the stack at the end: **ABC−×DE×−**

</details>

**13.** Change A+(B+C) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| + | + | A |
| ( | +( | A |
| B | +( | AB |
| + | +(+ | AB |
| C | +(+ | ABC |
| ) | + | ABC+ |

- Empty the stack at the end: **ABC++**

</details>

**14.** Change A+(B−C) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| + | + | A |
| ( | +( | A |
| B | +( | AB |
| − | +(− | AB |
| C | +(− | ABC |
| ) | + | ABC− |

- Empty the stack at the end: **ABC−+**

</details>

**15.** Change A×B×C to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| × | × | A |
| B | × | AB |
| × | × | AB× |
| C | × | AB×C |

- Empty the stack at the end: **AB×C×**

</details>

**16.** Change (A+B)×(C−D) to prefix.

<details><summary>Show the working</summary>

- Put each operator in front of its two parts, starting with the one done first.
- **×+AB−CD**

</details>

**17.** Change A−B−(C−D) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| − | − | A |
| B | − | AB |
| − | − | AB− |
| ( | −( | AB− |
| C | −( | AB−C |
| − | −(− | AB−C |
| D | −(− | AB−CD |
| ) | − | AB−CD− |

- Empty the stack at the end: **AB−CD−−**

</details>

**18.** Change A/(B−C) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| / | / | A |
| ( | /( | A |
| B | /( | AB |
| − | /(− | AB |
| C | /(− | ABC |
| ) | / | ABC− |

- Empty the stack at the end: **ABC−/**

</details>

**19.** Change A^B+(C+D) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| A | empty | A |
| ^ | ^ | A |
| B | ^ | AB |
| + | + | AB^ |
| ( | +( | AB^ |
| C | +( | AB^C |
| + | +(+ | AB^C |
| D | +(+ | AB^CD |
| ) | + | AB^CD+ |

- Empty the stack at the end: **AB^CD++**

</details>

**20.** Change (A−B)/(C−D) to postfix.

<details><summary>Show the working</summary>


| Read | Stack | Output |
|---|---|---|
| ( | ( | – |
| A | ( | A |
| − | (− | A |
| B | (− | AB |
| ) | empty | AB− |
| / | / | AB− |
| ( | /( | AB− |
| C | /( | AB−C |
| − | /(− | AB−C |
| D | /(− | AB−CD |
| ) | / | AB−CD− |

- Empty the stack at the end: **AB−CD−/**

</details>

### Evaluating postfix with a stack

Read from left to right. Only one number is left at the end.

**1.** Evaluate the postfix expression 3 5 + 2 5 + +.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- +: 3 + 5 = 8. Stack: 8
- +: 2 + 5 = 7. Stack: 8, 7
- +: 8 + 7 = 15. Stack: 15
- **15**

</details>

**2.** Evaluate the postfix expression 8 8 + 6 +.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- +: 8 + 8 = 16. Stack: 16
- +: 16 + 6 = 22. Stack: 22
- **22**

</details>

**3.** Evaluate the postfix expression 7 5 − 6 2 + −.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- −: 7 − 5 = 2. Stack: 2
- +: 6 + 2 = 8. Stack: 2, 8
- −: 2 − 8 = −6. Stack: −6
- **−6**

</details>

**4.** Evaluate the postfix expression 2 1 ^ 5 9 − +.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- ^: 2 ^ 1 = 2. Stack: 2
- −: 5 − 9 = −4. Stack: 2, −4
- +: 2 + −4 = −2. Stack: −2
- **−2**

</details>

**5.** Evaluate the postfix expression 6 4 8 + ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- +: 4 + 8 = 12. Stack: 6, 12
- ×: 6 × 12 = 72. Stack: 72
- **72**

</details>

**6.** Evaluate the postfix expression 9 8 8 + +.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- +: 8 + 8 = 16. Stack: 9, 16
- +: 9 + 16 = 25. Stack: 25
- **25**

</details>

**7.** Evaluate the postfix expression 5 3 5 × ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- ×: 3 × 5 = 15. Stack: 5, 15
- ×: 5 × 15 = 75. Stack: 75
- **75**

</details>

**8.** Evaluate the postfix expression 4 1 − 1 5 − +.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- −: 4 − 1 = 3. Stack: 3
- −: 1 − 5 = −4. Stack: 3, −4
- +: 3 + −4 = −1. Stack: −1
- **−1**

</details>

**9.** Evaluate the postfix expression 9 3 4 × −.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- ×: 3 × 4 = 12. Stack: 9, 12
- −: 9 − 12 = −3. Stack: −3
- **−3**

</details>

**10.** Evaluate the postfix expression 6 1 / 7 −.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- /: 6 / 1 = 6. Stack: 6
- −: 6 − 7 = −1. Stack: −1
- **−1**

</details>

**11.** Evaluate the postfix expression 7 6 × 6 4 + ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- ×: 7 × 6 = 42. Stack: 42
- +: 6 + 4 = 10. Stack: 42, 10
- ×: 42 × 10 = 420. Stack: 420
- **420**

</details>

**12.** Evaluate the postfix expression 4 9 1 + −.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- +: 9 + 1 = 10. Stack: 4, 10
- −: 4 − 10 = −6. Stack: −6
- **−6**

</details>

**13.** Evaluate the postfix expression 5 5 / 4 9 − −.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- /: 5 / 5 = 1. Stack: 1
- −: 4 − 9 = −5. Stack: 1, −5
- −: 1 − −5 = 6. Stack: 6
- **6**

</details>

**14.** Evaluate the postfix expression 7 5 + 9 +.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- +: 7 + 5 = 12. Stack: 12
- +: 12 + 9 = 21. Stack: 21
- **21**

</details>

**15.** Evaluate the postfix expression 6 7 × 2 ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- ×: 6 × 7 = 42. Stack: 42
- ×: 42 × 2 = 84. Stack: 84
- **84**

</details>

**16.** Evaluate the postfix expression 4 9 × 6 ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- ×: 4 × 9 = 36. Stack: 36
- ×: 36 × 6 = 216. Stack: 216
- **216**

</details>

**17.** Evaluate the postfix expression 1 8 8 − ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- −: 8 − 8 = 0. Stack: 1, 0
- ×: 1 × 0 = 0. Stack: 0
- **0**

</details>

**18.** Evaluate the postfix expression 5 8 − 7 8 + ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- −: 5 − 8 = −3. Stack: −3
- +: 7 + 8 = 15. Stack: −3, 15
- ×: −3 × 15 = −45. Stack: −45
- **−45**

</details>

**19.** Evaluate the postfix expression 4 6 2 + ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- +: 6 + 2 = 8. Stack: 4, 8
- ×: 4 × 8 = 32. Stack: 32
- **32**

</details>

**20.** Evaluate the postfix expression 4 4 / 5 ×.

<details><summary>Show the working</summary>

- Push the numbers. At an operator, take out two. The one taken out first goes on the right.
- /: 4 / 4 = 1. Stack: 1
- ×: 1 × 5 = 5. Stack: 5
- **5**

</details>

### Circular queue

Move the pointers with (x + 1) mod n. Rear shows the next free place.

**1.** A circular queue has 8 places, with front = rear = 0, and one place always stays empty. Do: remove, add 26, add 16, remove, add 32, add 16, add 55, add 35, add 90. Where are front and rear?

<details><summary>Show the working</summary>

- remove: empty, nothing happens
- add 26 at place 0, rear becomes 1
- add 16 at place 1, rear becomes 2
- remove 26, front becomes 1
- add 32 at place 2, rear becomes 3
- add 16 at place 3, rear becomes 4
- add 55 at place 4, rear becomes 5
- add 35 at place 5, rear becomes 6
- add 90 at place 6, rear becomes 7
- **front = 1, rear = 7**, items: 16, 32, 16, 55, 35, 90
- Number of items = (rear − front + 8) mod 8 = 6

</details>

**2.** A circular queue has 6 places, with front = rear = 0, and one place always stays empty. Do: remove, remove, add 13, add 69, add 83, remove, add 50, add 86, remove. Where are front and rear?

<details><summary>Show the working</summary>

- remove: empty, nothing happens
- remove: empty, nothing happens
- add 13 at place 0, rear becomes 1
- add 69 at place 1, rear becomes 2
- add 83 at place 2, rear becomes 3
- remove 13, front becomes 1
- add 50 at place 3, rear becomes 4
- add 86 at place 4, rear becomes 5
- remove 69, front becomes 2
- **front = 2, rear = 5**, items: 83, 50, 86
- Number of items = (rear − front + 6) mod 6 = 3

</details>

**3.** A circular queue has 8 places, with front = rear = 0, and one place always stays empty. Do: add 62, remove, add 82, add 57, add 34, remove, remove, remove, add 81. Where are front and rear?

<details><summary>Show the working</summary>

- add 62 at place 0, rear becomes 1
- remove 62, front becomes 1
- add 82 at place 1, rear becomes 2
- add 57 at place 2, rear becomes 3
- add 34 at place 3, rear becomes 4
- remove 82, front becomes 2
- remove 57, front becomes 3
- remove 34, front becomes 4
- add 81 at place 4, rear becomes 5
- **front = 4, rear = 5**, items: 81
- Number of items = (rear − front + 8) mod 8 = 1

</details>

**4.** A circular queue has 8 places, with front = rear = 0, and one place always stays empty. Do: add 37, add 42, add 19, add 88, add 86, add 42, remove, add 50, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 37 at place 0, rear becomes 1
- add 42 at place 1, rear becomes 2
- add 19 at place 2, rear becomes 3
- add 88 at place 3, rear becomes 4
- add 86 at place 4, rear becomes 5
- add 42 at place 5, rear becomes 6
- remove 37, front becomes 1
- add 50 at place 6, rear becomes 7
- remove 42, front becomes 2
- **front = 2, rear = 7**, items: 19, 88, 86, 42, 50
- Number of items = (rear − front + 8) mod 8 = 5

</details>

**5.** A circular queue has 8 places, with front = rear = 0, and one place always stays empty. Do: add 82, remove, remove, add 84, remove, add 12, add 67, remove, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 82 at place 0, rear becomes 1
- remove 82, front becomes 1
- remove: empty, nothing happens
- add 84 at place 1, rear becomes 2
- remove 84, front becomes 2
- add 12 at place 2, rear becomes 3
- add 67 at place 3, rear becomes 4
- remove 12, front becomes 3
- remove 67, front becomes 4
- **front = 4, rear = 4**, items: none
- Number of items = (rear − front + 8) mod 8 = 0

</details>

**6.** A circular queue has 5 places, with front = rear = 0, and one place always stays empty. Do: remove, remove, add 69, add 71, add 19, add 96, add 88, add 98, add 18. Where are front and rear?

<details><summary>Show the working</summary>

- remove: empty, nothing happens
- remove: empty, nothing happens
- add 69 at place 0, rear becomes 1
- add 71 at place 1, rear becomes 2
- add 19 at place 2, rear becomes 3
- add 96 at place 3, rear becomes 4
- add 88: full, not added
- add 98: full, not added
- add 18: full, not added
- **front = 0, rear = 4**, items: 69, 71, 19, 96
- Number of items = (rear − front + 5) mod 5 = 4

</details>

**7.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: add 50, add 38, remove, add 14, remove, add 75, remove, add 16, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 50 at place 0, rear becomes 1
- add 38 at place 1, rear becomes 2
- remove 50, front becomes 1
- add 14 at place 2, rear becomes 3
- remove 38, front becomes 2
- add 75 at place 3, rear becomes 4
- remove 14, front becomes 3
- add 16 at place 4, rear becomes 5
- remove 75, front becomes 4
- **front = 4, rear = 5**, items: 16
- Number of items = (rear − front + 7) mod 7 = 1

</details>

**8.** A circular queue has 5 places, with front = rear = 0, and one place always stays empty. Do: add 24, remove, add 81, add 87, add 63, remove, remove, remove, add 80. Where are front and rear?

<details><summary>Show the working</summary>

- add 24 at place 0, rear becomes 1
- remove 24, front becomes 1
- add 81 at place 1, rear becomes 2
- add 87 at place 2, rear becomes 3
- add 63 at place 3, rear becomes 4
- remove 81, front becomes 2
- remove 87, front becomes 3
- remove 63, front becomes 4
- add 80 at place 4, rear becomes 0
- **front = 4, rear = 0**, items: 80
- Number of items = (rear − front + 5) mod 5 = 1

</details>

**9.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: add 74, add 66, remove, add 23, add 39, remove, remove, add 85, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 74 at place 0, rear becomes 1
- add 66 at place 1, rear becomes 2
- remove 74, front becomes 1
- add 23 at place 2, rear becomes 3
- add 39 at place 3, rear becomes 4
- remove 66, front becomes 2
- remove 23, front becomes 3
- add 85 at place 4, rear becomes 5
- remove 39, front becomes 4
- **front = 4, rear = 5**, items: 85
- Number of items = (rear − front + 7) mod 7 = 1

</details>

**10.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: remove, add 30, add 96, remove, add 83, remove, add 46, add 26, add 28. Where are front and rear?

<details><summary>Show the working</summary>

- remove: empty, nothing happens
- add 30 at place 0, rear becomes 1
- add 96 at place 1, rear becomes 2
- remove 30, front becomes 1
- add 83 at place 2, rear becomes 3
- remove 96, front becomes 2
- add 46 at place 3, rear becomes 4
- add 26 at place 4, rear becomes 5
- add 28 at place 5, rear becomes 6
- **front = 2, rear = 6**, items: 83, 46, 26, 28
- Number of items = (rear − front + 7) mod 7 = 4

</details>

**11.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: add 42, remove, add 68, add 62, add 93, remove, remove, add 36, add 51. Where are front and rear?

<details><summary>Show the working</summary>

- add 42 at place 0, rear becomes 1
- remove 42, front becomes 1
- add 68 at place 1, rear becomes 2
- add 62 at place 2, rear becomes 3
- add 93 at place 3, rear becomes 4
- remove 68, front becomes 2
- remove 62, front becomes 3
- add 36 at place 4, rear becomes 5
- add 51 at place 5, rear becomes 6
- **front = 3, rear = 6**, items: 93, 36, 51
- Number of items = (rear − front + 7) mod 7 = 3

</details>

**12.** A circular queue has 6 places, with front = rear = 0, and one place always stays empty. Do: add 85, add 34, add 18, add 66, remove, add 74, add 13, remove, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 85 at place 0, rear becomes 1
- add 34 at place 1, rear becomes 2
- add 18 at place 2, rear becomes 3
- add 66 at place 3, rear becomes 4
- remove 85, front becomes 1
- add 74 at place 4, rear becomes 5
- add 13 at place 5, rear becomes 0
- remove 34, front becomes 2
- remove 18, front becomes 3
- **front = 3, rear = 0**, items: 66, 74, 13
- Number of items = (rear − front + 6) mod 6 = 3

</details>

**13.** A circular queue has 6 places, with front = rear = 0, and one place always stays empty. Do: remove, remove, add 50, remove, add 95, add 54, add 91, remove, remove. Where are front and rear?

<details><summary>Show the working</summary>

- remove: empty, nothing happens
- remove: empty, nothing happens
- add 50 at place 0, rear becomes 1
- remove 50, front becomes 1
- add 95 at place 1, rear becomes 2
- add 54 at place 2, rear becomes 3
- add 91 at place 3, rear becomes 4
- remove 95, front becomes 2
- remove 54, front becomes 3
- **front = 3, rear = 4**, items: 91
- Number of items = (rear − front + 6) mod 6 = 1

</details>

**14.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: add 73, remove, remove, add 43, remove, add 96, remove, add 94, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 73 at place 0, rear becomes 1
- remove 73, front becomes 1
- remove: empty, nothing happens
- add 43 at place 1, rear becomes 2
- remove 43, front becomes 2
- add 96 at place 2, rear becomes 3
- remove 96, front becomes 3
- add 94 at place 3, rear becomes 4
- remove 94, front becomes 4
- **front = 4, rear = 4**, items: none
- Number of items = (rear − front + 7) mod 7 = 0

</details>

**15.** A circular queue has 8 places, with front = rear = 0, and one place always stays empty. Do: add 14, add 68, add 56, add 94, remove, remove, add 44, remove, add 47. Where are front and rear?

<details><summary>Show the working</summary>

- add 14 at place 0, rear becomes 1
- add 68 at place 1, rear becomes 2
- add 56 at place 2, rear becomes 3
- add 94 at place 3, rear becomes 4
- remove 14, front becomes 1
- remove 68, front becomes 2
- add 44 at place 4, rear becomes 5
- remove 56, front becomes 3
- add 47 at place 5, rear becomes 6
- **front = 3, rear = 6**, items: 94, 44, 47
- Number of items = (rear − front + 8) mod 8 = 3

</details>

**16.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: add 35, add 59, remove, add 73, add 66, remove, add 70, add 93, add 74. Where are front and rear?

<details><summary>Show the working</summary>

- add 35 at place 0, rear becomes 1
- add 59 at place 1, rear becomes 2
- remove 35, front becomes 1
- add 73 at place 2, rear becomes 3
- add 66 at place 3, rear becomes 4
- remove 59, front becomes 2
- add 70 at place 4, rear becomes 5
- add 93 at place 5, rear becomes 6
- add 74 at place 6, rear becomes 0
- **front = 2, rear = 0**, items: 73, 66, 70, 93, 74
- Number of items = (rear − front + 7) mod 7 = 5

</details>

**17.** A circular queue has 6 places, with front = rear = 0, and one place always stays empty. Do: add 95, remove, remove, remove, remove, remove, add 22, remove, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 95 at place 0, rear becomes 1
- remove 95, front becomes 1
- remove: empty, nothing happens
- remove: empty, nothing happens
- remove: empty, nothing happens
- remove: empty, nothing happens
- add 22 at place 1, rear becomes 2
- remove 22, front becomes 2
- remove: empty, nothing happens
- **front = 2, rear = 2**, items: none
- Number of items = (rear − front + 6) mod 6 = 0

</details>

**18.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: add 81, add 52, remove, add 47, add 44, add 63, add 49, add 86, add 83. Where are front and rear?

<details><summary>Show the working</summary>

- add 81 at place 0, rear becomes 1
- add 52 at place 1, rear becomes 2
- remove 81, front becomes 1
- add 47 at place 2, rear becomes 3
- add 44 at place 3, rear becomes 4
- add 63 at place 4, rear becomes 5
- add 49 at place 5, rear becomes 6
- add 86 at place 6, rear becomes 0
- add 83: full, not added
- **front = 1, rear = 0**, items: 52, 47, 44, 63, 49, 86
- Number of items = (rear − front + 7) mod 7 = 6

</details>

**19.** A circular queue has 7 places, with front = rear = 0, and one place always stays empty. Do: add 31, add 73, add 39, add 41, add 75, add 86, remove, add 18, add 21. Where are front and rear?

<details><summary>Show the working</summary>

- add 31 at place 0, rear becomes 1
- add 73 at place 1, rear becomes 2
- add 39 at place 2, rear becomes 3
- add 41 at place 3, rear becomes 4
- add 75 at place 4, rear becomes 5
- add 86 at place 5, rear becomes 6
- remove 31, front becomes 1
- add 18 at place 6, rear becomes 0
- add 21: full, not added
- **front = 1, rear = 0**, items: 73, 39, 41, 75, 86, 18
- Number of items = (rear − front + 7) mod 7 = 6

</details>

**20.** A circular queue has 6 places, with front = rear = 0, and one place always stays empty. Do: add 75, remove, add 39, add 25, remove, add 75, remove, add 75, remove. Where are front and rear?

<details><summary>Show the working</summary>

- add 75 at place 0, rear becomes 1
- remove 75, front becomes 1
- add 39 at place 1, rear becomes 2
- add 25 at place 2, rear becomes 3
- remove 39, front becomes 2
- add 75 at place 3, rear becomes 4
- remove 25, front becomes 3
- add 75 at place 4, rear becomes 5
- remove 75, front becomes 4
- **front = 4, rear = 5**, items: 75
- Number of items = (rear − front + 6) mod 6 = 1

</details>

## Remember

### Arrays

**Start here.** An array keeps equal-sized items side by side in memory. Because the size is fixed, the address of any item is one calculation. That is why access is O(1).

> 1-D: address of A[i] = base + (i − lower bound) × size

**Two dimensions** must be flattened into one line of memory. For a matrix with R rows and C columns, starting at index 0:

| Order | Address of A[i][j] | Used by |
|---|---|---|
| Row-major | base + (i × C + j) × size | C, C++ |
| Column-major | base + (j × R + i) × size | Fortran, MATLAB |

**Worked example.** A[10][20], base 1000, 4-byte items. A[3][5] in row-major: 1000 + (3 × 20 + 5) × 4 = **1260**. In column-major: 1000 + (5 × 10 + 3) × 4 = **1212**.

**Trap.** If the lower bounds are not 0, subtract them first. For A[1..10][1..20], use i − 1 and j − 1.

**Applications:** matrices, lookup tables, strings, and as the storage for stacks, heaps and hash tables.

### Sparse matrices

**Start here.** If most entries are 0, storing them wastes space. Store only the others.

The matrix with 7 at (0, 2), 4 at (1, 0) and 9 at (2, 3) becomes these *triples*, with a header row for size and count:

| Row | Column | Value |
|---|---|---|
| 3 | 4 | 3 (count) |
| 0 | 2 | 7 |
| 1 | 0 | 4 |
| 2 | 3 | 9 |

- Triples save space when 3 × (t + 1) < rows × columns, where t is the number of non-zero values.
- **Compressed sparse row (CSR)** keeps values, column numbers, and where each row starts. It is good for matrix-vector products.
- **Special shapes.** A lower triangular n × n matrix needs n(n + 1)/2 cells. In row-major with index 0, A[i][j] is at i(i + 1)/2 + j. A tridiagonal matrix needs 3n − 2.

### Stacks

**Start here.** A stack is a pile of plates. The last plate placed is the first one taken: **LIFO**. The Java call stack works in this way.

| Operation | Time | Error to check |
|---|---|---|
| push | O(1) | Overflow |
| pop | O(1) | Underflow |
| peek | O(1) | Empty |

**Uses:** function calls, undo, matching brackets, depth-first search, and expressions.

#### Infix to postfix

Rules: operands go straight to the output. Before pushing an operator, pop those of higher precedence, and also those of equal precedence if the operator is left-associative. `(` is pushed; `)` pops back to `(`.

**Worked example.** A + B × C − D

| Read | Stack | Output |
|---|---|---|
| A | | A |
| + | + | A |
| B | + | A B |
| × | + × | A B |
| C | + × | A B C |
| − | − | A B C × + |
| D | − | A B C × + D |
| end | | **A B C × + D −** |

To evaluate postfix, push operands. On an operator, pop two: the **first** popped is the *right* operand.

**Exam level.** If 1, 2, …, n are pushed in that order, the number of possible pop orders is the Catalan number C(2n, n)/(n + 1). For n = 3 it is 5. The order **3, 1, 2** is impossible: when 3 comes out first, 2 is above 1.

### Queues

**Start here.** A queue is a ticket line: first in, first out (**FIFO**).

A simple array queue wastes the cells left behind at the front. A **circular queue** reuses them.

```mermaid
flowchart LR
  F([front]) --> A[A] --> B[B] --> C[C]
  R([rear]) --> C
  C -.->|"next = (rear + 1) mod n"| X[free]
  X -.->|wraps round| A
```

| Test (one cell kept empty, front = first item, rear = next free cell) | Condition |
|---|---|
| Empty | front = rear |
| Full | (rear + 1) mod n = front |
| Number of items | (rear − front + n) mod n |

- **Deque:** insert and delete at both ends.
- **Queue from two stacks:** push on the first; pop from the second, refilling it when empty. Amortised O(1).

### Priority queues

The item with the best *priority* leaves first, as in a hospital emergency room.

| Implementation | Insert | Remove best |
|---|---|---|
| Unsorted array | O(1) | O(n) |
| Sorted array | O(n) | O(1) |
| Binary heap | O(log n) | O(log n) |
| Fibonacci heap (amortised) | O(1) | O(log n) |

Heaps are explained on the trees page. Uses: Dijkstra, Huffman coding, schedulers.

### Linked lists

**Start here.** Each node holds data and the address of the next node. Nodes can be anywhere in memory, so the list grows easily but has no direct access.

```mermaid
flowchart LR
  H([head]) --> A["10"] --> B["20"] --> C["30"] --> N([null])
```

| Task | Array | Singly linked | Doubly linked |
|---|---|---|---|
| Get item i | O(1) | O(n) | O(n) |
| Insert at the front | O(n) | O(1) | O(1) |
| Delete a given node | O(n) | O(n): needs the previous node | O(1) |
| Extra space per item | None | 1 pointer | 2 pointers |

**Insert after p, in the correct order:** first `new.next = p.next`, then `p.next = new`. The reverse order loses the rest of the list.

**Reverse a list** by moving along with three pointers, `prev`, `cur` and `next`: O(n) time, O(1) space.

**Find a cycle (Floyd).** Move one pointer by 1 and another by 2. They meet if and only if there is a cycle.

**Circular list:** the last node points to the first. With only a *tail* pointer, both insert at front and insert at end are O(1).

### Expert notes

- An array usually beats a linked list in practice even for O(n) scans, since neighbours arrive together in the CPU cache.
- An **XOR linked list** stores previous XOR next, so a doubly linked list needs one pointer field.
- A growing array that **doubles** has amortised O(1) append. Growing by a fixed amount gives O(n) amortised.

## Recall

**A[5][8] is stored in row-major from address 200 with 2-byte items. Where is A[2][3]?**

**238**. 200 + (2 × 8 + 3) × 2.

---

**Convert (A + B) × C − D / E to postfix.**

**A B + C × D E / −**.

---

**A circular queue of size 8 has front = 6 and rear = 2 (next free cell). How many items does it hold?**

**4**. (2 − 6 + 8) mod 8.

---

**How many cells does a 6 × 6 lower triangular matrix need?**

**21**. 6 × 7/2.
