# Logic gates and Boolean algebra

AND, OR, NOT, NAND, NOR, XOR, XNOR and their laws

## Start

### The idea in one minute

Two switches in one line light a bulb only if both are on: that is AND. Two switches side by side light it if either is on: that is OR. A computer is billions of such switches.

### Words you need first

| Word | Meaning |
|---|---|
| **Digital** | works with separate steps, 0 and 1 |
| **Voltage** | electrical push; high is 1 and low is 0 |
| **Gate** | a small circuit with a logical rule |
| **Truth table** | list of all inputs with the output |
| **IC** | many circuits on one chip |

### The whole picture

```mermaid
flowchart TD
R["Logic gates"]
R --> A0["Basic - AND OR NOT"]
R --> A1["Universal - NAND NOR"]
R --> A2["Special - XOR XNOR"]
```

### Digital computers

A digital computer stores and handles everything as 0 and 1: numbers, letters, pictures and sound.

**Advantages**

- Exact copies
- Not much disturbed by small noise
- Can be programmed

**Disadvantages and limits**

- Real-world signals must be converted
- Rounding errors

**Where it is used**

- Phones, banking, control of machines

### Logic gates

A gate takes one or more bits and gives one bit.

**Main points**

- **AND:** 1 if all are 1
- **OR:** 1 if any is 1
- **NOT:** opposite
- **NAND:** NOT of AND
- **NOR:** NOT of OR
- **XOR:** 1 if the inputs differ
- **XNOR:** 1 if they are equal

**Where it is used**

- **AND:** a machine that starts only when it is safe
- **OR:** an alarm on many doors
- **NOT:** a lamp that lights in the dark
- **XOR:** adders and parity checks
- **XNOR:** checking that two codes match
- **NAND and NOR:** latches and memory

### Universal gates

NAND alone, or NOR alone, can build every other gate.

**Example:** NOT from NAND: join both inputs. A NAND A = A′.

**Advantages**

- A factory needs only one kind of gate

**Disadvantages and limits**

- May need more gates in total

### Buffer

A gate that gives out the same bit it gets: Y = A. It makes the signal stronger, not different.

**Picture it:** A loudspeaker: the same words, but louder.

**Main points**

- A three-state buffer can also switch itself off the wire

**Where it is used**

- Feeding many gates, long wires, a shared bus

> **Common mistake:** A buffer has no small circle. With the circle it is a NOT gate.

### Reading a circuit

Write the result after each gate, or try all inputs and compare with the tables you know.

**Example:** A NAND gate followed by a NOT gate gives AND.

> **Common mistake:** Do not guess from the shape. Try 00, 01, 10 and 11.

### Boolean algebra in circuits

Each gate is an operation, so a circuit is an expression. Shorter expression, smaller circuit.

**Advantages**

- **Fewer gates:** cheaper, cooler, faster

### Integrated circuits

Many gates made together on a small piece of silicon.

**Main points**

- **SSI, MSI, LSI, VLSI:** growing number of gates
- **TTL:** common old family
- **ECL:** very fast, hot
- **CMOS:** low power, used today

**Advantages**

- Small, cheap, reliable

**Disadvantages and limits**

- Cannot be repaired inside
- Harmed by heat and static electricity

## Lesson

### About this topic

