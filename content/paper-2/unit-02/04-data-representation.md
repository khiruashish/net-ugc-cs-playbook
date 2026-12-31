# Data representation

Writing numbers in bits: number systems, complements, fixed point, floating point, error detection codes

## Start

### The idea in one minute

You write twelve as 12, as XII or as a dozen. The amount is the same and the way of writing changes. A computer writes everything with 0 and 1.

### Words you need first

| Word | Meaning |
|---|---|
| **Base** | how many different digits are used |
| **Bit** | a binary digit |
| **Complement** | a form used for negative numbers |
| **Mantissa** | the main digits |
| **Exponent** | where the point goes |
| **Overflow** | the answer does not fit |

### The whole picture

```mermaid
flowchart TD
R["Data in a computer"]
R --> A0["Whole numbers"]
R --> A1["Real numbers"]
R --> A2["Characters"]
R --> A3["Error-checking bits"]
```

### Data types

Bits have no meaning alone. The type tells whether 01000001 is the number 65 or the letter A.

**Main points**

- Integer, real, character, logical
- **ASCII:** 7-bit code
- **Unicode:** for all languages

**Where it is used**

- Choosing how a machine word is to be read

### Number systems and conversion

The place decides the value. To go to base 2, divide by 2 again and again and read the remainders upwards.

**Main points**

- One octal digit = 3 bits
- One hexadecimal digit = 4 bits

**Example:** 13: remainders 1, 0, 1, 1 read upwards give 1101.

**Advantages**

- Hexadecimal is short for people

### Complements: the basics

The 1's complement changes each bit. The 2's complement adds 1 to that. Then subtraction becomes addition.

**Example:** −5 in 8 bits: 00000101 → 11111010 → 11111011.

**Advantages**

- One adder for plus and minus
- Only one zero

**Disadvantages and limits**

- **Range is not equal on both sides:** −128 to 127

### Fixed-point representation

The point stays at one place, as in rupees and paise.

**Advantages**

- Simple, fast and exact in its range

**Disadvantages and limits**

- Small range

**Where it is used**

- Money, small controllers, signal processing

### Floating-point representation

Like scientific notation: sign, exponent, mantissa. The point can move.

**Picture it:** 6.02 × 10²³ writes a huge number with few digits.

**Example:** 0.1 cannot be stored exactly in base 2, so 0.1 + 0.2 is not exactly 0.3 in most languages.

**Advantages**

- Very wide range

**Disadvantages and limits**

- Rounding errors
- Slower

**Where it is used**

- Science, graphics, machine learning

### Error detection codes

Extra bits show that something changed on the way. A parity bit makes the number of 1s even or odd.

**Main points**

- **Hamming code:** finds and corrects one wrong bit
- **CRC:** finds bursts

**Advantages**

- **Parity:** only one extra bit

**Disadvantages and limits**

- Parity misses two wrong bits

**Where it is used**

- Memory, networks, discs

### Computer arithmetic

Addition and subtraction use the adder. Multiplication is repeated shift and add. Division is repeated shift and subtract.

**Main points**

- **Booth's method:** fewer additions for signed numbers
- Restoring and non-restoring division

**Advantages**

- Subtraction needs no extra circuit with 2's complement

**Disadvantages and limits**

- Results may overflow or be rounded

> **Common mistake:** Overflow in 2's complement: two numbers with the same sign give an answer with the other sign.

## Lesson

### First walk-through

Computers store everything in bits, so we need ways to write numbers, negatives and fractions with 0 and 1.

- **Decimal** uses base 10, **binary** base 2, **octal** base 8, **hexadecimal** base 16 (digits 0 to 9, then A to F for 10 to 15).

**Worked example.** Decimal 25 to binary: divide by 2 and note the remainders. 25→12 r1, 12→6 r0, 6→3 r0, 3→1 r1, 1→0 r1. Read upwards: 11001.

- **Binary to hex:** group in fours from the right. 1101 0110 = D6.

**Negative numbers.** **1's complement:** flip every bit. **2's complement:** flip every bit and add 1. Computers use 2's complement because subtraction becomes addition.

**Worked example.** −5 in 4 bits: 5 is 0101, flip to 1010, add 1 to get 1011.

With n bits, 2's complement covers −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1. For 8 bits that is −128 to 127.

**Fixed point** keeps the dot in one place. **Floating point** is like scientific notation: a sign, an exponent and a fraction. In IEEE 754 single precision these take 1, 8 and 23 bits, with an exponent bias of 127. Double precision uses 1, 11 and 52 bits, with bias 1023.

**Error detection:** a **parity bit** makes the count of 1s even (or odd). It catches any single wrong bit. **Hamming distance** is how many positions differ between two codes. To detect d errors you need distance d + 1; to correct d errors, 2d + 1.

**Exam tip.** Overflow in 2's complement happens when two numbers of the same sign give an answer of the opposite sign.

**Quick check.** What is hex 2F in decimal?

<details>
<summary>Show the answer</summary>

2 × 16 + 15 = 47.

</details>

### Changing between number systems

For every change in both directions, exam shortcuts and 160 more examples, open [Number system conversions and exam shortcuts](/content/paper-2/unit-02/13-number-system-conversions.md).

```mermaid
flowchart TD
  D["Decimal"] -->|"divide by 2, read remainders up"| B["Binary"]
  B -->|"add place values"| D
  B -->|"groups of 3"| O["Octal"]
  B -->|"groups of 4"| H["Hexadecimal"]
```

- **Any base to decimal:** multiply each digit by its place value. 1A3 in hex = 1 × 256 + 10 × 16 + 3 = 419.
- **Decimal to any base:** keep dividing and read the remainders upwards.
- **A decimal fraction to binary:** keep multiplying by 2 and read the whole parts downwards. 0.625 × 2 = **1**.25, 0.25 × 2 = **0**.5, 0.5 × 2 = **1**.0. So 0.625 = 0.101.
- **Binary to octal:** groups of three. 110 101 = 65 in octal.

Some fractions never end in binary. 0.1 is one of them, so computers store it only approximately.

### Fractions and quick base changes

Digits after the point have weights 1/8, 1/64, … in octal.

**Worked example.** 0.4₈ = 4/8 = 0.5. 0.24₈ = 2/8 + 4/64 = 0.3125.

**Octal to hexadecimal:** go through binary. 57₈ = 101 111 = 0010 1111 = **2F**.

**Binary to octal:** 10 111 010 = **272₈**. Group from the right for whole numbers, and from the left after the point.

### Adding and subtracting in other bases

Work as in decimal, but carry when you reach the base.

**Worked example.** Base 4: 313 + 322. 3 + 2 = 5 = 11₄: write 1, carry 1. 1 + 2 + 1 = 4 = 10₄: write 0, carry 1. 3 + 3 + 1 = 7 = 13₄. Answer **1301₄**.

**Worked example.** Hexadecimal: 3A − 49. This is 58 − 73 = −15. In 8 bits: 256 − 15 = 241 = **F1**.

