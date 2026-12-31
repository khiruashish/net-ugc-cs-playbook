# Number system conversions and exam shortcuts

Binary, octal, decimal and hexadecimal: every change in both directions, with quick methods for the exam

## Start

### The idea in one minute

Count the fingers on both hands and you write 10. A computer has only two "fingers", 0 and 1, so it writes the same amount as 1010. The amount never changes. Only the way of writing changes.

### Words you need first

| Word | Meaning |
|---|---|
| **Base** | how many different digits a system has |
| **Bit** | one binary digit, 0 or 1 |
| **Place value** | what a digit is worth because of its place |
| **Remainder** | what is left after a division |
| **Group** | bits taken together, 3 for octal and 4 for hexadecimal |

### The whole picture

```mermaid
flowchart TD
R["Number systems"]
R --> A0["Binary - 0 and 1"]
R --> A1["Octal - 0 to 7"]
R --> A2["Decimal - 0 to 9"]
R --> A3["Hexadecimal - 0 to 9 and A to F"]
```

### The four number systems

Each system has its own number of digits, called the base. Binary has 2, octal has 8, decimal has 10 and hexadecimal has 16. After 9, hexadecimal uses letters: A is 10, B is 11, C is 12, D is 13, E is 14 and F is 15.

**Picture it:** A clock with 12 hours goes back to the start after 12. Each number system goes back to 0 after its last digit, and carries 1 to the next place.

**Advantages**

- Binary fits electric switches
- Octal and hexadecimal are short forms of binary that people can read

**Disadvantages and limits**

- Binary numbers are long
- The same digits mean different amounts in different bases

**Where it is used**

- Memory addresses, web colours, network addresses, file permissions

> **Common mistake:** A digit is always smaller than its base. Octal never has 8 or 9.

### Decimal to any base

Divide by the new base again and again. Write down each remainder. Then read the remainders upwards.

**Example:** Change 200 to hexadecimal. 200 divided by 16 is 12, and 8 is left. 12 is written as C. So the answer is C8.

> **Common mistake:** Do not read the remainders downwards. The first remainder is the last digit.

### Any base to decimal

Multiply each digit by its place value and add. Binary places are 1, 2, 4, 8 and 16. Octal places are 1, 8 and 64. Hexadecimal places are 1, 16 and 256.

**Example:** Octal 310 is 3 times 64, plus 1 times 8. That is 192 plus 8, which is 200.

### Binary and octal

One octal digit is exactly three bits. From binary, group the bits in threes, starting from the right. From octal, write three bits for each digit.

**Example:** Binary 10111010 is grouped as 010, 111 and 010. That gives octal 272.

### Binary and hexadecimal

One hexadecimal digit is exactly four bits. The four places are worth 8, 4, 2 and 1. Group in fours from the right.

**Example:** Binary 10111010 is grouped as 1011 and 1010. That gives B and A.

> **Common mistake:** Keep the zeros inside a number. The digit 5 is 0101 in hexadecimal, not 101.

### Octal and hexadecimal

Go through binary. Write the bits of each digit, and then group them again in the new size.

**Example:** Octal 57 is 101 and 111. Grouped in fours it is 0010 and 1111. That gives hexadecimal 2F.

**Disadvantages and limits**

- Going through decimal also works, but it is slower and brings more mistakes

### Numbers with a point: the basics

Change the two sides separately. After the point, multiply by the new base and read the whole parts downwards.

**Example:** Change 0.625 to binary. Twice 0.625 is 1.25, so take 1. Twice 0.25 is 0.5, so take 0. Twice 0.5 is 1, so take 1. The answer is 0.101.

> **Common mistake:** Some fractions never end in binary, for example 0.1.

### Shortcuts for the exam: the basics

You choose from four options, so you often need only one digit. The last digit is the remainder after dividing by the base.

**Main points**

- Between binary, octal and hexadecimal, group the bits and never use decimal
- For large decimal numbers, change to hexadecimal first and then to binary
- A row of ones is one less than the next power of 2, so eight ones make 255
- Each zero at the end of a binary number doubles it

**Example:** Is decimal 746 written as 2EA or 2EB? 746 divided by 16 leaves 10, which is A. So it is 2EA.

## Lesson

### All twelve changes on one page

There are four systems, so there are twelve possible changes. You need only **three methods**.

```mermaid
flowchart LR
  D["Decimal, base 10"] -->|"divide, read remainders up"| B["Binary, base 2"]
  B -->|"add place values"| D
  B <-->|"groups of 3 bits"| O["Octal, base 8"]
  B <-->|"groups of 4 bits"| H["Hexadecimal, base 16"]
```

| From | To | Quickest way | Example |
|---|---|---|---|
| Binary | Octal | Group in 3s | 10111010₂ = 272₈ |
| Octal | Binary | Write 3 bits for each digit | 725₈ = 111010101₂ |
| Binary | Hexadecimal | Group in 4s | 10111010₂ = BA₁₆ |
| Hexadecimal | Binary | Write 4 bits for each digit | 3F₁₆ = 111111₂ |
| Octal | Hexadecimal | Through binary | 57₈ = 2F₁₆ |
| Hexadecimal | Octal | Through binary | A5₁₆ = 245₈ |
| Decimal | Binary | Subtract 128, 64, 32, … or divide by 2 | 181₁₀ = 10110101₂ |
| Binary | Decimal | Add the place values | 10110101₂ = 181₁₀ |
| Decimal | Octal | Divide by 8 | 200₁₀ = 310₈ |
| Octal | Decimal | Place values 64, 8, 1 | 310₈ = 200₁₀ |
| Decimal | Hexadecimal | Divide by 16 | 200₁₀ = C8₁₆ |
| Hexadecimal | Decimal | Place values 256, 16, 1 | C8₁₆ = 200₁₀ |

**The small number at the end is the base.** 10₂, 10₈, 10₁₀ and 10₁₆ are two, eight, ten and sixteen. Some papers write H for hexadecimal, O or Q for octal and B for binary: 3AH, 57O, 101B. In C, 0x3A is hexadecimal and 057 is octal.

### The one table to remember

If you know this table, most questions take a few seconds.

| Decimal | Binary | Octal | Hexadecimal |
|---|---|---|---|
| 0 | 0000 | 0 | 0 |
| 1 | 0001 | 1 | 1 |
| 2 | 0010 | 2 | 2 |
| 3 | 0011 | 3 | 3 |
| 4 | 0100 | 4 | 4 |
| 5 | 0101 | 5 | 5 |
| 6 | 0110 | 6 | 6 |
| 7 | 0111 | 7 | 7 |
| 8 | 1000 | 10 | 8 |
| 9 | 1001 | 11 | 9 |
| 10 | 1010 | 12 | **A** |
| 11 | 1011 | 13 | **B** |
| 12 | 1100 | 14 | **C** |
| 13 | 1101 | 15 | **D** |
| 14 | 1110 | 16 | **E** |
| 15 | 1111 | 17 | **F** |

**You need not learn the bits by heart.** The four places are worth **8, 4, 2, 1**. For D = 13, take 8 + 4 + 1, so 1101. For an octal digit the three places are worth **4, 2, 1**.

**Easy hooks:** A = 1010 looks like "ten ten". F = 1111 is all ones. C = 1100 is 12, a clock face.

**Powers to know**

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2ⁿ | 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 |