**On this page too:** [Digital computers and types of computers](/content/paper-2/unit-02/01-logic-gates-and-boolean-algebra.md#digital-computers-and-types-of-computers), with a picture of each type: analog, digital, hybrid, micro, mini, mainframe, super, general and special purpose.

### First walk-through

A computer is made of millions of tiny switches. Each switch is off or on. We write off as **0** and on as **1**. One 0 or 1 is a **bit**. Numbers, letters, photos and songs are all stored as long rows of bits.

**Counting with 0 and 1.** In 235 the places are worth 100, 10 and 1. In binary the places are worth 8, 4, 2 and 1. So 1011 means 8 + 0 + 2 + 1 = 11.

You can press the switches yourself in the [logic lab](/assets/logic-lab.html).

#### The seven logic gates

A **logic gate** takes one or two bits in and gives one bit out. A **truth table** lists every possible input with its output. With n inputs it has 2ⁿ rows.

##### AND: A·B

![AND gate symbol](/assets/diagrams/gate-and.svg)

1 only when both inputs are 1. **Example:** A bank locker that needs your key and the bank’s key.

| A | B | Y |
|---|---|---|
| 0 | 0 | **0** |
| 0 | 1 | **0** |
| 1 | 0 | **0** |
| 1 | 1 | **1** |

##### OR: A + B

![OR gate symbol](/assets/diagrams/gate-or.svg)

1 when at least one input is 1. **Example:** A doorbell with a front button and a back button.

| A | B | Y |
|---|---|---|
| 0 | 0 | **0** |
| 0 | 1 | **1** |
| 1 | 0 | **1** |
| 1 | 1 | **1** |

##### NOT: A′

![NOT gate symbol](/assets/diagrams/gate-not.svg)

The opposite of its one input. **Example:** A fridge light: door closed, light off.

| A | Y |
|---|---|
| 0 | **1** |
| 1 | **0** |

##### NAND: (A·B)′

![NAND gate symbol](/assets/diagrams/gate-nand.svg)

AND, then flipped. 0 only when both inputs are 1. **Example:** An alarm that is quiet only when both doors are shut.

| A | B | Y |
|---|---|---|
| 0 | 0 | **1** |
| 0 | 1 | **1** |
| 1 | 0 | **1** |
| 1 | 1 | **0** |

##### NOR: (A + B)′

![NOR gate symbol](/assets/diagrams/gate-nor.svg)

OR, then flipped. 1 only when both inputs are 0. **Example:** A “room free” sign, lit when neither person is inside.

| A | B | Y |
|---|---|---|
| 0 | 0 | **1** |
| 0 | 1 | **0** |
| 1 | 0 | **0** |
| 1 | 1 | **0** |

##### XOR: A ⊕ B

![XOR gate symbol](/assets/diagrams/gate-xor.svg)

1 when the inputs are different. **Example:** A staircase light with a switch upstairs and one downstairs.

| A | B | Y |
|---|---|---|
| 0 | 0 | **0** |
| 0 | 1 | **1** |
| 1 | 0 | **1** |
| 1 | 1 | **0** |

##### XNOR: A ⊙ B

![XNOR gate symbol](/assets/diagrams/gate-xnor.svg)

1 when the inputs are the same. **Example:** Checking whether two answers match.

| A | B | Y |
|---|---|---|
| 0 | 0 | **1** |
| 0 | 1 | **0** |
| 1 | 0 | **0** |
| 1 | 1 | **1** |

**Universal gates.** NAND and NOR are universal: every other gate can be built from only NANDs, or only NORs. NOT from NAND: join both inputs, so (A·A)′ = A′. A NAND followed by that NOT gives AND.

#### Boolean algebra

Three signs are enough. **A·B** (or AB) means A AND B. **A + B** means A OR B. **A′** means NOT A. The plus sign is not addition: 1 + 1 = 1, because "yes or yes" is still "yes". Work out brackets first, then NOT, then AND, then OR. The full table of laws is in [Boolean algebra](/content/paper-2/unit-01/07-boolean-algebra.md).

**Worked example.** Make A·B + A·B′ smaller.

1. Both parts contain A. Take it out: A·(B + B′).
2. B or not-B is always true, so B + B′ = 1.
3. A·1 = **A**.

We began with two ANDs, an OR and a NOT, and finished with one wire. Fewer gates means a cheaper, faster circuit that uses less power.

**Worked example.** Make A + A′·B smaller.

1. Distribute OR over AND: (A + A′)·(A + B).
2. A + A′ = 1.
3. 1·(A + B) = **A + B**.

**De Morgan's theorem in plain words.** "Not (tea and coffee)" means "no tea, or no coffee", so (A·B)′ = A′ + B′. "Not (tea or coffee)" means "no tea and no coffee", so (A + B)′ = A′·B′. Break the bar and change the sign.

#### How to draw a circuit diagram

Take **Y = A·B + C′**. Work from the inside out and draw from left to right.

1. Write the inputs A, B and C on the left.
2. C has a bar, so C goes through a NOT gate.
3. A and B are multiplied, so they enter an AND gate.
4. The plus sign joins the two results in an OR gate.
5. The wire leaving the OR gate is Y.

![Circuit: A and B enter an AND gate, C enters a NOT gate, and both results enter an OR gate that gives Y](/assets/diagrams/circuit-ab-or-not-c.svg)

**The other way round.** Start at the inputs, write the result on the wire leaving each gate, and carry it to the next gate. The label on the last wire is the expression.

**Exam tip.** De Morgan changes both the letters and the sign. Changing only one of them is the usual wrong option.

**Quick check.** Which gate gives 1 only when its inputs are different?

<details>
<summary>Show the answer</summary>

XOR.

</details>

### Buffer: the gate that changes nothing

A **buffer** gives out the same bit that comes in: **Y = A**. Its symbol is the NOT triangle **without** the small circle.

![Buffer: a triangle without a circle, output Y = A. Three-state buffer: the same triangle with an enable input E on top](/assets/diagrams/buffer-gates.svg)

| A | Y |
|---|---|
| 0 | **0** |
| 1 | **1** |

If nothing changes, why use it? Think of a loudspeaker: it says the same words, but louder.

- **Drive many loads:** one gate can feed only a few inputs (its fan-out). A buffer can feed more.
- **Keep two parts separate:** trouble on one side does not pull down the other side.
- **Repair a weak signal** on a long wire.
- **Add a small delay** when a signal must arrive a little later.

A **three-state buffer** also has an enable input E. With E = 1, Y = A. With E = 0 the output is **disconnected** (called Z, high impedance), as if the wire were cut. So many devices can share one [bus](/content/paper-2/unit-02/05-register-transfer-and-microoperations.md#common-bus-with-multiplexers-and-three-state-buffers), one at a time.

**Remember:** two NOT gates in a row also make a buffer, because (A′)′ = A.

### Applications of logic gates

**Each gate and its usual job**

| Gate | In daily life | In a computer |
|---|---|---|
| AND | A machine that starts only if the guard is closed **and** the button is pressed | Enable: lets a signal pass only when a control line is 1; multiplication of bits; carry of a half adder |
| OR | An alarm that rings if **any** door or window opens | Joins several requests into one, such as interrupt lines |
| NOT | A street light that comes on when there is **no** daylight | Makes the complement; active-low signals |
| NAND | A warning lamp that is off only when all the doors are shut | Universal gate, latches, flash memory (NAND flash) |
| NOR | A "room free" sign, on only when nobody is inside | Universal gate, SR latch, testing whether a result is zero |
| XOR | A stair light with two switches | Sum of an adder, parity, 1's complement, simple encryption |
| XNOR | Checking that two codes match | Equality comparator, parity checking |
| Buffer | A loudspeaker: same words, louder | Driving a long wire or a shared bus |

**What gates build**

```mermaid
flowchart LR
  G["Logic gates"] --> C["Combinational: no memory"]
  G --> S["Sequential: with memory"]
  C --> C1["Adder, subtractor, comparator"]
  C --> C2["Multiplexer, decoder, encoder"]
  S --> S1["Latch, flip-flop"]
  S1 --> S2["Register, counter, SRAM"]
```

Together these blocks make the **ALU**, the **control unit** and the memory of a processor.

**Worked example: a seat-belt alarm.** The alarm A must ring when the engine is on (E = 1) and the belt is not fastened (B = 0). So **A = E·B′**: one NOT gate and one AND gate.

| E | B | A = E·B′ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | **1** |
| 1 | 1 | 0 |

**Worked example: changing chosen bits.** Programs use gates on whole words. The second number is called a **mask**. Take 1011 0110 with the mask 0000 1111.

| Job | Gate | Result |
|---|---|---|
| Keep the last 4 bits, clear the rest | AND | 0000 0110 |
| Set the last 4 bits to 1 | OR | 1011 1111 |
| Flip the last 4 bits | XOR | 1011 1001 |

**Remember:** AND clears, OR sets, XOR flips.

**Worked example: parity.** The sender adds one bit so that the number of 1s is even. For the data 1011 the bit is 1 ⊕ 0 ⊕ 1 ⊕ 1 = **1**, so 10111 is sent. The receiver takes the XOR of all five bits. 0 means that no error was found, and 1 means that a bit changed. Two changed bits cancel out, so parity misses them.

### Signs and other names of the gates

Books use different signs for the same gate. All of these can appear in a question.

| Gate | Signs | Other name |
|---|---|---|
| AND | A·B, AB, A ∧ B | Conjunction |
| OR | A + B, A ∨ B | Disjunction |
| NOT | A′, Ā, ¬A, ~A | Inverter, complement |
| NAND | (AB)′, A ↑ B | Sheffer stroke |
| NOR | (A + B)′, A ↓ B | Peirce arrow |
| XOR | A ⊕ B | Inequality gate |
| XNOR | A ⊙ B, A ↔ B | **Equivalence** or coincidence gate |

**Exam trap.** Some notes print the two arrows the wrong way round. The usual rule is **↑ for NAND** and **↓ for NOR**.

### How many rows, how many functions?

Each new input doubles the table.

| Inputs n | 1 | 2 | 3 | 4 | 5 | 8 | 10 |
|---|---|---|---|---|---|---|---|
| Rows 2ⁿ | 2 | 4 | 8 | 16 | 32 | 256 | 1024 |

Each row can have the output 0 or 1. So n inputs have 2 raised to the power 2ⁿ different functions: 4 for one input, **16** for two inputs and **256** for three.

### Gates with more than two inputs

AND, OR, NAND and NOR extend easily: a 3-input AND gives 1 only when all three are 1. A 3-input **XOR** gives 1 when the number of 1s is **odd**. This is why XOR is used for parity checks.

**Worked example.** A = 1, B = 1, C = 1. XOR: there are three 1s, an odd number, so the output is 1.

### All the laws of Boolean algebra, one by one

Think of A and B as switches. "+" means OR and "·" means AND. Every law has two forms.

| Law | OR form | AND form | In plain words |
|---|---|---|---|
| Commutative | A + B = B + A | A·B = B·A | Order does not matter |
| Associative | (A + B) + C = A + (B + C) | (A·B)·C = A·(B·C) | Grouping does not matter |
| Distributive | A + B·C = (A + B)·(A + C) | A·(B + C) = A·B + A·C | One can be shared over the other |
| Identity | A + 0 = A | A·1 = A | 0 and 1 leave A unchanged |
| Null (domination, annulment) | A + 1 = 1 | A·0 = 0 | 1 wins in OR, 0 wins in AND |
| Idempotent | A + A = A | A·A = A | Repeating changes nothing |
| Complement (inverse) | A + A′ = 1 | A·A′ = 0 | A or its opposite is always on |
| Involution (double negation) | (A′)′ = A | | Two NOTs cancel |
| Absorption | A + A·B = A | A·(A + B) = A | The larger one swallows the smaller |
| Redundant literal | A + A′·B = A + B | A·(A′ + B) = A·B | The A′ is not needed |
| De Morgan | (A + B)′ = A′·B′ | (A·B)′ = A′ + B′ | Break the bar, change the sign |
| Consensus | A·B + A′·C + B·C = A·B + A′·C | (A + B)(A′ + C)(B + C) = (A + B)(A′ + C) | The third part is extra |
| Combining (adjacency) | A·B + A·B′ = A | (A + B)(A + B′) = A | Used in every K-map group |

**Duality:** change + to ·, · to +, 0 to 1 and 1 to 0, and one form becomes the other.

### Commutative, associative and distributive laws, explained

**Commutative:** two switches side by side (OR) or one after another (AND) work the same if you exchange them.

**Associative:** a 3-input OR can be built from two 2-input ORs in any grouping.

```mermaid
flowchart LR
  A1[A] --> G1[OR]
  B1[B] --> G1
  G1 --> G2[OR] --> Y1["(A + B) + C"]
  C1[C] --> G2
```

**Distributive:** A·(B + C) = A·B + A·C looks like school algebra: "tea with (milk or sugar)" = "tea with milk, or tea with sugar". The left side needs 2 gates and the right side 3, so taking out a common letter saves a gate.

The second form, A + B·C = (A + B)·(A + C), is **not** true for ordinary numbers. Prove it:

1. (A + B)(A + C) = A·A + A·C + B·A + B·C
2. A·A = A, so it is A + A·C + A·B + B·C
3. Example: A·(1 + C + B) + B·C = A·1 + B·C = **A + B·C**

**Not every gate is associative.** AND, OR, XOR and XNOR are associative. NAND and NOR are commutative but **not** associative.

**Worked example.** A = 0, B = 0, C = 1. (A NAND B) NAND C = 1 NAND 1 = 0. A NAND (B NAND C) = 0 NAND 1 = 1. The answers differ.

### De Morgan's laws, proved and drawn

![De Morgan's laws as circuits: a NOR gate equals an AND gate with inverted inputs, and a NAND gate equals an OR gate with inverted inputs](/assets/diagrams/de-morgan-circuits.svg)

| A | B | A + B | (A + B)′ | A′·B′ | A·B | (A·B)′ | A′ + B′ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |

Columns 4 and 5 match, and so do columns 7 and 8. That is a full proof.

**In gates:** NOR = AND with both inputs inverted. NAND = OR with both inputs inverted (a "bubbled OR").

**For many letters:** (A + B + C)′ = A′B′C′ and (ABC)′ = A′ + B′ + C′.

**Worked example.** Find the complement of F = A·B′ + C. Break the main bar first: (A·B′)′ · C′. Then (A·B′)′ = A′ + B. So F′ = **(A′ + B)·C′**.

**Worked example.** (A′ + B)′ = A·B′. **Wrong answer to avoid:** A + B′, where the sign was not changed.

### Absorption, idempotent and consensus, proved

- **Idempotent:** A + A = (A + A)·1 = (A + A)(A + A′) = A + A·A′ = A + 0 = A.
- **Absorption:** A + A·B = A·1 + A·B = A·(1 + B) = A·1 = A.
- **Redundant literal:** A + A′·B = (A + A′)(A + B) = 1·(A + B) = A + B.
- **Consensus:** B·C = B·C·(A + A′) = A·B·C + A′·B·C. The first is inside A·B and the second is inside A′·C, so B·C adds nothing.

**Worked example.** Simplify F = A·B + A·(B + C) + B·(B + C).

1. Distribute: A·B + A·B + A·C + B·B + B·C
2. Idempotent: A·B + A·C + B + B·C
3. Absorption: B swallows A·B and B·C
4. F = **B + A·C**

### Laws of XOR and XNOR

![XOR gate built from four NAND gates](/assets/diagrams/nand-xor.svg)

*XOR from exactly 4 NAND gates.*

| Rule | Result |
|---|---|
| A ⊕ 0 | A |
| A ⊕ 1 | A′ |
| A ⊕ A | 0 |
| A ⊕ A′ | 1 |
| A ⊕ B | A·B′ + A′·B |
| A ⊙ B | A·B + A′·B′ = (A ⊕ B)′ |
| A′ ⊕ B | (A ⊕ B)′ |

XOR is commutative and associative. If A ⊕ B = C, then A ⊕ C = B: this is why the same key can encrypt and decrypt.

AND distributes over XOR: A·(B ⊕ C) = A·B ⊕ A·C. OR does not.

### Naming the laws: a favourite question

Recent papers give a list of laws and a list of formulas to match. Look for the **shape**:

| You see | It is |
|---|---|
| The same letters in another order | Commutative |
| Only the brackets move | Associative |
| One letter spread over a bracket | Distributive |
| A letter with 1 or 0, answer A | Identity |
| A letter with 1 or 0, answer 1 or 0 | Domination |
| A letter alone and again inside | Absorption |
| A bar over a whole bracket is broken | De Morgan |
| A letter with itself | Idempotent |
| A letter with its opposite | Complement |

**Trap:** x + y·z = (x + y)·(x + z) is **distributive**, although it looks strange.

### Building other gates from NAND

![NOT, AND and OR gates built only from NAND gates](/assets/diagrams/nand-universal.svg)

*NOT needs 1 NAND, AND needs 2 and OR needs 3.*

| Gate | NAND gates needed |
|---|---|
| NOT | 1 |
| AND | 2 |
| OR | 3 |
| XOR | 4 |
| NOR | 4 |
| XNOR | 5 |

With NOR gates, swap the pairs: OR needs 2, AND needs 3, NAND needs 4, XNOR needs 4 and XOR needs 5.

**Worked example.** OR from NAND: A + B = (A′·B′)′. Two NANDs make A′ and B′, and a third joins them.

### Finding what a circuit does

Write the result on the wire after each gate. Then simplify. These pairs are asked often:

| First gate | Then | Result |
|---|---|---|
| NAND | NOT (or a NAND with joined inputs) | AND |
| NOR | NOT (or a NOR with joined inputs) | OR |
| AND | NOT | NAND |
| Two NOTs on the inputs | NAND | OR |
| Two NOTs on the inputs | NOR | AND |

**Worked example.** What does this circuit do?

![XOR made from three NOR gates and one OR gate](/assets/diagrams/nor-xor.svg)

1. The middle gate gives (X + Y)′ = X′Y′.
2. The upper gate gives (X + X′Y′)′ = (X + Y′)′ = X′Y.
3. The lower gate gives (Y + X′Y′)′ = (Y + X′)′ = XY′.
4. The OR gate gives X′Y + XY′ = **X ⊕ Y**.

The next section opens each of these four lines and names every law.

**Short way in the exam.** Do not simplify. Put in 00, 01, 10 and 11 and compare the four outputs with the tables you know. Here you get 0, 1, 1, 0: XOR.

### The same circuit, every law explained

Four gates, so four parts. In each part the first line only copies the gate. After that, one law is used in each line.

**Part 1: the middle NOR gate.** Its inputs are X and Y.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (X + Y)′ | Rule of the gate: NOR is OR with a bar over everything |
| 2 | **X′·Y′** | De Morgan: break the bar, change the sign, so + becomes · |

**Part 2: the upper NOR gate.** Its inputs are X and the result of part 1, X′Y′.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (X + X′Y′)′ | Rule of the gate: NOR |
| 2 | ((X + X′)·(X + Y′))′ | Distributive, second form: P + QR = (P + Q)(P + R), with P = X, Q = X′ and R = Y′ |
| 3 | (1·(X + Y′))′ | Complement: X + X′ = 1, because one of the two is always 1 |
| 4 | (X + Y′)′ | Identity: 1·P = P |
| 5 | X′·(Y′)′ | De Morgan: break the bar, change the sign |
| 6 | **X′Y** | Involution: two bars cancel, so (Y′)′ = Y |

Steps 2 to 4 together are the **redundant literal** law: P + P′Q = P + Q. Once you know it, do them in one line: X + X′Y′ = X + Y′.

**Part 3: the lower NOR gate.** Its inputs are Y and X′Y′. It is part 2 with the letters exchanged.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (Y + X′Y′)′ | Rule of the gate: NOR |
| 2 | ((Y + X′)·(Y + Y′))′ | Distributive, second form |
| 3 | ((Y + X′)·1)′ | Complement: Y + Y′ = 1 |
| 4 | (Y + X′)′ | Identity: P·1 = P |
| 5 | Y′·(X′)′ | De Morgan: break the bar, change the sign |
| 6 | Y′X | Involution: two bars cancel |
| 7 | **XY′** | Commutative: the order in AND does not matter |

**Part 4: the OR gate.** Its inputs are X′Y and XY′.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | X′Y + XY′ | Rule of the gate: OR joins the two results |
| 2 | **X ⊕ Y** | Definition of XOR: exactly one of the two is 1 |

**Check every wire with numbers.** A table catches any mistake in the algebra.

| X | Y | Middle (X + Y)′ | Upper | Lower | Output |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | **0** |
| 0 | 1 | 0 | 1 | 0 | **1** |
| 1 | 0 | 0 | 0 | 1 | **1** |
| 1 | 1 | 0 | 0 | 0 | **0** |

**A second way for part 2.** Use De Morgan first, and the distributive law after it. The answer must be the same.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (X + X′Y′)′ | Rule of the gate: NOR |
| 2 | X′·(X′Y′)′ | De Morgan: break the bar, change the sign |
| 3 | X′·(X + Y) | De Morgan inside, then involution |
| 4 | X′X + X′Y | Distributive, first form: open the bracket |
| 5 | 0 + X′Y | Complement: X′X = 0 |
| 6 | **X′Y** | Identity: 0 + P = P |

### How an expert chooses the next law

Look at the expression from top to bottom of this list. Use the first line that fits, then start again.

| What you see | Do this | Law |
|---|---|---|
| A long bar over + or · | Break it first | De Morgan |
| Two bars on the same thing | Remove both | Involution |
| P next to P′ | Write 1 for +, 0 for · | Complement |
| 1 or 0 in the expression | Remove it, or let it win | Identity, domination |
| The same term twice | Keep one | Idempotent |
| P + PQ | Write P | Absorption |
| P + P′Q | Write P + Q | Redundant literal |
| PQ + PQ′ | Write P | Combining |
| PQ + P′R + QR | Remove QR | Consensus |
| (P + Q)(P + R) | Write P + QR | Distributive, second form |
| P′Q + PQ′, or PQ + P′Q′ | Write P ⊕ Q, or P ⊙ Q | Definition of XOR, XNOR |

**Mistakes that cost marks**

- (A + B)′ is **not** A′ + B′. The sign must change too.
- A bar over a group is not the same as a bar over each letter: (AB)′ = A′ + B′, but A′B′ = (A + B)′.
- A + A = A, not 2A. A·A = A, not A².
- You may not "cancel" a letter from both sides as in school algebra.

### Four more circuits, law by law

**Circuit 1: four NAND gates.** G1 has inputs A and B. G2 has A and G1. G3 has B and G1. G4 joins G2 and G3.

![XOR gate built from four NAND gates](/assets/diagrams/nand-xor.svg)

Call the output of G1 "N", so N = (AB)′. Keep N as one letter for as long as you can.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ((A·(AB)′)′·(B·(AB)′)′)′ | The four gates, with N = (AB)′ written out |
| 2 | A·(AB)′ + B·(AB)′ | De Morgan on the outer bar, then involution on both parts |
| 3 | (A + B)·(AB)′ | Distributive: take N = (AB)′ out |
| 4 | (A + B)·(A′ + B′) | De Morgan on (AB)′ |
| 5 | AA′ + AB′ + BA′ + BB′ | Distributive: open both brackets |
| 6 | 0 + AB′ + A′B + 0 | Complement: AA′ = 0 and BB′ = 0 |
| 7 | AB′ + A′B | Identity: drop each 0 |
| 8 | **A ⊕ B** | Definition of XOR |

**Circuit 2: four NOR gates in the same shape.** G1 has A and B. G2 has A and G1. G3 has B and G1. G4 is a NOR of G2 and G3.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ((A + (A + B)′)′ + (B + (A + B)′)′)′ | The four gates |
| 2 | (A + (A + B)′)·(B + (A + B)′) | De Morgan on the outer bar, then involution on both parts |
| 3 | AB + (A + B)′ | Distributive, second form backwards: (P + R)(Q + R) = PQ + R |
| 4 | AB + A′B′ | De Morgan |
| 5 | **A ⊙ B** | Definition of XNOR |

So four NANDs in this shape give **XOR**, and four NORs give **XNOR**.

**Circuit 3: two NAND gates feed a third.** The inputs are A, B and C, D.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ((AB)′·(CD)′)′ | The three gates |
| 2 | ((AB)′)′ + ((CD)′)′ | De Morgan: break the bar, change the sign |
| 3 | **AB + CD** | Involution: two bars cancel |

**Rule:** a NAND–NAND circuit is the same as **AND–OR**. In the same way, NOR–NOR is the same as **OR–AND**.

**Circuit 4: an AND gate joins an OR gate and a NAND gate.** Both have the inputs A and B.

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A + B)·(AB)′ | The three gates |
| 2 | (A + B)·(A′ + B′) | De Morgan |
| 3 | AA′ + AB′ + A′B + BB′ | Distributive |
| 4 | AB′ + A′B | Complement, then identity |
| 5 | **A ⊕ B** | Definition of XOR |

In words: "at least one, but not both". That is exactly XOR.

### Naming a gate from its waves

Some questions show no table, only signals that go up (1) and down (0) in time. Cut the picture into equal steps and read one step at a time.

![Waves of A, B and Y: Y is low only while A and B are both high, so the gate is NAND](/assets/diagrams/gate-from-waves.svg)

| Step | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| A | 0 | 0 | 1 | 1 | 0 | 1 |
| B | 0 | 1 | 0 | 1 | 1 | 1 |
| Y | 1 | 1 | 1 | **0** | 1 | **0** |

Y is 0 only when both are 1, so it is a **NAND** gate. Ask "when is the output different from the rest?":

| The output is | Gate |
|---|---|
| 1 only when both are 1 | AND |
| 0 only when both are 0 | OR |
| 0 only when both are 1 | NAND |
| 1 only when both are 0 | NOR |
| 1 when they differ | XOR |
| 1 when they are equal | XNOR |

### From a truth table to an expression

1. Take only the rows with output **1**.
2. In each row write a letter as it is for 1, and with a bar for 0. Join them with AND.
3. Join the rows with OR. This is the **sum of products (SOP)**.

**Worked example.** The output is 1 only for xyz = 001, 100 and 110.

- 001 gives x′y′z, 100 gives xy′z′, and 110 gives xyz′.
- F = x′y′z + xy′z′ + xyz′. The last two join: F = **x′y′z + xz′**.

### Does the answer need every letter?

Sometimes a letter disappears. Then the output is **independent of** that letter: changing it changes nothing.

**Worked example.** F = PQ + P′R + PQ′ + QR.

1. PQ + PQ′ = P, so F = P + P′R + QR.
2. P + P′R = P + R, so F = P + R + QR.
3. R swallows QR. F = **P + R**, independent of Q.

An expression that is always 1 is a **tautology**: for example A + B + A′ = 1 + B = 1. One that is always 0 is a **contradiction**: A·B·A′ = 0.

**Quick test:** if a sum holds both a letter and its opposite, each standing alone, the answer is 1 at once.

### XOR of hexadecimal numbers

Work digit by digit. Each hexadecimal digit is 4 bits, and there is no carry.

**Worked example.** 3A7C ⊕ 5F81.

| | 3 | A | 7 | C |
|---|---|---|---|---|
| First | 0011 | 1010 | 0111 | 1100 |
| Second (5F81) | 0101 | 1111 | 1000 | 0001 |
| XOR | 0110 | 0101 | 1111 | 1101 |
| Answer | **6** | **5** | **F** | **D** |

**Shortcuts:** a digit ⊕ 0 stays the same, a digit ⊕ itself is 0, and a digit ⊕ F is **15 minus the digit** (all 4 bits flip). So if the answer is FFFF, each pair of digits adds to 15: 27B4 ⊕ D84B = FFFF.

### What is an integrated circuit?

An **integrated circuit (IC)**, or **chip**, is a whole circuit made on one small piece of **silicon**. Transistors, diodes, resistors and their wires are made together, not joined one by one.

```mermaid
flowchart LR
  R["Integrated circuits"] --> A["Digital: gates, counters, CPU, memory"]
  R --> B["Analog: amplifier, voltage regulator"]
  R --> C["Mixed: timer, ADC and DAC"]
```

**Features:** very small, sealed in a plastic or ceramic case, joined to the board by metal pins, and made in thousands at a time.

| Advantages | Disadvantages |
|---|---|
| Small and light | If one part fails, the whole chip is replaced |
| Cheap when many are made | The first design costs a lot |
| Uses little power and is fast, because the wires are short | Can handle only limited power and heat |
| Reliable: no hand-made joints inside | Large capacitors and coils are hard to put inside |

**More limits**

- A coil (inductor) can hardly be made inside an ordinary chip. It is joined outside.
- Resistors inside a chip change their value with heat more than good separate ones do.
- An ordinary logic chip works at a low voltage, such as 5 V or less, and high voltage destroys it.
- Some class notes say that a chip can handle only about **10 W**. This is an old figure for small chips. Many desktop processors today use more than 50 W, and they need a metal cooler and a fan.

**Applications:** computers, phones, TVs, cars, medical machines, bank cards.

| Chip | Its job |
|---|---|
| Logic gate chip | Gives an output from its inputs, such as AND or NAND |
| Timer | Makes a delay or a steady wave |
| Op-amp | Makes a small signal larger |
| Voltage regulator | Gives a steady DC voltage |
| Memory, processor | Stores data and runs programs |

**How it began**

| Year | Step |
|---|---|
| 1947 | First transistor at Bell Labs, by John Bardeen and Walter Brattain in William Shockley's group. The three shared the 1956 Nobel Prize in Physics |
| 1958 | Jack Kilby (Texas Instruments) shows the first working integrated circuit |
| 1959 | Robert Noyce (Fairchild) designs a silicon chip with its wiring on the surface, which is easy to make in large numbers |
| 1971 | Intel 4004, the first microprocessor sold as one chip |

### Parts inside a chip: transistor, diode, capacitor, resistor

![Symbols of a resistor, capacitor, diode and NPN transistor](/assets/diagrams/component-symbols.svg)

#### Transistor

- **Feature:** a small current or voltage controls a larger one.
- **Advantage:** tiny, fast switch with no moving parts.
- **Disadvantage:** damaged by heat or too much voltage.
- **Used in:** gates, memory, amplifiers.

#### Diode

- **Feature:** lets current pass one way only.
- **Advantage:** simple and cheap.
- **Disadvantage:** loses about 0.7 V (silicon).
- **Used in:** AC to DC, protection, LED light.

#### Capacitor

- **Feature:** stores charge for a short time.
- **Advantage:** charges and gives back energy quickly.
- **Disadvantage:** leaks, so it cannot hold for long.
- **Used in:** DRAM cells, smoothing a supply, timing.

#### Resistor

- **Feature:** limits the current.
- **Advantage:** cheap and steady.
- **Disadvantage:** wastes energy as heat.
- **Used in:** protecting LEDs, setting voltages.

**Transistor as a switch.** This is how a chip makes a gate.

![Transistor as a switch, which makes a NOT gate: input 0 gives output 1, and input 1 gives output 0](/assets/diagrams/transistor-switch.svg)

**BJT and MOSFET.** A **BJT** is controlled by a current and has a base, a collector and an emitter. A **MOSFET** is controlled by a voltage and has a gate, a drain and a source. Today's processors use MOSFETs, in **CMOS** pairs.

**Capacitor in time.** With a resistor R, a capacitor C charges in a known way. That makes timers possible.

![Capacitor charging: the voltage reaches 63 percent after one time constant RC and about 99 percent after five](/assets/diagrams/capacitor-charging.svg)

**DRAM link.** One bit of DRAM is one transistor and one capacitor. The charge leaks, so the memory must be **refreshed**. SRAM uses flip-flops, usually 6 transistors, and needs no refresh.

### Integrated circuits and logic families

An **integrated circuit (IC)** is a small chip holding many gates. Chips are grouped by size: SSI (under about 10 gates), MSI, LSI and VLSI (many thousands or more).

```mermaid
flowchart TD
  N0["SSI: up to about 10 gates"] --> N1
  N1["MSI: tens to hundreds"] --> N2
  N2["LSI: thousands"] --> N3
  N3["VLSI: very many, as in a processor"]
```

- **TTL:** older standard. **ECL:** very fast, uses much power. **CMOS:** uses very little power when idle, so it is used in phones and computers.
- **Fan-out:** how many gate inputs one output can drive.
- **Propagation delay:** the time a gate takes to react.
- **Noise margin:** how much disturbance is allowed before 0 and 1 are confused.

**Positive logic** treats the high voltage as 1. **Negative logic** treats the low voltage as 1. A positive AND gate is a negative OR gate.

### 8-pin and 16-pin chips

A common case is the **DIP** (dual in-line package): two rows of pins. A small **notch** or dot shows where pin 1 is. Look from above with the notch at the top. Pin 1 is at the top left. Count **down the left side and up the right side**.

![Pin numbers of an 8-pin chip (555 timer) and a 16-pin chip (74138 decoder), counted from the notch](/assets/diagrams/dip-8-and-16.svg)

| Point | 8-pin | 16-pin |
|---|---|---|
| Pins on each side | 4 | 8 |
| Pins left for signals, after power and ground | 6 | 14 |
| Good for | One small job | Several inputs and outputs |
| Examples | 555 timer, 741 amplifier | 74138 decoder, 74151 multiplexer |
| Advantage | Small, cheap, easy to wire | More functions in one chip |
| Disadvantage | Few signals | Takes more space and more wires |

- **More pins do not mean a faster or better chip.** They mean more connections.
- In many 16-pin logic chips pin 8 is ground and pin 16 is the supply. This is common but not a law, so always read the **datasheet**.
- Simple gate chips such as the 7400 (four NAND gates) have **14** pins: 4 gates × 3 pins + supply + ground = 14.

### Through-hole (THT) and surface-mount (SMD) parts

These are two ways to fix a part to a circuit board. They say how it is **mounted**, not what it does. The same chip is often sold in both forms.

![Through-hole part with legs going through the board and solder below, and a surface-mount part soldered on top](/assets/diagrams/tht-and-smd.svg)

#### Through-hole technology (THT)

- **Feature:** long metal legs go through drilled holes, and are soldered on the other side.
- **Advantage:** a strong joint; easy to solder, change and test by hand; fits a breadboard.
- **Disadvantage:** large; every hole must be drilled; slower to make in a factory.
- **Used in:** learning kits, trial circuits, power supplies, connectors that are pulled often.

#### Surface-mount device (SMD)

**SMD** is the part. **SMT** (surface-mount technology) is the method.

- **Feature:** very short legs or pads are soldered on the surface, with no holes.
- **Advantage:** very small and light; both sides of the board can be used; machines place it fast; better at high speed.
- **Disadvantage:** hard to solder and repair by hand; the joint is weaker under force; tiny parts are hard to read.
- **Used in:** phones, laptops, watches, almost all modern boards.

| Point | THT | SMD |
|---|---|---|
| Holes in the board | Needed | Not needed |
| Size | Larger | Smaller |
| Mechanical strength | Higher | Lower |
| Assembly | By hand or slower machines | Fast machines |
| Repair by hand | Easy | Hard |
| Usual cases | DIP | SOIC, QFP, BGA |

Many boards use both: SMD for most parts, and THT for heavy ones such as power sockets.

### Analog, linear and digital integrated circuits

Chips are grouped by the kind of signal they work with. An **analog** signal changes smoothly, like the volume of a voice. A **digital** signal has only two levels, 0 and 1.

![An analog signal takes any value in a range; a digital signal takes only two levels, 1 and 0](/assets/diagrams/analog-and-digital-signal.svg)

#### Analog integrated circuit

- **Feature:** works with signals that can take any value in a range.
- **Advantage:** connects directly to the real world: sound, light, heat, radio.
- **Disadvantage:** noise is added at each step and is hard to remove; the design is difficult.
- **Used in:** sensors, radio, audio, power supplies.

#### Linear integrated circuit

An analog chip whose output is **proportional** to its input: double the input and the output doubles. Many books use "linear IC" and "analog IC" for the same thing.

- **Feature:** keeps the shape of the signal and changes only its size.
- **Advantage:** little change in the shape of the signal; one chip replaces many parts.
- **Disadvantage:** works well only inside its limits. Beyond the supply voltage the wave is cut flat (**clipping**).
- **Used in:** operational amplifiers (741, LM358), audio amplifiers, voltage regulators.

**Exam trap.** All linear ICs are analog, but not every analog IC is linear. A comparator takes analog inputs, but its output jumps between two levels.

#### Digital integrated circuit

- **Feature:** works with only two levels, 0 and 1, and is built from logic gates.
- **Advantage:** not easily upset by noise; easy to store, copy and program; millions of gates fit in one chip.
- **Disadvantage:** the real world must first be changed to numbers by an ADC, with a small rounding error.
- **Used in:** processors, memory, counters, the 74-series logic chips.

| Point | Analog or linear IC | Digital IC |
|---|---|---|
| Signal | Any value | 0 or 1 |
| Basic part | Amplifier | Logic gate |
| Transistors work as | Amplifiers | Switches |
| Effect of noise | Changes the signal | Mostly ignored |
| Design | Harder, by hand | Easier, with software |
| Examples | 741, 7805 | 7400, 8085, RAM |

**Mixed-signal** chips hold both kinds, such as ADC, DAC and phone chips. The 555 timer also uses both ideas inside.

### Operational amplifier (op-amp)

An **op-amp** is a linear chip that makes the **difference** between its two inputs much larger.

![Operational amplifier: the symbol with its two inputs, and the inverting amplifier with gain minus Rf over Rin](/assets/diagrams/operational-amplifier.svg)

- The **−** input is **inverting**: a rise there makes the output fall.
- The **+** input is **non-inverting**: a rise there makes the output rise.

- **Feature:** very large gain, very high input resistance, and low output resistance.
- **Advantage:** one cheap chip can do many jobs; two resistors set the gain exactly.
- **Disadvantage:** the output cannot go beyond the supply voltage, and the gain falls at high frequency.
- **Used in:** microphones, sensors, medical machines, filters, comparing two voltages.

**Inside, in order:** a **differential amplifier** (finds the difference) → a **gain stage** (makes it larger) → a **level shifter** (brings the middle voltage back to 0) → an **output stage** (gives the current). The stages are joined directly, without capacitors, so it can amplify both AC and DC.

**Where the name comes from:** John R. Ragazzini and others used it in a 1947 paper, for amplifiers that did mathematical **operations** such as adding.

**Ideal op-amp:** gain, input resistance and bandwidth are infinite, and output resistance is zero. A real one only comes near this.

| Circuit | Gain | What it does |
|---|---|---|
| Inverting | −Rf ÷ Rin | Larger and turned upside down |
| Non-inverting | 1 + Rf ÷ Rin | Larger, same way up |
| Voltage follower | 1 | Same voltage, but can drive more current |
| Comparator | No feedback | Says which input is higher |

**Worked example.** Rf = 100 kΩ and Rin = 10 kΩ. The inverting gain is −10, so 0.2 V in gives **−2 V** out. The non-inverting gain is 1 + 10 = 11, so 0.2 V gives **2.2 V**.

**The 741 (8 pins):** 2 = inverting input, 3 = non-inverting input, 6 = output, 7 = +V, 4 = −V. Pins 1 and 5 correct small errors, and pin 8 is not used.

### Common chips: amplifier, oscillator, timer, counter and others

![An amplifier makes a small signal larger; an oscillator makes a repeating signal from a steady supply](/assets/diagrams/amplifier-and-oscillator.svg)

![A timer gives one pulse of a fixed length after a trigger; a counter counts the pulses that arrive](/assets/diagrams/timer-and-counter.svg)

#### Amplifier (741)

- **Feature:** makes a weak signal larger.
- **Advantage:** useful with tiny signals.
- **Disadvantage:** also makes noise larger.
- **Used in:** microphones, sensors.

#### Oscillator

- **Feature:** makes a repeating wave with no input signal.
- **Advantage:** a steady clock, very exact with a quartz crystal.
- **Disadvantage:** the speed can move a little with heat.
- **Used in:** the clock of a computer, radio, watches.

#### Timer (555)

- **Feature:** gives a delay or regular pulses.
- **Advantage:** cheap, few parts needed.
- **Disadvantage:** less exact than a crystal.
- **Used in:** delay lamps, flashing lights.

#### Counter (7490)

- **Feature:** counts pulses.
- **Advantage:** simple and reliable.
- **Disadvantage:** has a largest count, then starts again.
- **Used in:** clocks, visitor counters.

#### Voltage regulator (7805)

- **Feature:** gives a steady 5 V.
- **Advantage:** protects other chips.
- **Disadvantage:** wastes extra voltage as heat.
- **Used in:** power supplies.

#### ADC and DAC

- **Feature:** change analog to digital, and back.
- **Advantage:** let a computer hear and speak.
- **Disadvantage:** small rounding errors.
- **Used in:** sound cards, sensors.

#### Memory chip

- **Feature:** stores bits.
- **Advantage:** large storage in a small space.
- **Disadvantage:** rAM forgets without power.
- **Used in:** RAM, pen drives.

**Worked example.** A 555 timer gives one pulse of t = 1.1 × R × C. With R = 100 kΩ and C = 10 µF: 1.1 × 100,000 × 0.00001 = **1.1 seconds**.

**Timer or counter?** Both count pulses. A **timer** counts pulses of a known clock, so it measures time. A **counter** counts outside events, which may come at any moment.

### Microprocessor and microcontroller

![A microprocessor needs memory and input-output chips outside; a microcontroller has them all on one chip](/assets/diagrams/microprocessor-microcontroller.svg)

| Point | Microprocessor | Microcontroller |
|---|---|---|
| Is | A CPU on one chip | A small computer on one chip |
| RAM, ROM, I/O | Outside, on other chips | Inside the same chip |
| Speed | High | Lower |
| Cost and power | Higher | Low |
| Made for | Many different programs | One fixed job |
| Advantage | Powerful; memory can be added | Cheap, small, works on a battery |
| Disadvantage | Needs many other chips | Little memory and power; hard to expand |
| Examples | 8085, 8086, Intel Core | 8051, AVR (Arduino Uno), PIC |
| Used in | Computers, servers | Washing machine, remote control, toys, smart meters |

An **SoC** (system on a chip) goes further: a phone chip holds a strong CPU, graphics, modem and more.

### How a chip is made

```mermaid
flowchart TD
  A["1. Specification: what must it do?"] --> B["2. Architecture: main blocks"]
  B --> C["3. Logic design: written in VHDL or Verilog"]
  C --> D["4. Circuit design: gates and transistors"]
  D --> E["5. Physical design: place and wire them"]
  E --> F["6. Checks before making"]
  F --> G["7. Fabrication on a silicon wafer"]
  G --> H["8. Cut, pack and test"]
  H --> I["Finished chip"]
```

The three checks in step 6:

- **DRC** (design rule check): are the shapes wide enough and far enough apart to be made?
- **LVS** (layout versus schematic): does the drawing match the planned circuit?
- **ERC** (electrical rule check): are there short circuits or loose wires?

A mistake found on paper is cheap. A mistake found after fabrication costs a lot, so most of the time goes into checking.

### Digital computers and types of computers

**How this topic joins digital logic.** A digital computer is built from the gates on this page, step by step:

```mermaid
flowchart LR
  T["Transistor: a switch"] --> G["Logic gate"]
  G --> B["Adder, multiplexer, flip-flop"]
  B --> R["ALU, registers, control unit"]
  R --> C["CPU"]
  C --> D["Digital computer"]
```

Micro, mini, mainframe and supercomputers are all digital. They use the same kinds of gates. What changes is how many processors and how much memory they have, and how many people they serve.

Computers are grouped in three ways: by **how they work**, by **size and power**, and by **purpose**. The sheet shows every type. Each one is explained with its own picture below.

![Types of computer in one picture. By working: analog, digital, hybrid. By size: micro, mini, mainframe, super. By purpose: general, special. Other names: workstation, server, embedded](/assets/diagrams/computer-types-sheet.svg)

```mermaid
flowchart LR
  C["Computers"] --> W["By working"]
  C --> S["By size"]
  C --> P["By purpose"]
  W --> W1["Analog, digital, hybrid"]
  S --> S1["Micro, mini, mainframe, super"]
  P --> P1["General, special"]
```

**1. By how they work**

| | Analog | Digital | Hybrid |
|---|---|---|---|
| Handles | Values that change smoothly: speed, pressure, temperature | Separate values, 0 and 1 | Both |
| Main job | **Measures** | **Counts** and calculates | Measures, then calculates |
| Accuracy | Lower | High | High |
| Memory | Little or none | Large | Yes |
| Examples | Needle speedometer, slide rule | Laptop, phone, calculator | Patient monitor in a hospital, petrol pump, flight simulator, factory process control |

*Picture it.* A clock with moving hands shows time smoothly: analog. A clock with number digits jumps from 10:41 to 10:42: digital.

*Hybrid example.* A hospital monitor picks up the heartbeat as a smooth signal, changes it to numbers, and sounds an alarm if the rate is unsafe.

**2. By size and power**

| Type | Users | Where it is used | Examples |
|---|---|---|---|
| **Microcomputer** (personal computer) | Usually one | Home, office, classroom | Desktop, laptop, tablet, phone |
| **Minicomputer** (midrange) | Tens to a few hundred | Small and medium firms, laboratories | DEC PDP-8 and PDP-11, IBM AS/400 |
| **Mainframe** | Thousands at the same time | Banks, railway booking, insurance, census | IBM Z series |
| **Supercomputer** | A few very large jobs | Weather forecast, space, nuclear and medical research | PARAM (India, C-DAC), Cray, Frontier |

**Order of power:** micro < mini < mainframe < super.

**Mainframe or supercomputer?** A mainframe does **very many small jobs** together, such as bank payments. A supercomputer does **one huge calculation** as fast as possible. Its speed is given in **FLOPS** (floating-point operations per second); a mainframe's is often given in **MIPS** (million instructions per second).

**Other names you will meet**

- **Workstation:** a strong single-user computer for design, engineering and film work.
- **Server:** a computer that gives a service (files, web pages, mail) to other computers.
- **Embedded computer:** a small computer inside another machine, such as a washing machine or a car.

**3. By purpose**

- **General purpose:** does many jobs when you change the program, like a laptop.
- **Special purpose:** made for one job, like a cash machine or a traffic-light controller. It is quick at that job but cannot easily do another.

**Exam trap.** "Mini" does not mean the smallest. A **micro**computer is smaller than a **mini**computer.

### Analog computer

![Analog computer: a needle speedometer, a thermometer and a smooth signal](/assets/diagrams/computer-analog.svg)

An **analog computer** works with values that change smoothly, such as speed, heat, pressure or voltage. It does not count. It **measures**, and shows the result on a dial or a scale.

- **Features:** works with a continuous signal, gives the result at once, has little or no memory
- **Advantages:** very fast for the one job it does; good for things that change all the time; no need to turn the signal into numbers
- **Disadvantages:** less exact, because you read a needle; hard to store results; each machine does only one kind of work
- **Uses:** measuring in vehicles, laboratories and factories
- **Examples:** needle speedometer, mercury thermometer, slide rule, planimeter, and the differential analyser of the 1930s, which solved equations with turning wheels

**Exam note.** Books give the thermometer and the speedometer as examples of analog computers. Strictly, they are analog **measuring instruments**. Choose them if the question asks for an analog example. A thermometer with a number display is digital.

### Digital computer

![Digital computer: a calculator, and a signal that is only 0 or 1](/assets/diagrams/computer-digital.svg)

A **digital computer** turns everything into the two digits **0 and 1**. It **counts** and calculates with them. Almost every computer you use is digital.

- **Features:** works with separate values, follows a stored program, has a large memory
- **Advantages:** exact; stores a lot; one machine can do many jobs; data can be copied without loss
- **Disadvantages:** a real signal such as sound must first be changed into numbers; it needs programs; a very small rounding error is possible
- **Uses:** office work, banking, teaching, internet, science
- **Examples:** laptop, desktop, phone, calculator, digital watch, mainframe

**Main parts of a digital computer**

```mermaid
flowchart LR
  I["Input: keyboard, mouse"] --> C["CPU: control unit and ALU"]
  C --> O["Output: screen, printer"]
  C <--> M["Memory: RAM"]
  M <--> S["Storage: SSD, hard disk"]
```

**Micro, mini, mainframe and super are all sizes of digital computer.** So one machine can have three names: a laptop is digital by working, micro by size and general by purpose.

### Hybrid computer

![Hybrid computer: a hospital patient monitor that shows a smooth heartbeat wave and exact numbers](/assets/diagrams/computer-hybrid.svg)

A **hybrid computer** has both parts. The analog part **measures** a smooth signal. The digital part **calculates**, stores and shows numbers.

- **Features:** takes in a smooth signal and gives an exact number; works at the same moment as the event (real time)
- **Advantages:** joins the speed of analog with the accuracy and memory of digital
- **Disadvantages:** costly; harder to build and repair; usually made for one job
- **Uses:** hospitals, aircraft, petrol stations, factories, weather and defence
- **Examples:** patient monitor in intensive care, petrol pump, flight simulator, control of a chemical plant

**How the two parts meet**

```mermaid
flowchart LR
  A["Heartbeat: smooth signal"] --> B["ADC: analog to digital"]
  B --> C["Digital part calculates"]
  C --> D["72 beats a minute"]
  C --> E["DAC: digital to analog"]
  E --> F["Alarm sound"]
```

**ADC** is an analog-to-digital converter. **DAC** does the reverse.

**Three questions to find the type**

| Ask | Yes means |
|---|---|
| Does it only show a needle or a level? | Analog |
| Does it work only with numbers? | Digital |
| Does it sense a smooth signal **and** calculate with numbers? | Hybrid |

### Microcomputer

![Microcomputers: a desktop, a laptop, a tablet and a phone](/assets/diagrams/computer-micro.svg)

A **microcomputer** is small and has a **microprocessor**, a whole CPU on one chip. It is also called a personal computer (PC).

- **Features:** usually one user at a time; fits on a desk, in a bag or in a hand
- **Advantages:** cheap, small, easy to use
- **Disadvantages:** less power and storage than the larger types
- **Uses:** home, school, office, shops
- **Examples:** desktop, laptop, tablet, smartphone; early ones are the Altair 8800, the Apple II and the IBM PC

### Minicomputer

![Minicomputer: one cabinet with lights, switches and tape reels, beside a person](/assets/diagrams/computer-mini.svg)

A **minicomputer** stands between the micro and the mainframe. Tens to a few hundred people can use it together. It is also called a **midrange** computer.

- **Features:** many users, as large as a cupboard
- **Advantages:** costs much less than a mainframe; many people share it
- **Disadvantages:** less power than a mainframe; mostly replaced by servers today
- **Uses:** laboratories, factories, smaller firms
- **Examples:** DEC PDP-8, PDP-11 and VAX, IBM AS/400

**Do not be misled by the name.** Some charts show a tiny laptop above the word "minicomputer". That is wrong: a tiny laptop is a **micro**computer. The first minicomputers were "mini" only beside the room-sized machines of the 1960s.

### Mainframe computer

![Mainframe: a row of tall cabinets beside a person](/assets/diagrams/computer-mainframe.svg)

A **mainframe** serves thousands of users and handles a very large number of small jobs together. It is built to run without a stop.

- **Features:** very large memory, many users, very high reliability
- **Advantages:** handles huge amounts of data safely; parts can often be changed while it runs
- **Disadvantages:** very costly; needs a cooled room and trained staff
- **Uses:** banks, railway and airline booking, insurance, census
- **Examples:** IBM System/360 (1964), IBM Z series

### Supercomputer

![Supercomputer: many rows of cabinets that fill a hall; a person looks small beside them](/assets/diagrams/computer-super.svg)

A **supercomputer** is the fastest type. Many thousands of processors work on **one** huge problem together. This is called parallel processing.

- **Features:** speed measured in FLOPS; fills a hall
- **Advantages:** solves problems that would take other computers years
- **Disadvantages:** extremely costly; uses a great deal of electricity and cooling; needs special programs
- **Uses:** weather and climate, space, nuclear research, new medicines, training AI
- **Examples:** Cray-1 (1976), Frontier and El Capitan (USA), Fugaku (Japan); in India the **PARAM** series of C-DAC, starting with PARAM 8000 in 1991, and Pratyush for weather

**Check the news before the exam.** The list of the fastest supercomputers, **TOP500**, is made twice a year, in June and November, so the first place can change.

### Micro, mini, mainframe and super: the difference

| Point | Micro | Mini | Mainframe | Super |
|---|---|---|---|---|
| Size | Desk, bag or hand | A cupboard | A row of cabinets | A hall |
| Users | Usually one | Tens to a few hundred | Thousands | A few very large jobs |
| Power | Lowest | Medium | High | Highest |
| Cost | Lowest | Medium | High | Highest |
| Best at | Personal work | Work of one department | Very many small jobs | One huge calculation |
| Speed often given in | GHz of the processor | MIPS | MIPS | FLOPS |
| Example | Laptop | PDP-11 | IBM Z | PARAM |

### Workstation, server and embedded computer

These names tell you the **job**. They are not steps in the order of size.

**Workstation**

![Workstation: a strong tower with two screens showing a 3D shape and a graph](/assets/diagrams/computer-workstation.svg)

A strong computer for one person who does heavy work: engineering drawings, film editing, science. **Examples:** Dell Precision, HP Z series.

**Server**

![Servers: racks of many thin computers beside a person](/assets/diagrams/computer-server.svg)

A computer that gives a service to other computers, which are called **clients**. It stays on day and night. **Examples:** web server, mail server, file server, database server.

**Embedded computer**

![Embedded computer: a small chip inside a washing machine](/assets/diagrams/computer-embedded.svg)

A small computer hidden inside another machine. It runs one fixed program. **Examples:** washing machine, microwave oven, car brakes, smart meter, traffic light.

### General-purpose and special-purpose computers

**General purpose**

![General-purpose computer: one laptop that runs many different programs](/assets/diagrams/computer-general.svg)

A **general-purpose computer** is one machine for many jobs. Change the program and it does other work.

- **Features:** runs many different programs; you can add and remove them
- **Advantages:** one machine is enough for writing, sums, films and mail; new work needs only new software
- **Disadvantages:** not the best at any single job; needs more memory and power than a machine with one job
- **Uses:** home, school, office, research
- **Examples:** laptop, desktop, phone; most mainframes too

**Special purpose**

![Special-purpose computer: a cash machine](/assets/diagrams/computer-special.svg)

A **special-purpose computer** is made for one job. Its program is usually fixed inside it.

- **Features:** one task, fixed program, only the parts that the task needs
- **Advantages:** quick and reliable at its job; simple to use; can be small and use little power
- **Disadvantages:** cannot easily do other work; a new job often needs a new machine
- **Uses:** banks, stations, roads, hospitals, home machines
- **Examples:** cash machine (ATM), ticket machine, traffic-light controller, washing-machine controller

| Point | General purpose | Special purpose |
|---|---|---|
| Jobs | Many | One |
| Program | You can change it | Usually fixed |
| Speed for that job | Good | Very good |
| Cost of a change | Low: new software | High: often a new machine |

### All types on one page

| Type | Remember it as | Example |
|---|---|---|
| Analog | Measures | Needle speedometer |
| Digital | Counts | Laptop |
| Hybrid | Measures and counts | Patient monitor |
| Micro | One person | Phone |
| Mini | One department | PDP-11 |
| Mainframe | A whole bank | IBM Z |
| Super | One huge sum | PARAM |
| Workstation | One expert | 3D design computer |
| Server | Serves others | Web server |
| Embedded | Hidden inside | Washing machine |

## Examples

### 20 circuits with full solutions

1. **Read the circuit.** Start at the inputs and write the result beside each gate. A dot means that two wires are joined. Wires that cross without a dot do not touch.
2. **Write F**, the expression at the output.
3. **Simplify it**, with one law beside each line.
4. **Open the solution** and compare. Your steps may be in another order; only the last line must agree.

#### Easy: one or two laws

**Circuit 1**

![Practice circuit 1: a NOR gate followed by a NOT gate](/assets/diagrams/practice-circuit-01.svg)

**In words:** A NOR gate with inputs A and B, then a NOT gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ((A + B)′)′ | The two gates |
| 2 | **A + B** | Involution: two bars cancel |

It is an OR gate.

</details>

**Circuit 2**

![Practice circuit 2: two NOT gates feed a NOR gate](/assets/diagrams/practice-circuit-02.svg)

**In words:** A and B each go through a NOT gate, then into a NOR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A′ + B′)′ | The gates |
| 2 | (A′)′·(B′)′ | De Morgan: break the bar, change the sign |
| 3 | **AB** | Involution: two bars cancel |

It is an AND gate.

</details>

**Circuit 3**

![Practice circuit 3: two NOT gates feed a NAND gate](/assets/diagrams/practice-circuit-03.svg)

**In words:** A and B each go through a NOT gate, then into a NAND gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A′B′)′ | The gates |
| 2 | (A′)′ + (B′)′ | De Morgan: break the bar, change the sign |
| 3 | **A + B** | Involution: two bars cancel |