**Worked example.** (−14) + (−15) in 8 bits: 11110010 + 11110001 = 1 11100011. Drop the carry: **11100011** = −29. No overflow.

**Overflow test:** the carry into the sign bit differs from the carry out of it.

### Complements and subtraction

For base r there are two complements: **(r − 1)'s** and **r's**. In decimal they are 9's and 10's; in binary 1's and 2's.

![4-bit numbers on a wheel: 0000 to 0111 are 0 to 7, and 1000 to 1111 are −8 to −1](/assets/diagrams/twos-complement-wheel.svg)

*After 0111 (7) comes 1000 (−8): that step is overflow.*

**Worked example.** 7 − 5 in 4 bits: 7 = 0111, −5 = 1011. Add: 1 0010. Drop the extra carry: 0010 = **2**.

**Worked example.** 5 − 7: 0101 + 1001 = 1110. There is no carry and the first bit is 1, so it is negative. Flip and add 1: 0010, so the answer is **−2**.

| Method, 4 bits | Range | Zeros |
|---|---|---|
| Sign and magnitude | −7 to 7 | Two |
| 1's complement | −7 to 7 | Two |
| 2's complement | −8 to 7 | One |

### Multiplication: shift-add and Booth

Binary multiplication is like school multiplication: for each 1 in the multiplier, add a shifted copy.

```mermaid
flowchart TD
  A["Look at Q0 and Q−1"] --> B{"Pair?"}
  B -->|"10"| S["A ← A − M"]
  B -->|"01"| P["A ← A + M"]
  B -->|"00 or 11"| N["Nothing"]
  S --> R["Arithmetic shift right"]
  P --> R
  N --> R
  R --> A
```

**Worked example.** 5 × 3 = 101 × 011: 101 + 1010 = 1111 = 15.

**Booth's algorithm** also handles negative numbers. Look at the present bit and the bit to its right (start with an extra 0):

| Pair | Do |
|---|---|
| 00 or 11 | Only shift |
| 10 | Subtract the multiplicand, then shift |
| 01 | Add the multiplicand, then shift |

It is quick when there are long runs of 1s: 0111110 needs only one subtraction and one addition. Alternating bits such as 010101 are its worst case.

### Division: restoring and non-restoring

Computers divide like long division: shift, try to subtract, note 1 or 0.

- **Restoring:** subtract. If the result is negative, write 0 and add the divisor back.
- **Non-restoring:** if negative, do not add back; in the next step add instead of subtracting. It needs fewer steps.

**Worked example.** 13 ÷ 4 = 1101 ÷ 100: quotient 11 (3), remainder 1.

**Divide overflow** happens when the answer does not fit, or when dividing by 0.

### Floating point (IEEE 754), worked

A number is stored as sign, exponent and fraction: value = (−1)ˢ × 1.fraction × 2^(exponent − bias).

![IEEE 754 single precision: 1 sign bit, 8 exponent bits, 23 fraction bits, filled in for −6.5](/assets/diagrams/ieee-754-single.svg)

**Worked example.** Store −6.5 in single precision.

1. 6.5 = 110.1 in binary = 1.101 × 2².
2. Sign = 1, because it is negative.
3. Exponent = 2 + 127 = 129 = 10000001.
4. Fraction = 101 followed by twenty 0s. The leading 1 is not stored.

**Special values:** exponent all 0s and fraction 0 means zero. Exponent all 1s and fraction 0 means infinity. Exponent all 1s with another fraction means **NaN** (not a number), such as 0 ÷ 0.

**To add two floating-point numbers:** make the exponents equal, add the fractions, normalise and round.

### Codes: BCD, Excess-3, Gray and ASCII

- **BCD:** each decimal digit in 4 bits. 59 = 0101 1001.
- **Excess-3:** BCD plus 3. The digit 5 becomes 1000. It is **self-complementing**: flipping the bits gives the 9's complement.
- **Gray code:** neighbours differ in one bit. **Binary to Gray:** keep the first bit, then XOR each pair of neighbours. 1011 becomes 1110.
- **ASCII:** letters as 7-bit numbers. A = 65, a = 97, 0 = 48. **Unicode** covers all scripts, including Hindi and Kannada.

### Finding the base from an equation; codes that complement themselves

**Base from the roots:** the numbers in the equation are written in an unknown base b, and the roots are one digit each.

**Worked example.** x² − 11x + 22 = 0 has roots 3 and 6. Sum 9 = (11) in base b = b + 1, so b = **8**. Check: product 18 = 2 × 8 + 2.

**Self-complementing code:** changing every 0 to 1 and every 1 to 0 gives the code of 9 − digit.

| Digit | 8421 | 2421 | Excess-3 |
|---|---|---|---|
| 3 | 0011 | 0011 | 0110 |
| 6 | 0110 | 1100 | 1001 |

2421 and excess-3 are self-complementing; 8421 is not.

### Error-detecting and error-correcting codes

**Parity:** add a bit so that the count of 1s is even. It misses two wrong bits.

![Hamming code 0110011: which places each check bit covers](/assets/diagrams/hamming-7-4.svg)

*Each row has an even number of 1s under its dots.*

**Hamming code:** put check bits at places 1, 2, 4, 8. Each checks certain places, and together they point to the wrong bit. For m data bits you need r check bits with 2ʳ ≥ m + r + 1.

**Worked example.** m = 4: r = 3, because 8 ≥ 8. So 4 data bits need 3 check bits, giving 7 bits: Hamming (7, 4).

**Worked example.** Data 1011 at places 3, 5, 6, 7, with even parity. P1 checks 1, 3, 5, 7: 1, 0, 1 has two 1s, so P1 = 0. P2 checks 2, 3, 6, 7: 1, 1, 1 gives P2 = 1. P4 checks 4, 5, 6, 7: 0, 1, 1 gives P4 = 0. The code is **0110011**.

If place 5 is flipped in travel, checks 1 and 4 fail and 1 + 4 = 5: that is the wrong place.

### Hamming distance and the Hamming bound

| Smallest distance d | Can detect | Can correct |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1 | 0 |
| 3 | 2 | 1 |
| 4 | 3 | 1 |
| 5 | 4 | 2 |

Detect d − 1; correct ⌊(d − 1)/2⌋. So to correct t errors you need d ≥ **2t + 1**.

**Hamming bound:** M code words of length n over q symbols, correcting t errors, must fit: M × (sum of C(n, i)(q − 1)ⁱ for i = 0 to t) ≤ qⁿ. A code that meets it exactly is **perfect**.

**Worked example.** Hamming (7, 4): 2⁴ × (1 + 7) = 128 = 2⁷. It is perfect.

## Examples

### Decimal to binary

Divide by 2 again and again. Read the remainders from bottom to top.

**1.** Change 241 to binary.

<details><summary>Show the working</summary>

- 241 ÷ 2 = 120, remainder 1
- 120 ÷ 2 = 60, remainder 0
- 60 ÷ 2 = 30, remainder 0
- 30 ÷ 2 = 15, remainder 0
- 15 ÷ 2 = 7, remainder 1
- 7 ÷ 2 = 3, remainder 1
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11110001**