8² = 64, 8³ = 512, 8⁴ = 4096. 16² = 256, 16³ = 4096.

### Binary, octal and hexadecimal: only group the bits

8 = 2³ and 16 = 2⁴. So one octal digit is exactly 3 bits, and one hexadecimal digit is exactly 4 bits. No division is needed.

![The bits 100111101011 in groups of three give octal 4753, and in groups of four give hexadecimal 9EB](/assets/diagrams/regroup-bits.svg)

**Binary to octal.** Group in 3s **from the right**. Add zeros on the left if the last group is short.

**Worked example.** 10111010: 010 111 010 → 2 7 2. So 10111010₂ = 272₈.

**Binary to hexadecimal.** Group in 4s from the right.

**Worked example.** 1011101010: 0010 1110 1010 → 2 E A. So 1011101010₂ = 2EA₁₆.

**Octal to hexadecimal.** Write 3 bits for each octal digit, then group again in 4s.

**Worked example.** 2357₈: 010 011 101 111 → 0100 1110 1111 → 4 E F. So 2357₈ = 4EF₁₆.

**Hexadecimal to octal.** Write 4 bits for each digit, then group again in 3s.

**Worked example.** A5₁₆: 1010 0101 → 010 100 101 → 2 4 5. So A5₁₆ = 245₈.

> **Trap:** write **all** the bits of each inside digit. In 1A5₁₆ the 5 is 0101, not 101. In 305₈ the 0 is 000. If you leave out a zero, every digit to its left is wrong.

### Decimal to binary: three ways

**Way 1: divide by 2.** It always works, but it is slow.

![156 divided by 2 again and again gives the remainders 0, 0, 1, 1, 1, 0, 0, 1; read upwards they give 10011100](/assets/diagrams/divide-by-two.svg)

**Way 2: subtract place values.** This is quicker for numbers up to 255. Write 128, 64, 32, 16, 8, 4, 2, 1. Put 1 if the value fits, and take it away.

![The place values 128, 64, 32, 16, 8, 4, 2, 1 above the bits 10110101, which add up to 181](/assets/diagrams/bit-weights.svg)

**Worked example.** 181: 181 − 128 = 53, 53 − 32 = 21, 21 − 16 = 5, 5 − 4 = 1, 1 − 1 = 0. The places 128, 32, 16, 4 and 1 get a 1. So 181₁₀ = 10110101₂.

**Way 3: go through hexadecimal.** This is the best way for big numbers. One division by 16 does the work of four divisions by 2.

**Worked example.** 2539 ÷ 16 = 158, remainder 11 = B. 158 ÷ 16 = 9, remainder 14 = E. 9 ÷ 16 = 0, remainder 9. Read upwards: 9EB. Then write 4 bits for each digit: 1001 1110 1011. Two changes, only three divisions.

### Binary to decimal: add, or double and add

**Add the place values** when there are few 1s. 1000100₂ = 64 + 4 = 68₁₀.

**Double and add** works from left to right, and needs no powers. Start with 0. For each bit, double what you have and add the bit.

```mermaid
flowchart LR
  A["1"] -->|"×2 + 0"| B["2"]
  B -->|"×2 + 1"| C["5"]
  C -->|"×2 + 1"| D["11"]
  D -->|"×2 + 0"| E["22"]
  E -->|"×2 + 1"| F["45"]
```

So 101101₂ = 45₁₀.

**Same trick in other bases.** For octal, multiply by 8 and add. For hexadecimal, multiply by 16 and add. 2EA₁₆: 2 → 2 × 16 + 14 = 46 → 46 × 16 + 10 = **746**.

**When there are many 1s, subtract.** 11111011₂ is 11111111₂ without the 4: 255 − 4 = **251**.

### Decimal to octal and hexadecimal, and back

**Decimal to octal.** Divide by 8 and read the remainders upwards.

**Worked example.** 746 ÷ 8 = 93, remainder 2. 93 ÷ 8 = 11, remainder 5. 11 ÷ 8 = 1, remainder 3. 1 ÷ 8 = 0, remainder 1. So 746₁₀ = 1352₈.

**Decimal to hexadecimal.** Divide by 16. A remainder from 10 to 15 becomes A to F.

**Worked example.** 746 ÷ 16 = 46, remainder 10 = A. 46 ÷ 16 = 2, remainder 14 = E. 2 ÷ 16 = 0, remainder 2. So 746₁₀ = 2EA₁₆.

**Below 256, one division is enough.** 200 ÷ 16 = 12, remainder 8. 12 is C, so 200₁₀ = C8₁₆.

**Back to decimal.** Multiply each digit by its place value.

- 1352₈ = 1 × 512 + 3 × 64 + 5 × 8 + 2 = 512 + 192 + 40 + 2 = 746₁₀.
- 2EA₁₆ = 2 × 256 + 14 × 16 + 10 = 512 + 224 + 10 = 746₁₀.

### Numbers with a point

The part before the point and the part after it are changed **separately**.

| Change | What to do after the point |
|---|---|
| Decimal to another base | Multiply by the base. Read the whole parts **downwards** |
| Another base to decimal | Places are 1/base, 1/base², 1/base³, … |
| Binary to octal or hexadecimal | Group **from the point to the right**. Add zeros at the end |

![0.6875 multiplied by 2 four times gives the whole parts 1, 0, 1, 1, read downwards as 0.1011](/assets/diagrams/fraction-by-two.svg)

**Worked example.** 13.6875: 13₁₀ = 1101₂ and 0.6875₁₀ = 0.1011₂. So 13.6875₁₀ = 1101.1011₂.

**Then grouping gives the rest at once.** 1101.1011₂ = D.B₁₆. In 3s: 001 101 . 101 100 → 15.54₈.

> **Trap:** 0.1₂ = 0.8₁₆, not 0.1₁₆. After the point the zeros go on the **right**: 0.1 becomes 0.1000.

**Does it end?** A decimal fraction ends in binary only if, as a fraction in lowest terms, its lower number is a power of 2. 0.375 = 3/8 ends. 0.1 = 1/10 and 0.3 = 3/10 never end. A calculator or a computer must round them.

### Shortcuts for the exam

A question gives four options. Often one digit is enough to remove two or three of them.

```mermaid
flowchart TD
  A{"Both bases are 2, 8 or 16?"}
  A -->|"Yes"| G["Group the bits"]
  A -->|"No"| L["Check the last digit"]
  L --> F{"One option left?"}
  F -->|"Yes"| X["Mark it"]
  F -->|"No"| W["Find the next digit"]
```

**1. The last digit.** The last digit is the remainder.

- Last bit 0: the number is even. Last bit 1: odd.
- Last octal digit = remainder after dividing by 8. For a big number, use only its last three digits, because 1000 can be divided by 8 with nothing left. 53,746: 746 ÷ 8 leaves 2, so its octal form ends in **2**.
- Last hexadecimal digit = remainder after dividing by 16. Use only the last four digits, because 10,000 can be divided by 16 with nothing left.

*Example.* What is 746 in hexadecimal: 2EA, 2EB, 2DA or 2E8? 746 ÷ 16 leaves 10 = A. Only 2EA and 2DA stay. 2D₁₆ is 45 and 2E₁₆ is 46. 746 ÷ 16 is 46, so **2EA**.

**2. The size.** Count the digits.