It is an OR gate.

</details>

**Circuit 4**

![Practice circuit 4: A and inverted B feed a NAND gate](/assets/diagrams/practice-circuit-04.svg)

**In words:** B goes through a NOT gate. A and B′ enter a NAND gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (AB′)′ | The gates |
| 2 | A′ + (B′)′ | De Morgan: break the bar, change the sign |
| 3 | **A′ + B** | Involution: two bars cancel |

It is 0 only for A = 1, B = 0. In logic this is "A implies B".

</details>

**Circuit 5**

![Practice circuit 5: two NOR gates feed an OR gate](/assets/diagrams/practice-circuit-05.svg)

**In words:** A NOR of A and B, and a NOR of A and B′, are joined by an OR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A + B)′ + (A + B′)′ | The gates |
| 2 | A′B′ + A′B | De Morgan on both, then involution |
| 3 | A′(B′ + B) | Distributive: take A′ out |
| 4 | A′·1 | Complement: B′ + B = 1 |
| 5 | **A′** | Identity: P·1 = P |

B is not needed at all. One NOT gate does the work.

</details>

#### Middle: three or four laws

**Circuit 6**

![Practice circuit 6: two AND gates feed an OR gate](/assets/diagrams/practice-circuit-06.svg)

**In words:** AB and AB′ are joined by an OR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | AB + AB′ | The gates |
| 2 | A(B + B′) | Distributive |
| 3 | A·1 | Complement |
| 4 | **A** | Identity |