</details>

**2.** Change 195 to binary.

<details><summary>Show the working</summary>

- 195 ÷ 2 = 97, remainder 1
- 97 ÷ 2 = 48, remainder 1
- 48 ÷ 2 = 24, remainder 0
- 24 ÷ 2 = 12, remainder 0
- 12 ÷ 2 = 6, remainder 0
- 6 ÷ 2 = 3, remainder 0
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11000011**

</details>

**3.** Change 185 to binary.

<details><summary>Show the working</summary>

- 185 ÷ 2 = 92, remainder 1
- 92 ÷ 2 = 46, remainder 0
- 46 ÷ 2 = 23, remainder 0
- 23 ÷ 2 = 11, remainder 1
- 11 ÷ 2 = 5, remainder 1
- 5 ÷ 2 = 2, remainder 1
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **10111001**

</details>

**4.** Change 211 to binary.

<details><summary>Show the working</summary>

- 211 ÷ 2 = 105, remainder 1
- 105 ÷ 2 = 52, remainder 1
- 52 ÷ 2 = 26, remainder 0
- 26 ÷ 2 = 13, remainder 0
- 13 ÷ 2 = 6, remainder 1
- 6 ÷ 2 = 3, remainder 0
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11010011**

</details>

**5.** Change 206 to binary.

<details><summary>Show the working</summary>

- 206 ÷ 2 = 103, remainder 0
- 103 ÷ 2 = 51, remainder 1
- 51 ÷ 2 = 25, remainder 1
- 25 ÷ 2 = 12, remainder 1
- 12 ÷ 2 = 6, remainder 0
- 6 ÷ 2 = 3, remainder 0
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11001110**

</details>

**6.** Change 235 to binary.

<details><summary>Show the working</summary>

- 235 ÷ 2 = 117, remainder 1
- 117 ÷ 2 = 58, remainder 1
- 58 ÷ 2 = 29, remainder 0
- 29 ÷ 2 = 14, remainder 1
- 14 ÷ 2 = 7, remainder 0
- 7 ÷ 2 = 3, remainder 1
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11101011**

</details>

**7.** Change 48 to binary.

<details><summary>Show the working</summary>

- 48 ÷ 2 = 24, remainder 0
- 24 ÷ 2 = 12, remainder 0
- 12 ÷ 2 = 6, remainder 0
- 6 ÷ 2 = 3, remainder 0
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **110000**

</details>

**8.** Change 76 to binary.

<details><summary>Show the working</summary>

- 76 ÷ 2 = 38, remainder 0
- 38 ÷ 2 = 19, remainder 0
- 19 ÷ 2 = 9, remainder 1
- 9 ÷ 2 = 4, remainder 1
- 4 ÷ 2 = 2, remainder 0
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **1001100**

</details>

**9.** Change 182 to binary.

<details><summary>Show the working</summary>

- 182 ÷ 2 = 91, remainder 0
- 91 ÷ 2 = 45, remainder 1
- 45 ÷ 2 = 22, remainder 1
- 22 ÷ 2 = 11, remainder 0
- 11 ÷ 2 = 5, remainder 1
- 5 ÷ 2 = 2, remainder 1
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **10110110**

</details>

**10.** Change 172 to binary.

<details><summary>Show the working</summary>

- 172 ÷ 2 = 86, remainder 0
- 86 ÷ 2 = 43, remainder 0
- 43 ÷ 2 = 21, remainder 1
- 21 ÷ 2 = 10, remainder 1
- 10 ÷ 2 = 5, remainder 0
- 5 ÷ 2 = 2, remainder 1
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **10101100**

</details>

**11.** Change 227 to binary.

<details><summary>Show the working</summary>

- 227 ÷ 2 = 113, remainder 1
- 113 ÷ 2 = 56, remainder 1
- 56 ÷ 2 = 28, remainder 0
- 28 ÷ 2 = 14, remainder 0
- 14 ÷ 2 = 7, remainder 0
- 7 ÷ 2 = 3, remainder 1
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11100011**

</details>

**12.** Change 35 to binary.

<details><summary>Show the working</summary>

- 35 ÷ 2 = 17, remainder 1
- 17 ÷ 2 = 8, remainder 1
- 8 ÷ 2 = 4, remainder 0
- 4 ÷ 2 = 2, remainder 0
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **100011**

</details>

**13.** Change 233 to binary.

<details><summary>Show the working</summary>

- 233 ÷ 2 = 116, remainder 1
- 116 ÷ 2 = 58, remainder 0
- 58 ÷ 2 = 29, remainder 0
- 29 ÷ 2 = 14, remainder 1
- 14 ÷ 2 = 7, remainder 0
- 7 ÷ 2 = 3, remainder 1
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11101001**

</details>

**14.** Change 93 to binary.

<details><summary>Show the working</summary>

- 93 ÷ 2 = 46, remainder 1
- 46 ÷ 2 = 23, remainder 0
- 23 ÷ 2 = 11, remainder 1
- 11 ÷ 2 = 5, remainder 1
- 5 ÷ 2 = 2, remainder 1
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **1011101**

</details>

**15.** Change 156 to binary.

<details><summary>Show the working</summary>

- 156 ÷ 2 = 78, remainder 0
- 78 ÷ 2 = 39, remainder 0
- 39 ÷ 2 = 19, remainder 1
- 19 ÷ 2 = 9, remainder 1
- 9 ÷ 2 = 4, remainder 1
- 4 ÷ 2 = 2, remainder 0
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **10011100**

</details>

**16.** Change 53 to binary.

<details><summary>Show the working</summary>

- 53 ÷ 2 = 26, remainder 1
- 26 ÷ 2 = 13, remainder 0
- 13 ÷ 2 = 6, remainder 1
- 6 ÷ 2 = 3, remainder 0
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **110101**

</details>

**17.** Change 16 to binary.

<details><summary>Show the working</summary>

- 16 ÷ 2 = 8, remainder 0
- 8 ÷ 2 = 4, remainder 0
- 4 ÷ 2 = 2, remainder 0
- 2 ÷ 2 = 1, remainder 0
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **10000**

</details>

**18.** Change 115 to binary.

<details><summary>Show the working</summary>

- 115 ÷ 2 = 57, remainder 1
- 57 ÷ 2 = 28, remainder 1
- 28 ÷ 2 = 14, remainder 0
- 14 ÷ 2 = 7, remainder 0
- 7 ÷ 2 = 3, remainder 1
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **1110011**

</details>

**19.** Change 114 to binary.

<details><summary>Show the working</summary>

- 114 ÷ 2 = 57, remainder 0
- 57 ÷ 2 = 28, remainder 1
- 28 ÷ 2 = 14, remainder 0
- 14 ÷ 2 = 7, remainder 0
- 7 ÷ 2 = 3, remainder 1
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **1110010**

</details>

**20.** Change 29 to binary.