| Hexadecimal digits | From | To |
|---|---|---|
| 2 | 16 | 255 |
| 3 | 256 | 4095 |
| 4 | 4096 | 65,535 |

So 746 must have three hexadecimal digits. For octal the limits are 8, 64, 512 and 4096.

**3. The digits that are allowed.** A digit is always smaller than the base. An octal number never has 8 or 9. So 128₈ cannot exist, and a number with a digit 7 has at least base 8.

**4. All ones.** n ones in binary = 2ⁿ − 1. So 11111111₂ = 255₁₀ = FF₁₆ = 377₈. In the same way 777₈ = 8³ − 1 = 511₁₀, and FFF₁₆ = 16³ − 1 = 4095₁₀.

**5. Near a power of 2.** Start from the round number. 250 = 255 − 5, so take 101 away from 11111111: **11111010**. 1027 = 1024 + 3 = 10000000011₂.

**6. Zeros at the end.** Each zero at the end of a binary number doubles it. 101₂ = 5₁₀, so 101000₂ = 5 × 8 = 40₁₀. If the last n bits are 0, the number can be divided by 2ⁿ.

**7. The digit-sum check.** Add the digits and divide by **base − 1**. The remainder is the same as for the number itself.

- Hexadecimal: divide by 15. 9EB₁₆: 9 + 14 + 11 = 34, which leaves 4. And 2539₁₀ ÷ 15 also leaves 4. It fits.
- Octal: divide by 7. 4753₈: 4 + 7 + 5 + 3 = 19, which leaves 5. And 2539 ÷ 7 also leaves 5.

It is the same idea as casting out nines in decimal. It finds many slips, but not two digits that have changed places. So a wrong remainder proves an error, while a right one does not prove the answer.

**8. How many bits?** To give N things different codes, use the smallest n with 2ⁿ ≥ N. 100 things need 7 bits, because 64 < 100 ≤ 128. For a number of d decimal digits, about 3.32 × d bits are needed.

### Compare and sort numbers in different bases

Papers like to ask which of four numbers is the largest. Change all of them to **one** base, usually decimal.

**Worked example.** Sort 110111₂, 66₈, 57₁₀ and 38₁₆.

| Number | In decimal |
|---|---|
| 110111₂ | 32 + 16 + 4 + 2 + 1 = 55 |
| 66₈ | 48 + 6 = 54 |
| 57₁₀ | 57 |
| 38₁₆ | 48 + 8 = 56 |

Smallest first: 66₈, 110111₂, 38₁₆, 57₁₀.

**Quick rule:** the same digits mean more in a bigger base. 101₂ < 101₈ < 101₁₀ < 101₁₆, which are 5, 65, 101 and 257.

### Find the unknown base

Write the place values with b and solve.

**Worked example.** 34 in base b is 22₁₀. Then 3b + 4 = 22, so b = **6**.

**Worked example.** In base b, √41 = 5. Then 4b + 1 = 25, so b = **6**. Check: the digits 4, 1 and 5 are all below 6.