This is the combining law, used in every K-map.

</details>

**Circuit 7**

![Practice circuit 7: two OR gates feed an AND gate](/assets/diagrams/practice-circuit-07.svg)

**In words:** (A + B) and (A + B′) are joined by an AND gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A + B)(A + B′) | The gates |
| 2 | A + BB′ | Distributive, second form: P + QR = (P + Q)(P + R) |
| 3 | A + 0 | Complement: BB′ = 0 |
| 4 | **A** | Identity |

It is the dual of the problem before: exchange + and ·, and the answer keeps its shape.

</details>

**Circuit 8**

![Practice circuit 8: a NAND gate and C feed a NOR gate](/assets/diagrams/practice-circuit-08.svg)

**In words:** A NAND of A and B, then a NOR of that result with C.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ((AB)′ + C)′ | The gates |
| 2 | ((AB)′)′·C′ | De Morgan: break the bar, change the sign |
| 3 | **ABC′** | Involution: two bars cancel |

The output is 1 for one row only: 110.

</details>

**Circuit 9**

![Practice circuit 9: two NOR gates feed a third NOR gate](/assets/diagrams/practice-circuit-09.svg)

**In words:** A NOR of A and B, and a NOR of A and C, enter a third NOR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ((A + B)′ + (A + C)′)′ | The gates |
| 2 | (A + B)(A + C) | De Morgan, then involution twice |
| 3 | **A + BC** | Distributive, second form |