<details><summary>Show the working</summary>

- 29 ÷ 2 = 14, remainder 1
- 14 ÷ 2 = 7, remainder 0
- 7 ÷ 2 = 3, remainder 1
- 3 ÷ 2 = 1, remainder 1
- 1 ÷ 2 = 0, remainder 1
- Read the remainders from bottom to top: **11101**

</details>

### Binary to decimal

The places are 1, 2, 4, 8, 16, 32, 64, 128 from the right.

**1.** Change binary 110011 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 32 + 16 + 2 + 1
- **51**

</details>

**2.** Change binary 1110100 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 64 + 32 + 16 + 4
- **116**

</details>

**3.** Change binary 10111001 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 32 + 16 + 8 + 1
- **185**

</details>

**4.** Change binary 10101011 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 32 + 8 + 2 + 1
- **171**

</details>

**5.** Change binary 1010001 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 64 + 16 + 1
- **81**

</details>

**6.** Change binary 10000011 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 2 + 1
- **131**

</details>

**7.** Change binary 11100000 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 64 + 32
- **224**

</details>

**8.** Change binary 1000000 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 64
- **64**

</details>

**9.** Change binary 11010011 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 64 + 16 + 2 + 1
- **211**

</details>

**10.** Change binary 10000010 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 2
- **130**

</details>

**11.** Change binary 11010111 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 64 + 16 + 4 + 2 + 1
- **215**

</details>

**12.** Change binary 11111111 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1
- **255**

</details>

**13.** Change binary 10001100 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 8 + 4
- **140**

</details>

**14.** Change binary 110111 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 32 + 16 + 4 + 2 + 1
- **55**

</details>

**15.** Change binary 10001010 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 8 + 2
- **138**

</details>

**16.** Change binary 10010000 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 16
- **144**

</details>

**17.** Change binary 1000101 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 64 + 4 + 1
- **69**

</details>

**18.** Change binary 11010010 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 128 + 64 + 16 + 2
- **210**

</details>

**19.** Change binary 1001 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 8 + 1
- **9**

</details>

**20.** Change binary 1100 to decimal.

<details><summary>Show the working</summary>

- Add the place values that have a 1: 8 + 4
- **12**

</details>

### Octal and hexadecimal

One octal digit is 3 bits. One hexadecimal digit is 4 bits. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.

**1.** Change octal 7574 to decimal.

<details><summary>Show the working</summary>

- 7×8³ + 5×8² + 7×8¹ + 4×8⁰
- 3584 + 320 + 56 + 4
- **3964**

</details>

**2.** Change decimal 136 to hexadecimal.

<details><summary>Show the working</summary>

- 136 ÷ 16 = 8, remainder 8
- 8 ÷ 16 = 0, remainder 8
- Read the remainders from bottom to top.
- **88**

</details>

**3.** Change decimal 794 to octal.

<details><summary>Show the working</summary>

- 794 ÷ 8 = 99, remainder 2
- 99 ÷ 8 = 12, remainder 3
- 12 ÷ 8 = 1, remainder 4
- 1 ÷ 8 = 0, remainder 1
- Read the remainders from bottom to top.
- **1432**

</details>

**4.** Change decimal 3069 to hexadecimal.

<details><summary>Show the working</summary>

- 3069 ÷ 16 = 191, remainder 13 = D
- 191 ÷ 16 = 11, remainder 15 = F
- 11 ÷ 16 = 0, remainder 11 = B
- Read the remainders from bottom to top.
- **BFD**

</details>

**5.** Change octal 6326 to decimal.

<details><summary>Show the working</summary>

- 6×8³ + 3×8² + 2×8¹ + 6×8⁰
- 3072 + 192 + 16 + 6
- **3286**

</details>

**6.** Change octal 2166 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 010 001 110 110
- Group again in 4s from the right: 0100 0111 0110
- **476**

</details>

**7.** Change octal 4706 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 100 111 000 110
- Group again in 4s from the right: 1001 1100 0110
- **9C6**

</details>

**8.** Change octal 5574 to decimal.

<details><summary>Show the working</summary>

- 5×8³ + 5×8² + 7×8¹ + 4×8⁰
- 2560 + 320 + 56 + 4
- **2940**

</details>

**9.** Change hexadecimal 996 to decimal.

<details><summary>Show the working</summary>

- 9×16² + 9×16¹ + 6×16⁰
- 2304 + 144 + 6
- **2454**

</details>

**10.** Change octal 3346 to decimal.

<details><summary>Show the working</summary>

- 3×8³ + 3×8² + 4×8¹ + 6×8⁰
- 1536 + 192 + 32 + 6
- **1766**

</details>

**11.** Change octal 6700 to decimal.

<details><summary>Show the working</summary>

- 6×8³ + 7×8² + 0×8¹ + 0×8⁰
- 3072 + 448 + 0 + 0
- **3520**

</details>

**12.** Change hexadecimal B54 to decimal.

<details><summary>Show the working</summary>

- 11×16² + 5×16¹ + 4×16⁰
- 2816 + 80 + 4
- **2900**

</details>

**13.** Change octal 2112 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 010 001 001 010
- Group again in 4s from the right: 0100 0100 1010
- **44A**

</details>

**14.** Change decimal 1319 to octal.

<details><summary>Show the working</summary>

- 1319 ÷ 8 = 164, remainder 7
- 164 ÷ 8 = 20, remainder 4
- 20 ÷ 8 = 2, remainder 4
- 2 ÷ 8 = 0, remainder 2
- Read the remainders from bottom to top.
- **2447**

</details>

**15.** Change hexadecimal 4A0 to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0100 1010 0000
- Group again in 3s from the right: 010 010 100 000
- **2240**

</details>

**16.** Change octal 3421 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 011 100 010 001
- Group again in 4s from the right: 0111 0001 0001
- **711**

</details>

**17.** Change octal 4252 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 100 010 101 010
- Group again in 4s from the right: 1000 1010 1010
- **8AA**

</details>

**18.** Change hexadecimal EF5 to decimal.

<details><summary>Show the working</summary>

- 14×16² + 15×16¹ + 5×16⁰
- 3584 + 240 + 5
- **3829**

</details>

**19.** Change hexadecimal 86E to decimal.

<details><summary>Show the working</summary>

- 8×16² + 6×16¹ + 14×16⁰
- 2048 + 96 + 14
- **2158**

</details>

**20.** Change octal 5273 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 101 010 111 011
- Group again in 4s from the right: 1010 1011 1011
- **ABB**

</details>

### Binary fractions

After the point the places are 1/2, 1/4, 1/8, 1/16 and 1/32.

**1.** Change binary 0.0011 to decimal.

<details><summary>Show the working</summary>

- Whole part: 0
- Fraction part: 1/8 + 1/16 = 0.1875
- **0.1875**

</details>

**2.** Change 11.78125 to binary.

<details><summary>Show the working</summary>