**Always make that check.** If a digit is not smaller than b, the answer is wrong. More of this type is in [Data representation](/content/paper-2/unit-02/04-data-representation.md#finding-the-base-from-an-equation-codes-that-complement-themselves).

### Any base, and bases that are powers

The same methods work in every base. 47₁₀ in base 5: 47 ÷ 5 = 9, remainder 2; 9 ÷ 5 = 1, remainder 4; 1 ÷ 5 = 0, remainder 1. So 47₁₀ = 142₅.

**Between two bases that are not related,** go through decimal. **If one base is a power of the other,** group the digits:

| Bases | Group |
|---|---|
| 2 and 4 | 2 bits |
| 4 and 16 | 2 digits |
| 3 and 9 | 2 digits |

*Example.* 2131₄: 21 31 → 9 and 13 → 9D₁₆.

### Add and subtract in octal and hexadecimal

Work as in decimal, but carry at 8 or 16. When you borrow, you get 8 or 16.

**Worked example.** 9A₁₆ + 6F₁₆. A + F = 10 + 15 = 25 = 16 + 9: write 9, carry 1. 9 + 6 + 1 = 16: write 0, carry 1. Answer 109₁₆. Check: 154 + 111 = 265.

**Worked example.** 52₈ − 27₈. 2 is smaller than 7, so borrow 8: 10 − 7 = 3. Then 4 − 2 = 2. Answer 23₈. Check: 42 − 23 = 19.

**Negative numbers in hexadecimal.** Take each digit away from F, then add 1. This is the 2's complement, four bits at a time. For −45 in 8 bits: 45₁₀ = 2D₁₆ → D2 → **D3**. An 8-bit hexadecimal value that begins with 8 to F is negative if it is a signed number.

### Where you meet these numbers

| Where | Example |
|---|---|
| Memory addresses | 0x1F40 = 8000₁₀ |
| Colours on web pages | #FF8000: red 255, green 128, blue 0 |
| MAC and IPv6 addresses | Written in hexadecimal |
| IPv4 subnet masks | 255.255.255.192: the last part is 11000000 |
| Linux file permissions | Octal 755 = 111 101 101 = rwx r-x r-x |
| Characters | A is 65₁₀ = 41₁₆ = 1000001₂ |

**Subnet values are ones from the left:** 128, 192, 224, 240, 248, 252, 254, 255.

**Do not mix up BCD and binary.** BCD writes each **decimal digit** in 4 bits. 45 in BCD is 0100 0101, but 45 in binary is 101101. See [the codes](/content/paper-2/unit-02/04-data-representation.md#codes-bcd-excess-3-gray-and-ascii).

### Real exam questions of this type

These are short descriptions of past questions, with the quick way to answer each.

| Paper | Asked | Quick way |
|---|---|---|
| [December 2016, Paper 1](/content/papers/december-2016-paper-1.md), Q37 | Values of hexadecimal 11 and binary 1110.101 | 16 + 1 = 17, and 14 + 1/2 + 1/8 = 14.625 |
| [December 2016, Paper 2](/content/papers/december-2016-paper-2.md), Q9 | Octal 0.4051 in decimal | 4/8 + 5/512 ≈ 0.5098, and a little more from 1/4096: about 0.51 |
| [December 2016, Paper 2](/content/papers/december-2016-paper-2.md), Q10 | Octal 2357 in hexadecimal | The last 4 bits are 1111, so it ends in F: 4EF |
| [November 2017, Paper 2](/content/papers/november-2017-paper-2.md), Q7 | Binary 1011101011 in octal | 1 011 101 011 = 1353 |
| [July 2018, Paper 2](/content/papers/july-2018-paper-2.md), Q95 | 110101101 in hexadecimal | 1 1010 1101 = 1AD |

### Common mistakes

| Mistake | Right way |
|---|---|
| Reading the remainders downwards | Remainders go **up**. Whole parts of a fraction go **down** |
| Grouping whole numbers from the left | Start at the point and move away from it |
| Writing 10 for A | One place holds one digit: 10 is A, 15 is F |
| Using 8 or 9 in octal | The largest octal digit is 7 |
| Dropping inside zeros | Each digit keeps all its 3 or 4 bits |
| Going through decimal from octal to hexadecimal | Go through binary. It is quicker and safer |

**Expert note.** Grouping works because 16 = 2⁴: every four places of base 2 have the same total weight as one place of base 16. The same is true for any base r and rᵏ. The digit-sum check works because the base leaves the remainder 1 when divided by base − 1, so every place value leaves 1 too.

## Examples

### Decimal to octal and back

To octal: divide by 8, remainders upwards. To decimal: the places are 512, 64, 8 and 1.

**1.** Change decimal 2058 to octal.

<details><summary>Show the working</summary>

- 2058 ÷ 8 = 257, remainder 2
- 257 ÷ 8 = 32, remainder 1
- 32 ÷ 8 = 4, remainder 0
- 4 ÷ 8 = 0, remainder 4
- Read the remainders from bottom to top.
- **4012**

</details>

**2.** Change octal 2217 to decimal.

<details><summary>Show the working</summary>

- 2 × 512 + 2 × 64 + 1 × 8 + 7 × 1
- 1024 + 128 + 8 + 7
- **1167**

</details>

**3.** Change decimal 1627 to octal.

<details><summary>Show the working</summary>

- 1627 ÷ 8 = 203, remainder 3
- 203 ÷ 8 = 25, remainder 3
- 25 ÷ 8 = 3, remainder 1
- 3 ÷ 8 = 0, remainder 3
- Read the remainders from bottom to top.
- **3133**

</details>

**4.** Change decimal 1328 to octal.

<details><summary>Show the working</summary>

- 1328 ÷ 8 = 166, remainder 0
- 166 ÷ 8 = 20, remainder 6
- 20 ÷ 8 = 2, remainder 4
- 2 ÷ 8 = 0, remainder 2
- Read the remainders from bottom to top.
- **2460**

</details>

**5.** Change decimal 1816 to octal.

<details><summary>Show the working</summary>

- 1816 ÷ 8 = 227, remainder 0
- 227 ÷ 8 = 28, remainder 3
- 28 ÷ 8 = 3, remainder 4
- 3 ÷ 8 = 0, remainder 3
- Read the remainders from bottom to top.
- **3430**

</details>

**6.** Change octal 502 to decimal.

<details><summary>Show the working</summary>

- 5 × 64 + 0 × 8 + 2 × 1
- 320 + 0 + 2
- **322**

</details>

**7.** Change octal 2102 to decimal.

<details><summary>Show the working</summary>

- 2 × 512 + 1 × 64 + 0 × 8 + 2 × 1
- 1024 + 64 + 0 + 2
- **1090**

</details>

**8.** Change octal 4201 to decimal.

<details><summary>Show the working</summary>

- 4 × 512 + 2 × 64 + 0 × 8 + 1 × 1
- 2048 + 128 + 0 + 1
- **2177**

</details>

**9.** Change octal 3771 to decimal.

<details><summary>Show the working</summary>

- 3 × 512 + 7 × 64 + 7 × 8 + 1 × 1
- 1536 + 448 + 56 + 1
- **2041**

</details>

**10.** Change decimal 316 to octal.

<details><summary>Show the working</summary>

- 316 ÷ 8 = 39, remainder 4
- 39 ÷ 8 = 4, remainder 7
- 4 ÷ 8 = 0, remainder 4
- Read the remainders from bottom to top.
- **474**

</details>

**11.** Change decimal 406 to octal.

<details><summary>Show the working</summary>

- 406 ÷ 8 = 50, remainder 6
- 50 ÷ 8 = 6, remainder 2
- 6 ÷ 8 = 0, remainder 6
- Read the remainders from bottom to top.
- **626**

</details>

**12.** Change octal 4162 to decimal.

<details><summary>Show the working</summary>

- 4 × 512 + 1 × 64 + 6 × 8 + 2 × 1
- 2048 + 64 + 48 + 2
- **2162**

</details>

**13.** Change decimal 2169 to octal.

<details><summary>Show the working</summary>

- 2169 ÷ 8 = 271, remainder 1
- 271 ÷ 8 = 33, remainder 7
- 33 ÷ 8 = 4, remainder 1
- 4 ÷ 8 = 0, remainder 4
- Read the remainders from bottom to top.
- **4171**

</details>

**14.** Change decimal 1933 to octal.

<details><summary>Show the working</summary>

- 1933 ÷ 8 = 241, remainder 5
- 241 ÷ 8 = 30, remainder 1
- 30 ÷ 8 = 3, remainder 6
- 3 ÷ 8 = 0, remainder 3
- Read the remainders from bottom to top.
- **3615**

</details>

**15.** Change decimal 1113 to octal.

<details><summary>Show the working</summary>

- 1113 ÷ 8 = 139, remainder 1
- 139 ÷ 8 = 17, remainder 3
- 17 ÷ 8 = 2, remainder 1
- 2 ÷ 8 = 0, remainder 2
- Read the remainders from bottom to top.
- **2131**

</details>

**16.** Change octal 3157 to decimal.

<details><summary>Show the working</summary>

- 3 × 512 + 1 × 64 + 5 × 8 + 7 × 1
- 1536 + 64 + 40 + 7
- **1647**

</details>

**17.** Change decimal 2457 to octal.

<details><summary>Show the working</summary>

- 2457 ÷ 8 = 307, remainder 1
- 307 ÷ 8 = 38, remainder 3
- 38 ÷ 8 = 4, remainder 6
- 4 ÷ 8 = 0, remainder 4
- Read the remainders from bottom to top.
- **4631**

</details>

**18.** Change octal 1255 to decimal.

<details><summary>Show the working</summary>

- 1 × 512 + 2 × 64 + 5 × 8 + 5 × 1
- 512 + 128 + 40 + 5
- **685**

</details>

**19.** Change decimal 1911 to octal.

<details><summary>Show the working</summary>

- 1911 ÷ 8 = 238, remainder 7
- 238 ÷ 8 = 29, remainder 6
- 29 ÷ 8 = 3, remainder 5
- 3 ÷ 8 = 0, remainder 3
- Read the remainders from bottom to top.
- **3567**

</details>

**20.** Change octal 2156 to decimal.

<details><summary>Show the working</summary>

- 2 × 512 + 1 × 64 + 5 × 8 + 6 × 1
- 1024 + 64 + 40 + 6
- **1134**

</details>

### Decimal to hexadecimal and back

To hexadecimal: divide by 16, remainders upwards, and 10 to 15 become A to F. To decimal: the places are 256, 16 and 1.

**1.** Change decimal 3396 to hexadecimal.

<details><summary>Show the working</summary>

- 3396 ÷ 16 = 212, remainder 4
- 212 ÷ 16 = 13, remainder 4
- 13 ÷ 16 = 0, remainder 13 = D
- Read the remainders from bottom to top.
- **D44**

</details>

**2.** Change hexadecimal B37 to decimal.

<details><summary>Show the working</summary>

- 11 × 256 + 3 × 16 + 7 × 1
- 2816 + 48 + 7
- **2871**

</details>

**3.** Change decimal 1691 to hexadecimal.

<details><summary>Show the working</summary>

- 1691 ÷ 16 = 105, remainder 11 = B
- 105 ÷ 16 = 6, remainder 9
- 6 ÷ 16 = 0, remainder 6
- Read the remainders from bottom to top.
- **69B**

</details>

**4.** Change decimal 1896 to hexadecimal.

<details><summary>Show the working</summary>

- 1896 ÷ 16 = 118, remainder 8
- 118 ÷ 16 = 7, remainder 6
- 7 ÷ 16 = 0, remainder 7
- Read the remainders from bottom to top.
- **768**

</details>

**5.** Change hexadecimal 69A to decimal.

<details><summary>Show the working</summary>

- 6 × 256 + 9 × 16 + 10 × 1
- 1536 + 144 + 10
- **1690**

</details>

**6.** Change hexadecimal A59 to decimal.

<details><summary>Show the working</summary>

- 10 × 256 + 5 × 16 + 9 × 1
- 2560 + 80 + 9
- **2649**

</details>

**7.** Change decimal 731 to hexadecimal.

<details><summary>Show the working</summary>

- 731 ÷ 16 = 45, remainder 11 = B
- 45 ÷ 16 = 2, remainder 13 = D
- 2 ÷ 16 = 0, remainder 2
- Read the remainders from bottom to top.
- **2DB**

</details>

**8.** Change hexadecimal 7BB to decimal.

<details><summary>Show the working</summary>

- 7 × 256 + 11 × 16 + 11 × 1
- 1792 + 176 + 11
- **1979**

</details>

**9.** Change decimal 1986 to hexadecimal.

<details><summary>Show the working</summary>

- 1986 ÷ 16 = 124, remainder 2
- 124 ÷ 16 = 7, remainder 12 = C
- 7 ÷ 16 = 0, remainder 7
- Read the remainders from bottom to top.
- **7C2**

</details>

**10.** Change hexadecimal 2F1 to decimal.

<details><summary>Show the working</summary>

- 2 × 256 + 15 × 16 + 1 × 1
- 512 + 240 + 1
- **753**

</details>

**11.** Change decimal 2859 to hexadecimal.

<details><summary>Show the working</summary>

- 2859 ÷ 16 = 178, remainder 11 = B
- 178 ÷ 16 = 11, remainder 2
- 11 ÷ 16 = 0, remainder 11 = B
- Read the remainders from bottom to top.
- **B2B**

</details>

**12.** Change hexadecimal 1A9 to decimal.

<details><summary>Show the working</summary>

- 1 × 256 + 10 × 16 + 9 × 1
- 256 + 160 + 9
- **425**

</details>

**13.** Change hexadecimal C7B to decimal.

<details><summary>Show the working</summary>

- 12 × 256 + 7 × 16 + 11 × 1
- 3072 + 112 + 11
- **3195**

</details>

**14.** Change decimal 31 to hexadecimal.

<details><summary>Show the working</summary>

- 31 ÷ 16 = 1, remainder 15 = F
- 1 ÷ 16 = 0, remainder 1
- Read the remainders from bottom to top.
- **1F**

</details>

**15.** Change decimal 1229 to hexadecimal.

<details><summary>Show the working</summary>

- 1229 ÷ 16 = 76, remainder 13 = D
- 76 ÷ 16 = 4, remainder 12 = C
- 4 ÷ 16 = 0, remainder 4
- Read the remainders from bottom to top.
- **4CD**

</details>

**16.** Change decimal 2812 to hexadecimal.

<details><summary>Show the working</summary>

- 2812 ÷ 16 = 175, remainder 12 = C
- 175 ÷ 16 = 10, remainder 15 = F
- 10 ÷ 16 = 0, remainder 10 = A
- Read the remainders from bottom to top.
- **AFC**

</details>

**17.** Change hexadecimal EC9 to decimal.

<details><summary>Show the working</summary>

- 14 × 256 + 12 × 16 + 9 × 1
- 3584 + 192 + 9
- **3785**

</details>

**18.** Change hexadecimal 9C0 to decimal.

<details><summary>Show the working</summary>

- 9 × 256 + 12 × 16 + 0 × 1
- 2304 + 192 + 0
- **2496**

</details>

**19.** Change decimal 2344 to hexadecimal.

<details><summary>Show the working</summary>

- 2344 ÷ 16 = 146, remainder 8
- 146 ÷ 16 = 9, remainder 2
- 9 ÷ 16 = 0, remainder 9
- Read the remainders from bottom to top.
- **928**

</details>

**20.** Change hexadecimal E28 to decimal.

<details><summary>Show the working</summary>

- 14 × 256 + 2 × 16 + 8 × 1
- 3584 + 32 + 8
- **3624**

</details>

### Binary to octal and back

One octal digit is 3 bits, worth 4, 2 and 1.

**1.** Change octal 2046 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 010 000 100 110
- **10000100110**
- The zeros at the front are left out.

</details>

**2.** Change octal 271 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 010 111 001
- **10111001**
- The zeros at the front are left out.

</details>

**3.** Change binary 111010000110 to octal.

<details><summary>Show the working</summary>

- Group in 3s from the right: 111 010 000 110
- **7206**

</details>

**4.** Change octal 6373 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 011 111 011
- **110011111011**

</details>

**5.** Change binary 11111001011 to octal.

<details><summary>Show the working</summary>

- Group in 3s from the right: 011 111 001 011
- **3713**

</details>

**6.** Change octal 4234 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 100 010 011 100
- **100010011100**

</details>

**7.** Change binary 110110100101 to octal.

<details><summary>Show the working</summary>

- Group in 3s from the right: 110 110 100 101
- **6645**

</details>

**8.** Change octal 6027 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 000 010 111
- **110000010111**

</details>

**9.** Change binary 11010000101 to octal.

<details><summary>Show the working</summary>

- Group in 3s from the right: 011 010 000 101
- **3205**

</details>

**10.** Change octal 6542 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 101 100 010
- **110101100010**

</details>

**11.** Change binary 101010011011 to octal.

<details><summary>Show the working</summary>

- Group in 3s from the right: 101 010 011 011
- **5233**

</details>

**12.** Change octal 1245 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 001 010 100 101
- **1010100101**
- The zeros at the front are left out.

</details>

**13.** Change binary 1010001011 to octal.

<details><summary>Show the working</summary>

- Group in 3s from the right: 001 010 001 011
- **1213**

</details>

**14.** Change octal 1463 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 001 100 110 011
- **1100110011**
- The zeros at the front are left out.

</details>

**15.** Change octal 7652 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 111 110 101 010
- **111110101010**

</details>

**16.** Change octal 6105 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 001 000 101
- **110001000101**

</details>

**17.** Change binary 101111101001 to octal.

<details><summary>Show the working</summary>

- Group in 3s from the right: 101 111 101 001
- **5751**

</details>

**18.** Change octal 174 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 001 111 100
- **1111100**
- The zeros at the front are left out.

</details>

**19.** Change octal 6114 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 001 001 100
- **110001001100**

</details>

**20.** Change octal 3374 to binary.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 011 011 111 100
- **11011111100**
- The zeros at the front are left out.

</details>

### Binary to hexadecimal and back

One hexadecimal digit is 4 bits, worth 8, 4, 2 and 1.

**1.** Change hexadecimal 18E to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0001 1000 1110
- **110001110**
- The zeros at the front are left out.

</details>

**2.** Change binary 111001101000 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 1110 0110 1000
- **E68**

</details>

**3.** Change hexadecimal 1A6 to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0001 1010 0110
- **110100110**
- The zeros at the front are left out.

</details>

**4.** Change binary 110101110 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 0001 1010 1110
- **1AE**

</details>

**5.** Change hexadecimal 67E to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0110 0111 1110
- **11001111110**
- The zeros at the front are left out.

</details>

**6.** Change hexadecimal 7F to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0111 1111
- **1111111**
- The zeros at the front are left out.

</details>

**7.** Change hexadecimal AD7 to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1010 1101 0111
- **101011010111**

</details>

**8.** Change hexadecimal 19B to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0001 1001 1011
- **110011011**
- The zeros at the front are left out.

</details>

**9.** Change hexadecimal 305 to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0011 0000 0101
- **1100000101**
- The zeros at the front are left out.

</details>

**10.** Change hexadecimal C27 to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1100 0010 0111
- **110000100111**

</details>

**11.** Change binary 1100110100 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 0011 0011 0100
- **334**

</details>

**12.** Change hexadecimal 840 to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1000 0100 0000
- **100001000000**

</details>

**13.** Change binary 10011111101 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 0100 1111 1101
- **4FD**

</details>

**14.** Change hexadecimal 46D to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0100 0110 1101
- **10001101101**
- The zeros at the front are left out.

</details>

**15.** Change binary 10010010111 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 0100 1001 0111
- **497**

</details>

**16.** Change hexadecimal D37 to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1101 0011 0111
- **110100110111**

</details>

**17.** Change binary 100110011100 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 1001 1001 1100
- **99C**

</details>

**18.** Change binary 11111110 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 1111 1110
- **FE**

</details>

**19.** Change hexadecimal 6F5 to binary.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0110 1111 0101
- **11011110101**
- The zeros at the front are left out.

</details>

**20.** Change binary 110001011001 to hexadecimal.

<details><summary>Show the working</summary>

- Group in 4s from the right: 1100 0101 1001
- **C59**

</details>

### Octal to hexadecimal and back

Go through binary. Do not go through decimal.

**1.** Change octal 362 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 011 110 010
- Group again in 4s from the right: 1111 0010
- **F2**

</details>

**2.** Change hexadecimal FBA to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1111 1011 1010
- Group again in 3s from the right: 111 110 111 010
- **7672**

</details>

**3.** Change octal 6622 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 110 010 010
- Group again in 4s from the right: 1101 1001 0010
- **D92**

</details>

**4.** Change octal 6663 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 110 110 011
- Group again in 4s from the right: 1101 1011 0011
- **DB3**

</details>

**5.** Change hexadecimal B0C to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1011 0000 1100
- Group again in 3s from the right: 101 100 001 100
- **5414**

</details>

**6.** Change hexadecimal F84 to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1111 1000 0100
- Group again in 3s from the right: 111 110 000 100
- **7604**

</details>

**7.** Change octal 1747 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 001 111 100 111
- Group again in 4s from the right: 0011 1110 0111
- **3E7**

</details>

**8.** Change hexadecimal 86C to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1000 0110 1100
- Group again in 3s from the right: 100 001 101 100
- **4154**

</details>

**9.** Change octal 6420 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 110 100 010 000
- Group again in 4s from the right: 1101 0001 0000
- **D10**

</details>

**10.** Change hexadecimal 69A to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0110 1001 1010
- Group again in 3s from the right: 011 010 011 010
- **3232**

</details>

**11.** Change hexadecimal 8F3 to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1000 1111 0011
- Group again in 3s from the right: 100 011 110 011
- **4363**

</details>

**12.** Change hexadecimal 4DF to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0100 1101 1111
- Group again in 3s from the right: 010 011 011 111
- **2337**

</details>

**13.** Change hexadecimal 2D9 to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0010 1101 1001
- Group again in 3s from the right: 001 011 011 001
- **1331**

</details>

**14.** Change hexadecimal CC6 to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1100 1100 0110
- Group again in 3s from the right: 110 011 000 110
- **6306**

</details>

**15.** Change octal 3150 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 011 001 101 000
- Group again in 4s from the right: 0110 0110 1000
- **668**

</details>

**16.** Change hexadecimal 8FB to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1000 1111 1011
- Group again in 3s from the right: 100 011 111 011
- **4373**

</details>

**17.** Change octal 455 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 100 101 101
- Group again in 4s from the right: 0001 0010 1101
- **12D**

</details>

**18.** Change octal 3223 to hexadecimal.

<details><summary>Show the working</summary>

- Write 3 bits for each digit: 011 010 010 011
- Group again in 4s from the right: 0110 1001 0011
- **693**

</details>

**19.** Change hexadecimal BB0 to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 1011 1011 0000
- Group again in 3s from the right: 101 110 110 000
- **5660**

</details>

**20.** Change hexadecimal 470 to octal.

<details><summary>Show the working</summary>

- Write 4 bits for each digit: 0100 0111 0000
- Group again in 3s from the right: 010 001 110 000
- **2160**

</details>

### Octal and hexadecimal numbers with a point

Start at the point and move away from it on both sides.

**1.** Change hexadecimal 1A.D4 to decimal.

<details><summary>Show the working</summary>

- Before the point: 26
- After the point: 13/16 + 4/256 = 0.828125
- **26.828125**

</details>

**2.** Change octal 6.04 to decimal.

<details><summary>Show the working</summary>

- Before the point: 6
- After the point: 0/8 + 4/64 = 0.0625
- **6.0625**

</details>

**3.** Change hexadecimal 8.28 to decimal.

<details><summary>Show the working</summary>

- Before the point: 8
- After the point: 2/16 + 8/256 = 0.15625
- **8.15625**

</details>

**4.** Change octal 5.65 to decimal.

<details><summary>Show the working</summary>

- Before the point: 5
- After the point: 6/8 + 5/64 = 0.828125
- **5.828125**

</details>

**5.** Change binary 11.0111 to octal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 011 = 3
- After the point, group from the left and add zeros at the end: 011 100 = 34
- **3.34**

</details>

**6.** Change binary 1010.01111 to octal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 001 010 = 12
- After the point, group from the left and add zeros at the end: 011 110 = 36
- **12.36**

</details>

**7.** Change hexadecimal 9.EC to decimal.

<details><summary>Show the working</summary>

- Before the point: 9
- After the point: 14/16 + 12/256 = 0.921875
- **9.921875**

</details>

**8.** Change hexadecimal 22.74 to decimal.

<details><summary>Show the working</summary>

- Before the point: 34
- After the point: 7/16 + 4/256 = 0.453125
- **34.453125**

</details>

**9.** Change binary 11010.001 to hexadecimal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 0001 1010 = 1A
- After the point, group from the left and add zeros at the end: 0010 = 2
- **1A.2**

</details>

**10.** Change binary 10001.001101 to hexadecimal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 0001 0001 = 11
- After the point, group from the left and add zeros at the end: 0011 0100 = 34
- **11.34**

</details>

**11.** Change binary 100111.1101 to octal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 100 111 = 47
- After the point, group from the left and add zeros at the end: 110 100 = 64
- **47.64**

</details>

**12.** Change binary 100110.011011 to octal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 100 110 = 46
- After the point, group from the left: 011 011 = 33
- **46.33**

</details>

**13.** Change binary 100110.0011 to octal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 100 110 = 46
- After the point, group from the left and add zeros at the end: 001 100 = 14
- **46.14**

</details>

**14.** Change octal 22.17 to decimal.

<details><summary>Show the working</summary>

- Before the point: 18
- After the point: 1/8 + 7/64 = 0.234375
- **18.234375**

</details>

**15.** Change binary 100111.011011 to hexadecimal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 0010 0111 = 27
- After the point, group from the left and add zeros at the end: 0110 1100 = 6C
- **27.6C**

</details>

**16.** Change binary 100110.0001 to hexadecimal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 0010 0110 = 26
- After the point, group from the left: 0001 = 1
- **26.1**

</details>

**17.** Change binary 1000.101 to octal.

<details><summary>Show the working</summary>

- Before the point, group from the right: 001 000 = 10
- After the point, group from the left: 101 = 5
- **10.5**

</details>

**18.** Change octal 35.42 to decimal.

<details><summary>Show the working</summary>

- Before the point: 29
- After the point: 4/8 + 2/64 = 0.53125
- **29.53125**

</details>

**19.** Change hexadecimal 15.6 to decimal.

<details><summary>Show the working</summary>

- Before the point: 21
- After the point: 6/16 = 0.375
- **21.375**

</details>

**20.** Change octal 14.06 to decimal.

<details><summary>Show the working</summary>

- Before the point: 12
- After the point: 0/8 + 6/64 = 0.09375
- **12.09375**

</details>

### Adding and subtracting in octal and hexadecimal

Carry when you reach the base. A borrow brings 8 in octal and 16 in hexadecimal.

**1.** Add 706 and 701 in octal.

<details><summary>Show the working</summary>

- 6 + 1 = 7: write 7
- 0 + 0 = 0: write 0
- 7 + 7 = 14: write 6, carry 1
- Write the last carry in front.
- **1607**
- Check in decimal: 454 + 449 = 903

</details>

**2.** Take 19E from 2A7 in hexadecimal.

<details><summary>Show the working</summary>

- 7 is smaller than 14, so borrow 16: 7 + 16 − 14 = 9
- 10 − 1 − 9 = 0
- 2 − 1 = 1
- **109**
- Check in decimal: 679 − 414 = 265

</details>

**3.** Take 70 from 1B1 in hexadecimal.

<details><summary>Show the working</summary>

- 1 − 0 = 1
- 11 − 7 = 4
- 1 − 0 = 1
- **141**
- Check in decimal: 433 − 112 = 321

</details>

**4.** Take 627 from 760 in octal.

<details><summary>Show the working</summary>

- 0 is smaller than 7, so borrow 8: 0 + 8 − 7 = 1
- 6 − 1 − 2 = 3
- 7 − 6 = 1
- **131**
- Check in decimal: 496 − 407 = 89

</details>

**5.** Add 411 and 214 in octal.

<details><summary>Show the working</summary>

- 1 + 4 = 5: write 5
- 1 + 1 = 2: write 2
- 4 + 2 = 6: write 6
- **625**
- Check in decimal: 265 + 140 = 405

</details>

**6.** Add 65 and FC in hexadecimal.

<details><summary>Show the working</summary>

- 5 + 12 = 17: write 1, carry 1
- 6 + 15 + 1 = 22: write 6, carry 1
- Write the last carry in front.
- **161**
- Check in decimal: 101 + 252 = 353

</details>

**7.** Take 147 from 244 in octal.

<details><summary>Show the working</summary>

- 4 is smaller than 7, so borrow 8: 4 + 8 − 7 = 5
- 4 − 1 is smaller than 4, so borrow 8: 4 − 1 + 8 − 4 = 7
- 2 − 1 − 1 = 0
- **75**
- Check in decimal: 164 − 103 = 61

</details>

**8.** Take 512 from 602 in octal.

<details><summary>Show the working</summary>

- 2 − 2 = 0
- 0 is smaller than 1, so borrow 8: 0 + 8 − 1 = 7
- 6 − 1 − 5 = 0
- **70**
- Check in decimal: 386 − 330 = 56

</details>

**9.** Add E6 and 218 in hexadecimal.

<details><summary>Show the working</summary>

- 6 + 8 = 14: write E
- 14 + 1 = 15: write F
- 0 + 2 = 2: write 2
- **2FE**
- Check in decimal: 230 + 536 = 766

</details>

**10.** Take 77 from CA in hexadecimal.

<details><summary>Show the working</summary>

- 10 − 7 = 3
- 12 − 7 = 5
- **53**
- Check in decimal: 202 − 119 = 83

</details>

**11.** Add 646 and 552 in octal.

<details><summary>Show the working</summary>

- 6 + 2 = 8: write 0, carry 1
- 4 + 5 + 1 = 10: write 2, carry 1
- 6 + 5 + 1 = 12: write 4, carry 1
- Write the last carry in front.
- **1420**
- Check in decimal: 422 + 362 = 784

</details>

**12.** Take 514 from 670 in octal.

<details><summary>Show the working</summary>

- 0 is smaller than 4, so borrow 8: 0 + 8 − 4 = 4
- 7 − 1 − 1 = 5
- 6 − 5 = 1
- **154**
- Check in decimal: 440 − 332 = 108

</details>

**13.** Add 47 and 39 in hexadecimal.

<details><summary>Show the working</summary>

- 7 + 9 = 16: write 0, carry 1
- 4 + 3 + 1 = 8: write 8
- **80**
- Check in decimal: 71 + 57 = 128

</details>

**14.** Take 1B4 from 247 in hexadecimal.

<details><summary>Show the working</summary>

- 7 − 4 = 3
- 4 is smaller than 11, so borrow 16: 4 + 16 − 11 = 9
- 2 − 1 − 1 = 0
- **93**
- Check in decimal: 583 − 436 = 147

</details>

**15.** Take C8 from 11A in hexadecimal.

<details><summary>Show the working</summary>

- 10 − 8 = 2
- 1 is smaller than 12, so borrow 16: 1 + 16 − 12 = 5
- 1 − 1 − 0 = 0
- **52**
- Check in decimal: 282 − 200 = 82

</details>

**16.** Take AC from 191 in hexadecimal.

<details><summary>Show the working</summary>

- 1 is smaller than 12, so borrow 16: 1 + 16 − 12 = 5
- 9 − 1 is smaller than 10, so borrow 16: 9 − 1 + 16 − 10 = 14, write E
- 1 − 1 − 0 = 0
- **E5**
- Check in decimal: 401 − 172 = 229

</details>

**17.** Add 511 and 760 in octal.

<details><summary>Show the working</summary>

- 1 + 0 = 1: write 1
- 1 + 6 = 7: write 7
- 5 + 7 = 12: write 4, carry 1
- Write the last carry in front.
- **1471**
- Check in decimal: 329 + 496 = 825

</details>

**18.** Add 737 and 411 in octal.

<details><summary>Show the working</summary>

- 7 + 1 = 8: write 0, carry 1
- 3 + 1 + 1 = 5: write 5
- 7 + 4 = 11: write 3, carry 1
- Write the last carry in front.
- **1350**
- Check in decimal: 479 + 265 = 744

</details>

**19.** Add 3D2 and 81 in hexadecimal.

<details><summary>Show the working</summary>

- 2 + 1 = 3: write 3
- 13 + 8 = 21: write 5, carry 1
- 3 + 0 + 1 = 4: write 4
- **453**
- Check in decimal: 978 + 129 = 1107

</details>

**20.** Add 655 and 644 in octal.

<details><summary>Show the working</summary>

- 5 + 4 = 9: write 1, carry 1
- 5 + 4 + 1 = 10: write 2, carry 1
- 6 + 6 + 1 = 13: write 5, carry 1
- Write the last carry in front.
- **1521**
- Check in decimal: 429 + 420 = 849

</details>

### Choosing the right option quickly

Find the last digit first. It is the remainder, and it removes most options.

**1.** Which is decimal 1385 in hexadecimal: 56D, 562, 509 or 569?

<details><summary>Show the working</summary>

- Last digit: 1385 ÷ 16 = 86, remainder 9
- Only 509 and 569 end in 9.
- Next digit: 86 ÷ 16 = 5, remainder 6
- **569**

</details>

**2.** Which is decimal 2487 in octal: 4666, 4637, 4663 or 4667?

<details><summary>Show the working</summary>

- Last digit: 2487 ÷ 8 = 310, remainder 7
- Only 4637 and 4667 end in 7.
- Next digit: 310 ÷ 8 = 38, remainder 6
- **4667**

</details>

**3.** Which is decimal 3172 in hexadecimal: C67, C63, C64 or C04?

<details><summary>Show the working</summary>

- Last digit: 3172 ÷ 16 = 198, remainder 4
- Only C64 and C04 end in 4.
- Next digit: 198 ÷ 16 = 12, remainder 6
- **C64**

</details>

**4.** Which is decimal 513 in octal: 1001, 1011, 1005 or 1002?

<details><summary>Show the working</summary>

- Last digit: 513 ÷ 8 = 64, remainder 1
- Only 1001 and 1011 end in 1.
- Next digit: 64 ÷ 8 = 8, remainder 0
- **1001**

</details>

**5.** Which is decimal 3890 in hexadecimal: F02, F39, F3A or F32?

<details><summary>Show the working</summary>

- Last digit: 3890 ÷ 16 = 243, remainder 2
- Only F02 and F32 end in 2.
- Next digit: 243 ÷ 16 = 15, remainder 3
- **F32**

</details>

**6.** Which is decimal 3167 in hexadecimal: C5E, C1F, C51 or C5F?

<details><summary>Show the working</summary>

- Last digit: 3167 ÷ 16 = 197, remainder 15 = F
- Only C1F and C5F end in F.
- Next digit: 197 ÷ 16 = 12, remainder 5
- **C5F**

</details>

**7.** Which is decimal 1422 in hexadecimal: 58C, 580, 58E or 51E?

<details><summary>Show the working</summary>

- Last digit: 1422 ÷ 16 = 88, remainder 14 = E
- Only 58E and 51E end in E.
- Next digit: 88 ÷ 16 = 5, remainder 8
- **58E**

</details>

**8.** Which is decimal 2573 in octal: 5010, 5015, 5025 or 5013?

<details><summary>Show the working</summary>

- Last digit: 2573 ÷ 8 = 321, remainder 5
- Only 5015 and 5025 end in 5.
- Next digit: 321 ÷ 8 = 40, remainder 1
- **5015**

</details>

**9.** Which is decimal 566 in hexadecimal: 233, 238, 236 or 226?

<details><summary>Show the working</summary>

- Last digit: 566 ÷ 16 = 35, remainder 6
- Only 236 and 226 end in 6.
- Next digit: 35 ÷ 16 = 2, remainder 3
- **236**

</details>

**10.** Which is decimal 3676 in octal: 7164, 7135, 7134 or 7136?

<details><summary>Show the working</summary>

- Last digit: 3676 ÷ 8 = 459, remainder 4
- Only 7164 and 7134 end in 4.
- Next digit: 459 ÷ 8 = 57, remainder 3
- **7134**

</details>

**11.** Which is decimal 3611 in hexadecimal: E3B, E1B, E19 or E1D?

<details><summary>Show the working</summary>

- Last digit: 3611 ÷ 16 = 225, remainder 11 = B
- Only E3B and E1B end in B.
- Next digit: 225 ÷ 16 = 14, remainder 1
- **E1B**

</details>

**12.** Which is decimal 3480 in hexadecimal: D58, D9A, D98 or D93?

<details><summary>Show the working</summary>

- Last digit: 3480 ÷ 16 = 217, remainder 8
- Only D58 and D98 end in 8.
- Next digit: 217 ÷ 16 = 13, remainder 9
- **D98**

</details>

**13.** Which is decimal 966 in hexadecimal: 3C6, 3C0, 3C9 or 3F6?

<details><summary>Show the working</summary>

- Last digit: 966 ÷ 16 = 60, remainder 6
- Only 3C6 and 3F6 end in 6.
- Next digit: 60 ÷ 16 = 3, remainder 12 = C
- **3C6**

</details>

**14.** Which is decimal 412 in octal: 633, 654, 634 or 632?

<details><summary>Show the working</summary>

- Last digit: 412 ÷ 8 = 51, remainder 4
- Only 654 and 634 end in 4.
- Next digit: 51 ÷ 8 = 6, remainder 3
- **634**

</details>

**15.** Which is decimal 2985 in hexadecimal: BA6, BAB, BA9 or B79?

<details><summary>Show the working</summary>

- Last digit: 2985 ÷ 16 = 186, remainder 9
- Only BA9 and B79 end in 9.
- Next digit: 186 ÷ 16 = 11, remainder 10 = A
- **BA9**

</details>

**16.** Which is decimal 1140 in octal: 2164, 2162, 2163 or 2124?

<details><summary>Show the working</summary>

- Last digit: 1140 ÷ 8 = 142, remainder 4
- Only 2164 and 2124 end in 4.
- Next digit: 142 ÷ 8 = 17, remainder 6
- **2164**

</details>

**17.** Which is decimal 376 in octal: 570, 575, 560 or 572?

<details><summary>Show the working</summary>

- Last digit: 376 ÷ 8 = 47, remainder 0
- Only 570 and 560 end in 0.
- Next digit: 47 ÷ 8 = 5, remainder 7
- **570**

</details>

**18.** Which is decimal 1508 in octal: 2744, 2704, 2743 or 2747?

<details><summary>Show the working</summary>

- Last digit: 1508 ÷ 8 = 188, remainder 4
- Only 2744 and 2704 end in 4.
- Next digit: 188 ÷ 8 = 23, remainder 4
- **2744**

</details>

**19.** Which is decimal 1459 in hexadecimal: 5BB, 5A3, 5B5 or 5B3?

<details><summary>Show the working</summary>

- Last digit: 1459 ÷ 16 = 91, remainder 3
- Only 5A3 and 5B3 end in 3.
- Next digit: 91 ÷ 16 = 5, remainder 11 = B
- **5B3**

</details>

**20.** Which is decimal 3175 in octal: 6157, 6144, 6142 or 6147?

<details><summary>Show the working</summary>

- Last digit: 3175 ÷ 8 = 396, remainder 7
- Only 6157 and 6147 end in 7.
- Next digit: 396 ÷ 8 = 49, remainder 4
- **6147**

</details>

## Recall

**Write 1101110₂ in octal and in hexadecimal.**

**156₈ and 6E₁₆**. 001 101 110, and 0110 1110.

---

**Write 300₁₀ in hexadecimal.**

**12C₁₆**. 300 ÷ 16 = 18, remainder 12 = C. 18 ÷ 16 = 1, remainder 2.

---

**Write 1010.01₂ in decimal.**

**10.25**. 8 + 2 = 10, and 1/4.

---

**Which is larger, 77₈ or 3E₁₆?**

**77₈**. It is 63, and 3E₁₆ is 62.

---

**How many bits are needed to number 500 students?**

**9**. 2⁸ = 256 is too small, and 2⁹ = 512 is enough.