NOR–NOR is OR–AND.

</details>

**Circuit 10**

![Practice circuit 10: a 2-to-1 multiplexer with B on input 0, the constant 1 on input 1 and A on the select line](/assets/diagrams/practice-circuit-10.svg)

**In words:** A multiplexer with the select line A has I₀ = B and I₁ = 1.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A′·B + A·1 | Rule of a 2-to-1 multiplexer: A′·I₀ + A·I₁ |
| 2 | A′B + A | Identity |
| 3 | **A + B** | Redundant literal: P + P′Q = P + Q |

The multiplexer works as an OR gate.

</details>

**Circuit 11**

![Practice circuit 11: an XOR gate and an AND gate feed an OR gate](/assets/diagrams/practice-circuit-11.svg)

**In words:** An XOR of A and B is joined with AB by an OR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A ⊕ B) + AB | The gates |
| 2 | A′B + AB′ + AB | Definition of XOR |
| 3 | A′B + A(B′ + B) | Distributive |
| 4 | A′B + A | Complement, then identity |
| 5 | **A + B** | Redundant literal: P + P′Q = P + Q |

"Exactly one" or "both" means "at least one".

</details>

**Circuit 12**

![Practice circuit 12: an OR gate and two AND gates feed a last OR gate](/assets/diagrams/practice-circuit-12.svg)