- Whole part: 11 = 1011
- 0.78125 × 2 = 1.5625, take 1
- 0.5625 × 2 = 1.125, take 1
- 0.125 × 2 = 0.25, take 0
- 0.25 × 2 = 0.5, take 0
- 0.5 × 2 = 1, take 1
- **1011.11001**

</details>

**3.** Change 14.625 to binary.

<details><summary>Show the working</summary>

- Whole part: 14 = 1110
- 0.625 × 2 = 1.25, take 1
- 0.25 × 2 = 0.5, take 0
- 0.5 × 2 = 1, take 1
- **1110.101**

</details>

**4.** Change 3.03125 to binary.

<details><summary>Show the working</summary>

- Whole part: 3 = 11
- 0.03125 × 2 = 0.0625, take 0
- 0.0625 × 2 = 0.125, take 0
- 0.125 × 2 = 0.25, take 0
- 0.25 × 2 = 0.5, take 0
- 0.5 × 2 = 1, take 1
- **11.00001**

</details>

**5.** Change binary 0.11011 to decimal.

<details><summary>Show the working</summary>

- Whole part: 0
- Fraction part: 1/2 + 1/4 + 1/16 + 1/32 = 0.84375
- **0.84375**

</details>

**6.** Change 1.71875 to binary.

<details><summary>Show the working</summary>

- Whole part: 1 = 1
- 0.71875 × 2 = 1.4375, take 1
- 0.4375 × 2 = 0.875, take 0
- 0.875 × 2 = 1.75, take 1
- 0.75 × 2 = 1.5, take 1
- 0.5 × 2 = 1, take 1
- **1.10111**

</details>

**7.** Change binary 101.11 to decimal.

<details><summary>Show the working</summary>

- Whole part: 5
- Fraction part: 1/2 + 1/4 = 0.75
- **5.75**

</details>

**8.** Change binary 1001.1011 to decimal.

<details><summary>Show the working</summary>

- Whole part: 9
- Fraction part: 1/2 + 1/8 + 1/16 = 0.6875
- **9.6875**

</details>

**9.** Change 15.1875 to binary.

<details><summary>Show the working</summary>

- Whole part: 15 = 1111
- 0.1875 × 2 = 0.375, take 0
- 0.375 × 2 = 0.75, take 0
- 0.75 × 2 = 1.5, take 1
- 0.5 × 2 = 1, take 1
- **1111.0011**

</details>

**10.** Change 5.90625 to binary.

<details><summary>Show the working</summary>

- Whole part: 5 = 101
- 0.90625 × 2 = 1.8125, take 1
- 0.8125 × 2 = 1.625, take 1
- 0.625 × 2 = 1.25, take 1
- 0.25 × 2 = 0.5, take 0
- 0.5 × 2 = 1, take 1
- **101.11101**

</details>

**11.** Change binary 110.101 to decimal.

<details><summary>Show the working</summary>

- Whole part: 6
- Fraction part: 1/2 + 1/8 = 0.625
- **6.625**

</details>

**12.** Change 13.25 to binary.

<details><summary>Show the working</summary>

- Whole part: 13 = 1101
- 0.25 × 2 = 0.5, take 0
- 0.5 × 2 = 1, take 1
- **1101.01**

</details>

**13.** Change 10.5625 to binary.

<details><summary>Show the working</summary>

- Whole part: 10 = 1010
- 0.5625 × 2 = 1.125, take 1
- 0.125 × 2 = 0.25, take 0
- 0.25 × 2 = 0.5, take 0
- 0.5 × 2 = 1, take 1
- **1010.1001**

</details>

**14.** Change binary 1110.1001 to decimal.

<details><summary>Show the working</summary>

- Whole part: 14
- Fraction part: 1/2 + 1/16 = 0.5625
- **14.5625**

</details>

**15.** Change binary 11.0101 to decimal.

<details><summary>Show the working</summary>

- Whole part: 3
- Fraction part: 1/4 + 1/16 = 0.3125
- **3.3125**

</details>

**16.** Change 7.75 to binary.

<details><summary>Show the working</summary>

- Whole part: 7 = 111
- 0.75 × 2 = 1.5, take 1
- 0.5 × 2 = 1, take 1
- **111.11**

</details>

**17.** Change 12.125 to binary.

<details><summary>Show the working</summary>

- Whole part: 12 = 1100
- 0.125 × 2 = 0.25, take 0
- 0.25 × 2 = 0.5, take 0
- 0.5 × 2 = 1, take 1
- **1100.001**

</details>

**18.** Change binary 0.011 to decimal.

<details><summary>Show the working</summary>

- Whole part: 0
- Fraction part: 1/4 + 1/8 = 0.375
- **0.375**

</details>

**19.** Change 2.75 to binary.

<details><summary>Show the working</summary>

- Whole part: 2 = 10
- 0.75 × 2 = 1.5, take 1
- 0.5 × 2 = 1, take 1
- **10.11**

</details>

**20.** Change 6.96875 to binary.

<details><summary>Show the working</summary>

- Whole part: 6 = 110
- 0.96875 × 2 = 1.9375, take 1
- 0.9375 × 2 = 1.875, take 1
- 0.875 × 2 = 1.75, take 1
- 0.75 × 2 = 1.5, take 1
- 0.5 × 2 = 1, take 1
- **110.11111**

</details>

### Negative numbers

For 2’s complement: turn over every bit, then add 1. The same steps bring you back.

**1.** Write −92 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +92 = 01011100
- Sign-magnitude, change the first bit: **11011100**
- 1’s complement, turn over every bit: **10100011**
- 2’s complement, add 1: **10100100**

</details>

**2.** Write −75 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +75 = 01001011
- Sign-magnitude, change the first bit: **11001011**
- 1’s complement, turn over every bit: **10110100**
- 2’s complement, add 1: **10110101**

</details>

**3.** Write −22 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +22 = 00010110
- Sign-magnitude, change the first bit: **10010110**
- 1’s complement, turn over every bit: **11101001**
- 2’s complement, add 1: **11101010**

</details>

**4.** What number is 10101010 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 01010101, add 1: 01010110 = 86
- **−86**

</details>

**5.** What number is 10100101 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 01011010, add 1: 01011011 = 91
- **−91**

</details>

**6.** What number is 11101100 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 00010011, add 1: 00010100 = 20
- **−20**

</details>

**7.** What number is 11011011 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 00100100, add 1: 00100101 = 37
- **−37**

</details>

**8.** Write −99 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +99 = 01100011
- Sign-magnitude, change the first bit: **11100011**
- 1’s complement, turn over every bit: **10011100**
- 2’s complement, add 1: **10011101**

</details>

**9.** What number is 11000100 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 00111011, add 1: 00111100 = 60
- **−60**

</details>

**10.** What number is 10000001 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 01111110, add 1: 01111111 = 127
- **−127**

</details>

**11.** Write −4 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +4 = 00000100
- Sign-magnitude, change the first bit: **10000100**
- 1’s complement, turn over every bit: **11111011**
- 2’s complement, add 1: **11111100**

</details>

**12.** Write −123 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +123 = 01111011
- Sign-magnitude, change the first bit: **11111011**
- 1’s complement, turn over every bit: **10000100**
- 2’s complement, add 1: **10000101**

</details>

**13.** Write −109 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +109 = 01101101
- Sign-magnitude, change the first bit: **11101101**
- 1’s complement, turn over every bit: **10010010**
- 2’s complement, add 1: **10010011**

</details>

**14.** Write −39 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +39 = 00100111
- Sign-magnitude, change the first bit: **10100111**
- 1’s complement, turn over every bit: **11011000**
- 2’s complement, add 1: **11011001**

</details>

**15.** What number is 11110101 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 00001010, add 1: 00001011 = 11
- **−11**

</details>

**16.** What number is 11011111 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 00100000, add 1: 00100001 = 33
- **−33**

</details>

**17.** What number is 11101011 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 00010100, add 1: 00010101 = 21
- **−21**

</details>

**18.** What number is 10111010 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 01000101, add 1: 01000110 = 70
- **−70**

</details>

**19.** What number is 10101011 in 8-bit 2’s complement?

<details><summary>Show the working</summary>

- The first bit is 1, so the number is negative.
- Turn over: 01010100, add 1: 01010101 = 85
- **−85**

</details>

**20.** Write −119 in 8-bit sign-magnitude, 1’s complement and 2’s complement.

<details><summary>Show the working</summary>

- +119 = 01110111
- Sign-magnitude, change the first bit: **11110111**
- 1’s complement, turn over every bit: **10001000**
- 2’s complement, add 1: **10001001**

</details>

### Adding signed numbers and spotting overflow

Overflow happens only when both numbers have the same sign and the result has the other sign.

**1.** Add 01000001 and 10000111 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 65 + (−121) = −56
- 8-bit result: 11001000, which means −56
- **No overflow**: the result is right

</details>

**2.** Add 11101101 and 00011100 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −19 + 28 = 9
- 8-bit result: 00001001, which means 9, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**3.** Add 01110010 and 10010101 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 114 + (−107) = 7
- 8-bit result: 00000111, which means 7, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**4.** Add 00000010 and 10010001 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 2 + (−111) = −109
- 8-bit result: 10010011, which means −109
- **No overflow**: the result is right

</details>

**5.** Add 00011100 and 01011001 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 28 + 89 = 117
- 8-bit result: 01110101, which means 117
- **No overflow**: the result is right

</details>

**6.** Add 10110001 and 10111111 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −79 + (−65) = −144
- 8-bit result: 01110000, which means 112, and the carry out of the last bit is dropped
- **Overflow**: the true answer does not fit in −128 to 127

</details>

**7.** Add 11100100 and 00100001 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −28 + 33 = 5
- 8-bit result: 00000101, which means 5, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**8.** Add 11011100 and 00110111 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −36 + 55 = 19
- 8-bit result: 00010011, which means 19, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**9.** Add 01110000 and 10110101 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 112 + (−75) = 37
- 8-bit result: 00100101, which means 37, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**10.** Add 10110010 and 00110110 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −78 + 54 = −24
- 8-bit result: 11101000, which means −24
- **No overflow**: the result is right

</details>

**11.** Add 01010100 and 00110100 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 84 + 52 = 136
- 8-bit result: 10001000, which means −120
- **Overflow**: the true answer does not fit in −128 to 127

</details>

**12.** Add 11100000 and 11010010 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −32 + (−46) = −78
- 8-bit result: 10110010, which means −78, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**13.** Add 01101011 and 10100101 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 107 + (−91) = 16
- 8-bit result: 00010000, which means 16, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**14.** Add 10100100 and 01001110 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −92 + 78 = −14
- 8-bit result: 11110010, which means −14
- **No overflow**: the result is right

</details>

**15.** Add 10100011 and 11000001 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −93 + (−63) = −156
- 8-bit result: 01100100, which means 100, and the carry out of the last bit is dropped
- **Overflow**: the true answer does not fit in −128 to 127

</details>

**16.** Add 10010100 and 11011000 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −108 + (−40) = −148
- 8-bit result: 01101100, which means 108, and the carry out of the last bit is dropped
- **Overflow**: the true answer does not fit in −128 to 127

</details>

**17.** Add 10100111 and 11110001 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: −89 + (−15) = −104
- 8-bit result: 10011000, which means −104, and the carry out of the last bit is dropped
- **No overflow**: the result is right

</details>

**18.** Add 01011001 and 01100100 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 89 + 100 = 189
- 8-bit result: 10111101, which means −67
- **Overflow**: the true answer does not fit in −128 to 127

</details>

**19.** Add 01011111 and 01111100 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 95 + 124 = 219
- 8-bit result: 11011011, which means −37
- **Overflow**: the true answer does not fit in −128 to 127

</details>

**20.** Add 01110111 and 01100010 as 8-bit 2’s complement numbers. Is there an overflow?

<details><summary>Show the working</summary>

- As decimal: 119 + 98 = 217
- 8-bit result: 11011001, which means −39
- **Overflow**: the true answer does not fit in −128 to 127

</details>

### BCD, excess-3 and Gray code

BCD and excess-3 work digit by digit. Gray code changes only one bit from each number to the next.

**1.** Write decimal 775 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 10, 10, 8
- **1010 1010 1000**

</details>

**2.** Write decimal 685 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 9, 11, 8
- **1001 1011 1000**

</details>

**3.** Write decimal 452 in BCD.

<details><summary>Show the working</summary>

- Write 4 bits for each decimal digit.
- **0100 0101 0010**
- Pure binary would be 111000100, which is different.

</details>

**4.** Change Gray code 11110 to binary.

<details><summary>Show the working</summary>

- Copy the first bit. After that, XOR each Gray bit with the binary bit just found.
- **10100**

</details>

**5.** Write decimal 52 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 8, 5
- **1000 0101**

</details>

**6.** Change Gray code 10010 to binary.

<details><summary>Show the working</summary>

- Copy the first bit. After that, XOR each Gray bit with the binary bit just found.
- **11100**

</details>

**7.** Write decimal 986 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 12, 11, 9
- **1100 1011 1001**

</details>

**8.** Change Gray code 1000 to binary.

<details><summary>Show the working</summary>

- Copy the first bit. After that, XOR each Gray bit with the binary bit just found.
- **1111**

</details>

**9.** Write decimal 744 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 10, 7, 7
- **1010 0111 0111**

</details>

**10.** Write decimal 815 in BCD.

<details><summary>Show the working</summary>

- Write 4 bits for each decimal digit.
- **1000 0001 0101**
- Pure binary would be 1100101111, which is different.

</details>

**11.** Write decimal 692 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 9, 12, 5
- **1001 1100 0101**

</details>

**12.** Write decimal 157 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 4, 8, 10
- **0100 1000 1010**

</details>

**13.** Change Gray code 1011000 to binary.

<details><summary>Show the working</summary>

- Copy the first bit. After that, XOR each Gray bit with the binary bit just found.
- **1101111**