**In words:** A and (A′ + B) enter an AND gate, and AB′ is added by an OR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A(A′ + B) + AB′ | The gates |
| 2 | AA′ + AB + AB′ | Distributive |
| 3 | AB + AB′ | Complement: AA′ = 0, then identity |
| 4 | **A** | Combining |

Three gates and two NOTs do the work of one wire.

</details>

**Circuit 13**

![Practice circuit 13: inverted A and B feed an XOR gate](/assets/diagrams/practice-circuit-13.svg)

**In words:** A NOT of A enters an XOR gate with B.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A′ ⊕ B | The gates |
| 2 | (A′)′B + A′B′ | Definition of XOR, with A′ as the first input |
| 3 | AB + A′B′ | Involution: two bars cancel |
| 4 | **A ⊙ B** | Definition of XNOR |

A bar on one input of XOR turns it into XNOR.

</details>

#### Expert: longer chains

**Circuit 14**

![Practice circuit 14: A and an AND gate feed an XOR gate](/assets/diagrams/practice-circuit-14.svg)

**In words:** A and AB enter an XOR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A ⊕ AB | The gates |
| 2 | A′·AB + A·(AB)′ | Definition of XOR: P′Q + PQ′ with P = A and Q = AB |
| 3 | 0·B + A·(AB)′ | Complement: A′A = 0 |
| 4 | A·(AB)′ | Domination: 0·B = 0, then identity |
| 5 | A(A′ + B′) | De Morgan |
| 6 | AA′ + AB′ | Distributive |
| 7 | **AB′** | Complement, then identity |