</details>

**14.** Change Gray code 1011010 to binary.

<details><summary>Show the working</summary>

- Copy the first bit. After that, XOR each Gray bit with the binary bit just found.
- **1101100**

</details>

**15.** Write decimal 383 in excess-3 code.

<details><summary>Show the working</summary>

- Add 3 to each digit, then write 4 bits: 6, 11, 6
- **0110 1011 0110**

</details>

**16.** Write decimal 857 in BCD.

<details><summary>Show the working</summary>

- Write 4 bits for each decimal digit.
- **1000 0101 0111**
- Pure binary would be 1101011001, which is different.

</details>

**17.** Change binary 110001 to Gray code.

<details><summary>Show the working</summary>

- Copy the first bit. After that, XOR each bit with the bit on its left.
- **101001**

</details>

**18.** Write decimal 874 in BCD.

<details><summary>Show the working</summary>

- Write 4 bits for each decimal digit.
- **1000 0111 0100**
- Pure binary would be 1101101010, which is different.

</details>

**19.** Write decimal 531 in BCD.

<details><summary>Show the working</summary>

- Write 4 bits for each decimal digit.
- **0101 0011 0001**
- Pure binary would be 1000010011, which is different.

</details>

**20.** Write decimal 669 in BCD.

<details><summary>Show the working</summary>

- Write 4 bits for each decimal digit.
- **0110 0110 1001**
- Pure binary would be 1010011101, which is different.

</details>

### IEEE 754 single precision

1 sign bit, 8 exponent bits (bias 127), 23 fraction bits. The 1 before the point is not stored.

**1.** Write −20.875 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.0100111 × 2⁴
- Stored exponent: 4 + 127 = 131 = 10000011
- Fraction: 0100111, then zeros up to 23 bits
- **1 10000011 0100111…** = C1A70000 in hexadecimal

</details>

**2.** Write 61.5 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.111011 × 2⁵
- Stored exponent: 5 + 127 = 132 = 10000100
- Fraction: 111011, then zeros up to 23 bits
- **0 10000100 111011…** = 42760000 in hexadecimal

</details>

**3.** Write −19 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.0011 × 2⁴
- Stored exponent: 4 + 127 = 131 = 10000011
- Fraction: 0011, then zeros up to 23 bits
- **1 10000011 0011…** = C1980000 in hexadecimal

</details>

**4.** Write −13.25 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.10101 × 2³
- Stored exponent: 3 + 127 = 130 = 10000010
- Fraction: 10101, then zeros up to 23 bits
- **1 10000010 10101…** = C1540000 in hexadecimal

</details>

**5.** Write −16.25 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.000001 × 2⁴
- Stored exponent: 4 + 127 = 131 = 10000011
- Fraction: 000001, then zeros up to 23 bits
- **1 10000011 000001…** = C1820000 in hexadecimal

</details>

**6.** Write 23.5 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.01111 × 2⁴
- Stored exponent: 4 + 127 = 131 = 10000011
- Fraction: 01111, then zeros up to 23 bits
- **0 10000011 01111…** = 41BC0000 in hexadecimal

</details>

**7.** Write 126 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.11111 × 2⁶
- Stored exponent: 6 + 127 = 133 = 10000101
- Fraction: 11111, then zeros up to 23 bits
- **0 10000101 11111…** = 42FC0000 in hexadecimal

</details>

**8.** Write −19.625 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.0011101 × 2⁴
- Stored exponent: 4 + 127 = 131 = 10000011
- Fraction: 0011101, then zeros up to 23 bits
- **1 10000011 0011101…** = C19D0000 in hexadecimal

</details>

**9.** Write −190 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.011111 × 2⁷
- Stored exponent: 7 + 127 = 134 = 10000110
- Fraction: 011111, then zeros up to 23 bits
- **1 10000110 011111…** = C33E0000 in hexadecimal

</details>

**10.** Write 63.75 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.1111111 × 2⁵
- Stored exponent: 5 + 127 = 132 = 10000100
- Fraction: 1111111, then zeros up to 23 bits
- **0 10000100 1111111…** = 427F0000 in hexadecimal

</details>

**11.** Write −6.78125 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.1011001 × 2²
- Stored exponent: 2 + 127 = 129 = 10000001
- Fraction: 1011001, then zeros up to 23 bits
- **1 10000001 1011001…** = C0D90000 in hexadecimal

</details>

**12.** Write −32.5 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.000001 × 2⁵
- Stored exponent: 5 + 127 = 132 = 10000100
- Fraction: 000001, then zeros up to 23 bits
- **1 10000100 000001…** = C2020000 in hexadecimal

</details>

**13.** Write 4.90625 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.0011101 × 2²
- Stored exponent: 2 + 127 = 129 = 10000001
- Fraction: 0011101, then zeros up to 23 bits
- **0 10000001 0011101…** = 409D0000 in hexadecimal

</details>

**14.** Write 11.3125 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.0110101 × 2³
- Stored exponent: 3 + 127 = 130 = 10000010
- Fraction: 0110101, then zeros up to 23 bits
- **0 10000010 0110101…** = 41350000 in hexadecimal

</details>

**15.** Write −3.25 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 1
- Normal form: 1.101 × 2¹
- Stored exponent: 1 + 127 = 128 = 10000000
- Fraction: 101, then zeros up to 23 bits
- **1 10000000 101…** = C0500000 in hexadecimal

</details>

**16.** Write 7.3125 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.110101 × 2²
- Stored exponent: 2 + 127 = 129 = 10000001
- Fraction: 110101, then zeros up to 23 bits
- **0 10000001 110101…** = 40EA0000 in hexadecimal

</details>

**17.** Write 6.21875 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.1000111 × 2²
- Stored exponent: 2 + 127 = 129 = 10000001
- Fraction: 1000111, then zeros up to 23 bits
- **0 10000001 1000111…** = 40C70000 in hexadecimal

</details>

**18.** Write 5.5 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.011 × 2²
- Stored exponent: 2 + 127 = 129 = 10000001
- Fraction: 011, then zeros up to 23 bits
- **0 10000001 011…** = 40B00000 in hexadecimal

</details>

**19.** Write 4.25 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.0001 × 2²
- Stored exponent: 2 + 127 = 129 = 10000001
- Fraction: 0001, then zeros up to 23 bits
- **0 10000001 0001…** = 40880000 in hexadecimal

</details>

**20.** Write 1.40625 in IEEE 754 single precision.

<details><summary>Show the working</summary>

- Sign bit: 0
- Normal form: 1.01101 × 2⁰
- Stored exponent: 0 + 127 = 127 = 01111111
- Fraction: 01101, then zeros up to 23 bits
- **0 01111111 01101…** = 3FB40000 in hexadecimal

</details>

## Remember

### Number systems

**Start here.** 347 means 3 × 100 + 4 × 10 + 7. In binary the places are 1, 2, 4, 8 …; in hexadecimal 1, 16, 256 …

- **Decimal to binary:** divide the whole part by 2 again and again and read the remainders upwards. Multiply the fraction by 2 and read the whole parts downwards.
- **Binary to hex:** groups of 4 bits from the point. **To octal:** groups of 3.

**Worked example.** 13.625 = 1101.101₂ = 15.5₈ = D.A₁₆.

**Trap.** 0.1 has no exact binary form, so in Java `0.1 + 0.2 == 0.3` is false.

**Find the base.** If √41 = 5 in base b, then 4b + 1 = 25, so b = **6**.

### Complements

**Start here.** A car meter with 4 digits that goes back 1 from 0000 shows 9999. So 9999 can stand for −1. Computers do this in binary: subtraction becomes addition.

| | Rule | 0101 (5) becomes |
|---|---|---|
| 1's complement | Flip all bits | 1010 |
| **2's complement** | Flip and add 1 | 1011 (−5) |

**Quick way:** from the right, copy up to and including the first 1, then flip the rest.

| n bits | Range | Zeros |
|---|---|---|
| Unsigned | 0 to 2ⁿ − 1 | 1 |
| Sign and magnitude, 1's complement | −(2ⁿ⁻¹ − 1) to 2ⁿ⁻¹ − 1 | 2 |
| **2's complement** | −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 | 1 |

**Overflow.** Adding two numbers of the *same* sign gives the opposite sign. In hardware: V = carry into the sign bit ⊕ carry out of it. In 4 bits, 0110 + 0011 = 1001: 6 + 3 looks like −7, so it is overflow.

**Trap.** A carry out is **not** overflow for signed numbers: 1111 + 0001 = 0000 with carry 1 is correct (−1 + 1 = 0).

**Sign extension:** to widen a signed number, repeat the sign bit. 1011 becomes 11111011.

### Floating point

**Start here.** It is scientific notation in binary: 6.02 × 10²³ keeps a sign, some digits and an exponent.

| IEEE 754 | Sign | Exponent | Fraction | Bias |
|---|---|---|---|---|
| Single, 32 bits | 1 | 8 | 23 | 127 |
| Double, 64 bits | 1 | 11 | 52 | 1023 |

> Value = (−1)ˢ × 1.F × 2^(E − bias)

The leading 1 is not stored, which saves a bit.

**Worked example: −6.5 in single precision**

1. 6.5 = 110.1₂ = 1.101 × 2².
2. E = 2 + 127 = 129 = 10000001.
3. Bits: 1 10000001 10100000000000000000000 = **C0D00000**₁₆.

| E | F | Meaning |
|---|---|---|
| 0 | 0 | ±0 |
| 0 | not 0 | Denormal: 0.F × 2^(1 − bias) |
| All 1s | 0 | ±∞ |
| All 1s | not 0 | NaN |

**Expert note.** More exponent bits give more *range*; more fraction bits give more *precision*. Addition is not associative: with a large A, (A + (−A)) + 1 = 1, but A + (−A + 1) may be 0.

### Codes

| Code | Point | 5 is |
|---|---|---|
| BCD (8421) | 4 bits for each decimal digit | 0101 |
| Excess-3 | BCD + 3; self-complementing | 1000 |
| Gray | Neighbours differ in one bit | 0111 |

Binary to Gray: keep the first bit, then XOR neighbours. 1011 → **1110**. **BCD addition:** if a digit is over 9 or gives a carry, add 6.

### Error detection and correction

**Hamming distance** = number of places in which two words differ. With minimum distance d you can detect **d − 1** errors, or correct **⌊(d − 1)/2⌋**.

- **Parity bit:** makes the number of 1s even (or odd). It finds any *odd* number of errors.
- **Checksum** and **CRC** are explained in Unit 9.

**Hamming code** for m data bits: r check bits with 2ʳ ≥ m + r + 1. For 4 data bits, r = 3. Check bits sit at positions 1, 2, 4.

**Worked example.** Data 1011, even parity:

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Kind | p₁ | p₂ | d | p₄ | d | d | d |
| Bit | **0** | **1** | 1 | **0** | 0 | 1 | 1 |

p₁ checks positions 1, 3, 5, 7; p₂ checks 2, 3, 6, 7; p₄ checks 4, 5, 6, 7. If position 6 is received wrong, checks p₂ and p₄ fail: 2 + 4 = **6**. The failed checks give the address of the error.

### Multiplication

**Shift and add** works as on paper: for every 1 in the multiplier, add the multiplicand, then shift.

**Booth's algorithm** handles signed numbers and skips runs of 1s, because 0111 = 1000 − 1.

| Q₀ Q₋₁ | Action, then arithmetic shift right |
|---|---|
| 00 or 11 | Nothing |
| 10 | A ← A − M |
| 01 | A ← A + M |

**Worked example.** 5 × (−3): M = 0101, −M = 1011, Q = 1101.

| Step | Action | A | Q | Q₋₁ |
|---|---|---|---|---|
| Start | – | 0000 | 1101 | 0 |
| 1 | 10: A − M, shift | 1101 | 1110 | 1 |
| 2 | 01: A + M, shift | 0001 | 0111 | 0 |
| 3 | 10: A − M, shift | 1110 | 0011 | 1 |
| 4 | 11: Nothing, shift | 1111 | 0001 | 1 |

The result is 1111 0001 = **−15**.

The worst case is alternating bits (0101…). The best is a long run of equal bits.

### Division

**Restoring division.** Shift A, Q left. Subtract M from A. If A is negative, set Q₀ = 0 and add M back; if not, set Q₀ = 1.

**Worked example.** 11 ÷ 3: M = 0011, Q = 1011.

| Step | A, Q after the shift | A − M | Result |
|---|---|---|---|
| 1 | 00001 011· | −2 | negative: restore, Q₀ = 0: A = 00001, Q = 0110 |
| 2 | 00010 110· | −1 | negative: restore, Q₀ = 0: A = 00010, Q = 1100 |
| 3 | 00101 100· | 2 | keep, Q₀ = 1: A = 00010, Q = 1001 |
| 4 | 00101 001· | 2 | keep, Q₀ = 1: A = 00010, Q = 0011 |

Quotient 0011 = **3**, remainder 0010 = **2**.

**Non-restoring** division does not add back. If A is negative, the next step *adds* M in place of subtracting. It needs one operation per bit, plus a possible final correction.

**Divide overflow** occurs if the quotient does not fit, or the divisor is 0.

### Floating-point arithmetic

- **Add:** compare exponents, shift the *smaller* number right, add, normalise, round.
- **Multiply:** add exponents (subtract one bias), multiply fractions, normalise, round.

## Recall

**What is the 8-bit 2's complement of 44?**

**11010100**. 44 is 00101100.

---

**How many check bits does a Hamming code need for 16 data bits?**

**5**. 2⁵ = 32 ≥ 16 + 5 + 1.

---

**Which number is 0x41200000 in single precision?**

**10**. E = 130, so 1.25 × 2³.

---

**Convert Gray 1101 to binary.**

**1001**. Keep 1, then XOR each result with the next bit.