It is 1 only for A = 1, B = 0.

</details>

**Circuit 15**

![Practice circuit 15: two NAND gates feed a third NAND gate](/assets/diagrams/practice-circuit-15.svg)

**In words:** A NAND of A and B, and a NAND of A′ and B′, enter a third NAND gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ((AB)′·(A′B′)′)′ | The gates |
| 2 | AB + A′B′ | De Morgan, then involution on both |
| 3 | **A ⊙ B** | Definition of XNOR |

Use the rule NAND–NAND = AND–OR and you finish in one line.

</details>

**Circuit 16**

![Practice circuit 16: two OR gates feed an AND gate](/assets/diagrams/practice-circuit-16.svg)

**In words:** (A′ + B) and (A + B′) enter an AND gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A′ + B)(A + B′) | The gates |
| 2 | A′A + A′B′ + BA + BB′ | Distributive |
| 3 | A′B′ + AB | Complement twice, identity twice, commutative |
| 4 | **A ⊙ B** | Definition of XNOR |

"A implies B" and "B implies A" together mean that A equals B.

</details>

**Circuit 17**

![Practice circuit 17: three AND gates feed an OR gate](/assets/diagrams/practice-circuit-17.svg)

**In words:** AB, A′C and BC are joined by an OR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | AB + A′C + BC | The gates |
| 2 | AB + A′C + BC(A + A′) | Identity and complement: multiply BC by 1 |
| 3 | AB + A′C + ABC + A′BC | Distributive, then commutative |
| 4 | (AB + ABC) + (A′C + A′BC) | Commutative and associative: put like terms together |
| 5 | **AB + A′C** | Absorption, twice |

This is the proof of the consensus law. BC was never needed.

</details>

**Circuit 18**

![Practice circuit 18: two OR gates feed an AND gate](/assets/diagrams/practice-circuit-18.svg)

**In words:** (A + B) and (A′ + C) enter an AND gate. Write it as a sum of products.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A + B)(A′ + C) | The gates |
| 2 | AA′ + AC + A′B + BC | Distributive |
| 3 | AC + A′B + BC | Complement, then identity |
| 4 | **AC + A′B** | Consensus: BC follows from AC and A′B |

Notice the exchange: C stays with A, and B goes with A′. Learn it as a shortcut.

</details>

**Circuit 19**

![Practice circuit 19: three 3-input AND gates feed an OR gate](/assets/diagrams/practice-circuit-19.svg)

**In words:** ABC, ABC′ and AB′C are joined by an OR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | ABC + ABC′ + AB′C | The gates |
| 2 | ABC + ABC′ + ABC + AB′C | Idempotent: write ABC twice, so that it can be used twice |
| 3 | AB(C + C′) + AC(B + B′) | Distributive, twice |
| 4 | AB + AC | Complement, then identity |
| 5 | **A(B + C)** | Distributive |

Copying a term is allowed, and it is the secret of overlapping K-map groups.

</details>

**Circuit 20**

![Practice circuit 20: three NOR gates and a NOT gate feed a NAND gate](/assets/diagrams/practice-circuit-20.svg)

**In words:** A NOR of A and B, and a NOR of A and C, enter a third NOR gate. Call its output P. P and C′ enter a NAND gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (((A + B)′ + (A + C)′)′·C′)′ | The gates |
| 2 | ((A + B)(A + C)·C′)′ | De Morgan and involution on P |
| 3 | ((A + BC)·C′)′ | Distributive, second form |
| 4 | (AC′ + BCC′)′ | Distributive |
| 5 | (AC′ + 0)′ | Complement: CC′ = 0, then domination |
| 6 | (AC′)′ | Identity |
| 7 | **A′ + C** | De Morgan, then involution |

B disappears. Always simplify the inside before you break the outer bar.

</details>

**To become quick:** do five a day. First with the laws, then with 0s and 1s. When both ways agree, you can trust your answer in the exam.

### Gate outputs

One sentence per gate is enough to answer all of these.

**1.** What is the output of a 3-input XOR gate for inputs 1, 0, 1?

<details><summary>Show the working</summary>

- XOR gives 1 when the number of 1s is odd.
- Number of 1s: 2. Number of 0s: 1.
- **Output = 0**

</details>

**2.** What is the output of a 2-input OR gate for inputs 0, 0?

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- Number of 1s: 0. Number of 0s: 2.
- **Output = 0**

</details>

**3.** What is the output of a 4-input NAND gate for inputs 0, 1, 0, 0?

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- Number of 1s: 1. Number of 0s: 3.
- **Output = 1**

</details>

**4.** What is the output of a 2-input AND gate for inputs 1, 1?

<details><summary>Show the working</summary>

- AND gives 1 only when all inputs are 1.
- Number of 1s: 2. Number of 0s: 0.
- **Output = 1**

</details>

**5.** What is the output of a 4-input OR gate for inputs 0, 0, 0, 1?

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- Number of 1s: 1. Number of 0s: 3.
- **Output = 1**

</details>

**6.** What is the output of a 3-input NAND gate for inputs 0, 0, 0?

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- Number of 1s: 0. Number of 0s: 3.
- **Output = 1**

</details>

**7.** What is the output of a 2-input XNOR gate for inputs 1, 1?

<details><summary>Show the working</summary>

- Here XNOR is XOR turned over: 1 when the number of 1s is even.
- Number of 1s: 2. Number of 0s: 0.
- **Output = 1**

</details>

**8.** What is the output of a 3-input AND gate for inputs 1, 0, 0?

<details><summary>Show the working</summary>

- AND gives 1 only when all inputs are 1.
- Number of 1s: 1. Number of 0s: 2.
- **Output = 0**

</details>

**9.** What is the output of a 2-input NAND gate for inputs 1, 1?

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- Number of 1s: 2. Number of 0s: 0.
- **Output = 0**

</details>

**10.** What is the output of a 2-input XOR gate for inputs 1, 0?

<details><summary>Show the working</summary>

- XOR gives 1 when the number of 1s is odd.
- Number of 1s: 1. Number of 0s: 1.
- **Output = 1**

</details>

**11.** What is the output of a 3-input NAND gate for inputs 1, 1, 1?

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- Number of 1s: 3. Number of 0s: 0.
- **Output = 0**

</details>

**12.** What is the output of a 4-input OR gate for inputs 1, 0, 0, 1?

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- Number of 1s: 2. Number of 0s: 2.
- **Output = 1**

</details>

**13.** What is the output of a 3-input AND gate for inputs 1, 0, 1?

<details><summary>Show the working</summary>

- AND gives 1 only when all inputs are 1.
- Number of 1s: 2. Number of 0s: 1.
- **Output = 0**

</details>

**14.** What is the output of a 2-input XOR gate for inputs 0, 0?

<details><summary>Show the working</summary>

- XOR gives 1 when the number of 1s is odd.
- Number of 1s: 0. Number of 0s: 2.
- **Output = 0**

</details>

**15.** What is the output of a 3-input NOR gate for inputs 1, 1, 1?

<details><summary>Show the working</summary>

- NOR is OR turned over: 1 only when all inputs are 0.
- Number of 1s: 3. Number of 0s: 0.
- **Output = 0**

</details>

**16.** What is the output of a 3-input OR gate for inputs 1, 0, 1?

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- Number of 1s: 2. Number of 0s: 1.
- **Output = 1**

</details>

**17.** What is the output of a 3-input XNOR gate for inputs 1, 0, 0?

<details><summary>Show the working</summary>

- Here XNOR is XOR turned over: 1 when the number of 1s is even.
- Number of 1s: 1. Number of 0s: 2.
- **Output = 0**

</details>

**18.** What is the output of a 2-input OR gate for inputs 0, 1?

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- Number of 1s: 1. Number of 0s: 1.
- **Output = 1**

</details>

**19.** What is the output of a 4-input NOR gate for inputs 0, 0, 0, 1?

<details><summary>Show the working</summary>

- NOR is OR turned over: 1 only when all inputs are 0.
- Number of 1s: 1. Number of 0s: 3.
- **Output = 0**

</details>

**20.** What is the output of a 2-input NAND gate for inputs 0, 0?

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- Number of 1s: 0. Number of 0s: 2.
- **Output = 1**

</details>

### Tracing a three-gate circuit

Work from left to right and write the value on each wire.

**1.** A and B go into an XOR gate. C and D go into an AND gate. The two results go into a NOR gate. Find the output for ABCD = 1000.

<details><summary>Show the working</summary>

- XOR(1, 0) = 1
- AND(0, 0) = 0
- NOR(1, 0) = **0**

</details>

**2.** A and B go into an XNOR gate. C and D go into an XOR gate. The two results go into a NOR gate. Find the output for ABCD = 1101.

<details><summary>Show the working</summary>

- XNOR(1, 1) = 1
- XOR(0, 1) = 1
- NOR(1, 1) = **0**

</details>

**3.** A and B go into a NOR gate. C and D go into an OR gate. The two results go into an XNOR gate. Find the output for ABCD = 1001.

<details><summary>Show the working</summary>

- NOR(1, 0) = 0
- OR(0, 1) = 1
- XNOR(0, 1) = **0**

</details>

**4.** A and B go into an XNOR gate. C and D go into an XOR gate. The two results go into an XNOR gate. Find the output for ABCD = 0110.

<details><summary>Show the working</summary>

- XNOR(0, 1) = 0
- XOR(1, 0) = 1
- XNOR(0, 1) = **0**

</details>

**5.** A and B go into a NAND gate. C and D go into a NOR gate. The two results go into a NAND gate. Find the output for ABCD = 1001.

<details><summary>Show the working</summary>

- NAND(1, 0) = 1
- NOR(0, 1) = 0
- NAND(1, 0) = **1**

</details>

**6.** A and B go into an AND gate. C and D go into an AND gate. The two results go into an XOR gate. Find the output for ABCD = 0110.

<details><summary>Show the working</summary>

- AND(0, 1) = 0
- AND(1, 0) = 0
- XOR(0, 0) = **0**

</details>

**7.** A and B go into an XOR gate. C and D go into an XOR gate. The two results go into an XNOR gate. Find the output for ABCD = 0101.

<details><summary>Show the working</summary>

- XOR(0, 1) = 1
- XOR(0, 1) = 1
- XNOR(1, 1) = **1**

</details>

**8.** A and B go into a NAND gate. C and D go into a NAND gate. The two results go into an XOR gate. Find the output for ABCD = 0000.

<details><summary>Show the working</summary>

- NAND(0, 0) = 1
- NAND(0, 0) = 1
- XOR(1, 1) = **0**

</details>

**9.** A and B go into an XOR gate. C and D go into an XNOR gate. The two results go into a NAND gate. Find the output for ABCD = 1011.

<details><summary>Show the working</summary>

- XOR(1, 0) = 1
- XNOR(1, 1) = 1
- NAND(1, 1) = **0**

</details>

**10.** A and B go into an OR gate. C and D go into an OR gate. The two results go into an XOR gate. Find the output for ABCD = 0000.

<details><summary>Show the working</summary>

- OR(0, 0) = 0
- OR(0, 0) = 0
- XOR(0, 0) = **0**

</details>

**11.** A and B go into an AND gate. C and D go into an XNOR gate. The two results go into a NAND gate. Find the output for ABCD = 1111.

<details><summary>Show the working</summary>

- AND(1, 1) = 1
- XNOR(1, 1) = 1
- NAND(1, 1) = **0**

</details>

**12.** A and B go into a NAND gate. C and D go into an OR gate. The two results go into an XNOR gate. Find the output for ABCD = 1001.

<details><summary>Show the working</summary>

- NAND(1, 0) = 1
- OR(0, 1) = 1
- XNOR(1, 1) = **1**

</details>

**13.** A and B go into an XOR gate. C and D go into an XNOR gate. The two results go into a NOR gate. Find the output for ABCD = 0100.

<details><summary>Show the working</summary>

- XOR(0, 1) = 1
- XNOR(0, 0) = 1
- NOR(1, 1) = **0**

</details>

**14.** A and B go into an XOR gate. C and D go into an XNOR gate. The two results go into a NOR gate. Find the output for ABCD = 1101.

<details><summary>Show the working</summary>

- XOR(1, 1) = 0
- XNOR(0, 1) = 0
- NOR(0, 0) = **1**

</details>

**15.** A and B go into a NOR gate. C and D go into a NAND gate. The two results go into an XNOR gate. Find the output for ABCD = 1001.

<details><summary>Show the working</summary>

- NOR(1, 0) = 0
- NAND(0, 1) = 1
- XNOR(0, 1) = **0**

</details>

**16.** A and B go into a NOR gate. C and D go into a NOR gate. The two results go into an XNOR gate. Find the output for ABCD = 0000.

<details><summary>Show the working</summary>

- NOR(0, 0) = 1
- NOR(0, 0) = 1
- XNOR(1, 1) = **1**

</details>

**17.** A and B go into a NAND gate. C and D go into an XOR gate. The two results go into a NAND gate. Find the output for ABCD = 0111.

<details><summary>Show the working</summary>

- NAND(0, 1) = 1
- XOR(1, 1) = 0
- NAND(1, 0) = **1**

</details>

**18.** A and B go into an XOR gate. C and D go into a NAND gate. The two results go into a NOR gate. Find the output for ABCD = 1111.

<details><summary>Show the working</summary>

- XOR(1, 1) = 0
- NAND(1, 1) = 0
- NOR(0, 0) = **1**

</details>

**19.** A and B go into an XNOR gate. C and D go into a NOR gate. The two results go into a NOR gate. Find the output for ABCD = 0111.

<details><summary>Show the working</summary>

- XNOR(0, 1) = 0
- NOR(1, 1) = 0
- NOR(0, 0) = **1**

</details>

**20.** A and B go into an XNOR gate. C and D go into a NOR gate. The two results go into a NAND gate. Find the output for ABCD = 1011.

<details><summary>Show the working</summary>

- XNOR(1, 0) = 0
- NOR(1, 1) = 0
- NAND(0, 0) = **1**

</details>

### Gates on whole binary numbers

Line the two numbers up. Each column is a separate gate.

**1.** Find 011001 OR 101001, bit by bit.

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- `011001`
- `101001`
- **`111001`**

</details>

**2.** Find 1101 AND 1000, bit by bit.

<details><summary>Show the working</summary>

- AND gives 1 only when all inputs are 1.
- `1101`
- `1000`
- **`1000`**

</details>

**3.** Find 1001 NAND 0000, bit by bit.

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- `1001`
- `0000`
- **`1111`**

</details>

**4.** Find 00001001 OR 00010110, bit by bit.

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- `00001001`
- `00010110`
- **`00011111`**

</details>

**5.** Find 000100 NOR 001111, bit by bit.

<details><summary>Show the working</summary>

- NOR is OR turned over: 1 only when all inputs are 0.
- `000100`
- `001111`
- **`110000`**

</details>

**6.** Find 0110 XOR 0000, bit by bit.

<details><summary>Show the working</summary>

- XOR gives 1 when the number of 1s is odd.
- `0110`
- `0000`
- **`0110`**

</details>

**7.** Find 11110010 AND 00111001, bit by bit.

<details><summary>Show the working</summary>

- AND gives 1 only when all inputs are 1.
- `11110010`
- `00111001`
- **`00110000`**

</details>

**8.** Find 10010101 XNOR 11110010, bit by bit.

<details><summary>Show the working</summary>

- XNOR is XOR turned over: 1 when the number of 1s is even.
- `10010101`
- `11110010`
- **`10011000`**

</details>

**9.** Find 1001 XOR 0110, bit by bit.

<details><summary>Show the working</summary>

- XOR gives 1 when the number of 1s is odd.
- `1001`
- `0110`
- **`1111`**

</details>

**10.** Find 0000 OR 1000, bit by bit.

<details><summary>Show the working</summary>

- OR gives 1 when any input is 1.
- `0000`
- `1000`
- **`1000`**

</details>

**11.** Find 0110 NAND 0010, bit by bit.

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- `0110`
- `0010`
- **`1101`**

</details>

**12.** Find 10010010 AND 01001110, bit by bit.

<details><summary>Show the working</summary>

- AND gives 1 only when all inputs are 1.
- `10010010`
- `01001110`
- **`00000010`**

</details>

**13.** Find 00101110 XNOR 00011010, bit by bit.

<details><summary>Show the working</summary>

- XNOR is XOR turned over: 1 when the number of 1s is even.
- `00101110`
- `00011010`
- **`11001011`**

</details>

**14.** Find 10100011 XOR 00110000, bit by bit.

<details><summary>Show the working</summary>

- XOR gives 1 when the number of 1s is odd.
- `10100011`
- `00110000`
- **`10010011`**

</details>

**15.** Find 100011 AND 101101, bit by bit.

<details><summary>Show the working</summary>

- AND gives 1 only when all inputs are 1.
- `100011`
- `101101`
- **`100001`**

</details>

**16.** Find 0000 XOR 1001, bit by bit.

<details><summary>Show the working</summary>

- XOR gives 1 when the number of 1s is odd.
- `0000`
- `1001`
- **`1001`**

</details>

**17.** Find 1010 NOR 1000, bit by bit.

<details><summary>Show the working</summary>

- NOR is OR turned over: 1 only when all inputs are 0.
- `1010`
- `1000`
- **`0101`**

</details>

**18.** Find 011101 NAND 100101, bit by bit.

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- `011101`
- `100101`
- **`111010`**

</details>

**19.** Find 010011 NAND 001111, bit by bit.

<details><summary>Show the working</summary>

- NAND is AND turned over: 0 only when all inputs are 1.
- `010011`
- `001111`
- **`111100`**

</details>

**20.** Find 1100 XNOR 0011, bit by bit.

<details><summary>Show the working</summary>

- XNOR is XOR turned over: 1 when the number of 1s is even.
- `1100`
- `0011`
- **`0000`**

</details>

### Building with NAND gates only

NAND can make every other gate. This two-bar method always works, though a cleverer circuit can sometimes use fewer gates (XOR needs only 4).

**1.** Build F = A′ with NAND gates only.

<details><summary>Show the working</summary>

- Join both inputs of one NAND together.
- **F = (AA)′**
- Each bar is one NAND gate: **1 gate** when NOT is also made from a NAND and equal parts are shared.

</details>

**2.** Build F = AB with NAND gates only.

<details><summary>Show the working</summary>

- Join both inputs of one NAND together.
- **F = ((AB)′)′**
- Each bar is one NAND gate: **2 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**3.** Build F = A + B with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = (A′B′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**4.** Build F = AB + CD with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB)′(CD)′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**5.** Build F = A + BC with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = (A′(BC)′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**6.** Build F = AB + C with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB)′C′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**7.** Build F = A′ + B with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = (AB′)′**
- Each bar is one NAND gate: **2 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**8.** Build F = AB′ with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB′)′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**9.** Build F = A′B with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((A′B)′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**10.** Build F = AB′ + A′B with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB′)′(A′B)′)′**
- Each bar is one NAND gate: **5 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**11.** Build F = AB + A′B′ with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB)′(A′B′)′)′**
- Each bar is one NAND gate: **5 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**12.** Build F = ABC with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((ABC)′)′**
- Each bar is one NAND gate: **2 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**13.** Build F = A + B + C with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = (A′B′C′)′**
- Each bar is one NAND gate: **4 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**14.** Build F = A′B′ with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((A′B′)′)′**
- Each bar is one NAND gate: **4 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**15.** Build F = A′ + B′ with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = (AB)′**
- Each bar is one NAND gate: **1 gate** when NOT is also made from a NAND and equal parts are shared.

</details>

**16.** Build F = AB + BC with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB)′(BC)′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**17.** Build F = AB + BC + CA with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB)′(BC)′(CA)′)′**
- Each bar is one NAND gate: **4 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**18.** Build F = A′C + BC′ with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((A′C)′(BC′)′)′**
- Each bar is one NAND gate: **5 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**19.** Build F = ABC + D with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((ABC)′D′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

**20.** Build F = A(B + C) with NAND gates only.

<details><summary>Show the working</summary>

- Put two bars over F, then break the inner one with De Morgan.
- **F = ((AB)′(AC)′)′**
- Each bar is one NAND gate: **3 gates** when NOT is also made from a NAND and equal parts are shared.

</details>

## Remember

### From switch to computer

**Start here.** A computer is built in layers. Each layer hides the one below.

```mermaid
flowchart LR
  T[Transistor] --> G[Gate] --> B["Block: adder, register"] --> P["Processor"] --> S[Software]
```

**Integrated circuits** put many gates on one chip.

| Scale | Gates (rough) | Example |
|---|---|---|
| SSI | Under 10 | A few NAND gates |
| MSI | 10 to 200 | Decoder, counter |
| LSI | 200 to a few thousand | Small memory |
| VLSI | Many thousands and more | Processor |

Families: **TTL** (standard), **ECL** (fastest, uses most power), **MOS** (dense), **CMOS** (lowest static power, used today).
