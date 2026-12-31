# Advanced algorithms

Number theory, polynomials and FFT, string matching, parallel, approximation and randomized methods

## Start

### The idea in one minute

To count a stadium you can count one block and multiply (approximation), ask random seats (randomised), or let ten people count at once (parallel).

### Words you need first

| Word | Meaning |
|---|---|
| **gcd** | greatest common divisor |
| **mod** | remainder |
| **Prime** | divisible only by 1 and itself |
| **Pattern** | the text you search for |
| **Ratio** | how far from the best an answer may be |

### The whole picture

```mermaid
flowchart TD
R["Advanced algorithms"]
R --> A0["Numbers"]
R --> A1["Polynomials and FFT"]
R --> A2["String matching"]
R --> A3["Parallel"]
R --> A4["Approximation"]
R --> A5["Randomised"]
```

### Number theoretic algorithms: the basics

Working with whole numbers: gcd by Euclid, remainders, primes, inverses.

**Example:** gcd(48, 18): 48 mod 18 = 12, 18 mod 12 = 6, 12 mod 6 = 0, so 6.

**Where it is used**

- Encryption, checksums

### Polynomial arithmetic: the basics

Adding, multiplying and evaluating expressions such as 3x² + 2x + 1. Horner: ((3)x + 2)x + 1.

**Advantages**

- **Horner:** n multiplications and n additions

**Where it is used**

- Curves, codes, hashing of strings

### Fast Fourier transform: the basics

Changes a signal into its frequencies, and helps to multiply polynomials in O(n log n) and not n².

**Picture it:** Hearing a chord and naming the notes in it.

**Where it is used**

- Music, pictures, mobile phones

### String matching algorithms

Find a word in a text.

**Main points**

- **Naive:** try every place
- **Rabin-Karp:** compare hash numbers first
- **KMP:** never go back in the text
- **Boyer-Moore:** start from the end of the word and jump

**Where it is used**

- Search box, DNA, copying checks

### Parallel algorithms: the basics

Many processors sort, search and merge together. Cost = processors × time.

**Advantages**

- Shorter time

**Disadvantages and limits**

- Communication and waiting
- Some parts stay serial

### Approximation algorithms: the basics

Quick answers with a promise about their quality.

**Example:** Vertex cover: never more than twice the best.

**Disadvantages and limits**

- Not exact

### Randomised algorithms: the basics

Use random choices.

**Main points**

- **Las Vegas:** always right, time varies (random quick sort)
- **Monte Carlo:** time fixed, small chance of error (prime test)

**Advantages**

- Simple, no bad input can be prepared

**Disadvantages and limits**

- Result or time is not certain

## Lesson

### First walk-through

**Number theory.** **Euclid's algorithm** finds the greatest common divisor (GCD) by repeated remainders.

**Worked example.** GCD(48, 18): 48 mod 18 = 12, 18 mod 12 = 6, 12 mod 6 = 0. Answer 6.

**Modular power:** to find 3⁵ mod 7, square step by step: 3² = 2, 3⁴ = 4, so 3⁵ = 4 × 3 = 12 = 5 (mod 7).

**Polynomials and FFT:** multiplying two polynomials directly takes O(n²). The **fast Fourier transform** does it in O(n log n).

**String matching:** find a word inside a text of length n; the word has length m.

- **Naive:** try every place. O(nm).
- **Rabin-Karp:** compare hash values first. Average O(n + m).
- **KMP:** when a mismatch happens, use what is already known, and never go back in the text. O(n + m).
- **Boyer-Moore:** compares from the right end and can skip far.

**Worked example.** KMP prefix table for ABAB: 0, 0, 1, 2. After matching ABAB, the last AB is also the beginning AB.

**Parallel algorithms:** many processors together. **PRAM** is the model: EREW (one reader, one writer), CREW, CRCW. **Speed-up** = time alone ÷ time together. **Efficiency** = speed-up ÷ processors.

**Approximation:** for hard problems, accept a nearly best answer with a promise. Vertex cover has a method at most 2 times the best.

**Randomized:** uses chance. **Las Vegas** is always right, but its time varies (random quick sort). **Monte Carlo** has a fixed time, but may be wrong rarely (primality test).

**Exam tip.** Sorting networks compare fixed pairs. **0–1 principle:** if a network sorts every list of 0s and 1s, it sorts everything.

**Quick check.** 4 processors give a speed-up of 3. Efficiency?

<details>
<summary>Show the answer</summary>

75%.

</details>

### Number theoretic algorithms

**Extended Euclid** also finds x and y with ax + by = GCD(a, b). It gives modular inverses.

**Worked example.** Inverse of 7 mod 26: 7 × 15 = 105 = 4 × 26 + 1. So it is 15.

**Euler's φ(n)** counts numbers up to n with no common factor with n. φ(p) = p − 1 for a prime. φ(pq) = (p − 1)(q − 1). φ(12) = 4: 1, 5, 7, 11.

**Fermat's little theorem:** a^(p−1) = 1 (mod p), if p is prime and does not divide a. Example: 2¹⁰ mod 11 = 1.

**Chinese remainder theorem:** x = 2 (mod 3) and x = 3 (mod 5) gives x = 8 (mod 15).

### Modular powers, worked; parallel transpose

**Worked example.** 5¹³ mod 23. 13 = 8 + 4 + 1. 5² = 25 → 2. 5⁴ → 4. 5⁸ → 16. 5¹³ → 16 × 4 × 5 = 320 → 320 − 299 = **21**.

**Work** = all steps together. **Span** = steps on the longest chain. **Parallelism** = work ÷ span.

**Worked example.** Transpose an n × n matrix by splitting into 4 quarters at the same time: work Θ(n²), span Θ(log n), parallelism **Θ(n²/log n)**.

**Vertex cover** has an easy method that gives at most twice the best size.

**Rabin-Karp** compares hash values first: worst case Θ((n − m + 1)m).

### Polynomials and the FFT

A polynomial can be stored by its **coefficients** or by its **values** at enough points. Multiplying values is easy: point by point.

```mermaid
flowchart LR
  A[Coefficients] -->|FFT, n log n| B[Values] -->|multiply, n| C[Values of the product] -->|inverse FFT, n log n| D[Coefficients]
```

The FFT chooses special points, the **complex roots of unity**, so that halves can be shared: T(n) = 2T(n/2) + n.

**Horner's rule** finds a value with n multiplications: 2x³ + 3x + 1 = ((2x + 0)x + 3)x + 1. At x = 2: 23.

### String matching, worked

**KMP prefix table** says: when a mismatch comes, how much of the word still matches?

```mermaid
flowchart LR
  R["String matching"] --> N0["Naive: try every place"]
  R --> N1["KMP: never go back in the text"]
  R --> N2["Rabin-Karp: compare hash values"]
  R --> N3["Boyer-Moore: compare from the right"]
```

| Word | A | B | A | B | C |
|---|---|---|---|---|---|
| Table | 0 | 0 | 1 | 2 | 0 |

**Rabin-Karp:** compare numbers. Example: Find 31 in 2359023141526731 using mod 11: 31 mod 11 = 9. Check only the places with remainder 9. A match of remainders with different digits is a **spurious hit**.

**Finite automaton matcher:** builds a DFA first, then reads the text once: O(n).

| Method | Preparation | Matching (worst) |
|---|---|---|
| Naive | 0 | nm |
| Rabin-Karp | m | nm (average n + m) |
| KMP | m | n |
| Automaton | m × letters | n |

### Parallel sorting, searching and merging

- **Odd-even transposition sort:** neighbours compare in pairs, by turns. n steps with n processors.
- **Bitonic sort:** O(log² n) steps with a sorting network.
- **Parallel search** with p processors: about log n / log(p + 1) steps on a CREW machine.
- **Parallel merge:** each item finds its place in the other list by binary search: O(log n) steps.

**Cost** = time × processors. It is **cost-optimal** if this equals the best single-processor time.

**Brent's idea:** W total work and depth D take at most W/p + D steps on p processors.

### Approximation algorithms

An answer within a known factor of the best.

| Problem | Method | Within |
|---|---|---|
| Vertex cover | Take both ends of any uncovered edge | 2 × best |
| TSP with triangle inequality | Walk round the MST | 2 × best |
| TSP with triangle inequality | Christofides | 1.5 × best |
| Set cover | Greedy | about ln n × best |
| Bin packing | First fit decreasing | about 11/9 × best |

Without the triangle inequality, no constant factor is possible for TSP unless P = NP.

### Randomised algorithms

- **Las Vegas:** always right, time varies. Random quick sort: expected O(n log n) for **every** input.
- **Monte Carlo:** time fixed, small chance of error. Repeat it to make the error tiny.

**Worked example.** A **Miller-Rabin** prime test is wrong with chance at most 1/4 in one round. After 10 rounds: at most (1/4)¹⁰, about one in a million.

**Skip lists**, **random hashing** and **Karger's minimum cut** also use chance.

### LZW and other compression, worked

**LZW** builds a dictionary while reading. Send ababab. Start: a = 1, b = 2.

| Read | Send | Add |
|---|---|---|
| a, next b | 1 | ab = 3 |
| b, next a | 2 | ba = 4 |
| ab, next a | 3 | aba = 5 |
| ab, end | 3 | |

Output 1, 2, 3, 3: four codes in place of six letters. The receiver rebuilds the same dictionary, so it need not be sent.

**Run-length coding:** aaaabb → 4a2b. **Huffman:** short codes for common letters. These are **lossless**. JPEG and MP3 are **lossy**.

## Examples

### Euclid’s algorithm

Divide, then divide the old divisor by the remainder. The last remainder that is not zero is the gcd.

**1.** Find gcd(249, 255) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 249 = 0 × 255 + 249
- 255 = 1 × 249 + 6
- 249 = 41 × 6 + 3
- 6 = 2 × 3 + 0
- **gcd = 3**
- LCM = 249 × 255 ÷ 3 = 21,165

</details>

**2.** Find gcd(565, 109) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 565 = 5 × 109 + 20
- 109 = 5 × 20 + 9
- 20 = 2 × 9 + 2
- 9 = 4 × 2 + 1
- 2 = 2 × 1 + 0
- **gcd = 1**
- LCM = 565 × 109 ÷ 1 = 61,585

</details>

**3.** Find gcd(822, 221) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 822 = 3 × 221 + 159
- 221 = 1 × 159 + 62
- 159 = 2 × 62 + 35
- 62 = 1 × 35 + 27
- 35 = 1 × 27 + 8
- 27 = 3 × 8 + 3
- 8 = 2 × 3 + 2
- 3 = 1 × 2 + 1
- 2 = 2 × 1 + 0
- **gcd = 1**
- LCM = 822 × 221 ÷ 1 = 181,662

</details>

**4.** Find gcd(849, 199) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 849 = 4 × 199 + 53
- 199 = 3 × 53 + 40
- 53 = 1 × 40 + 13
- 40 = 3 × 13 + 1
- 13 = 13 × 1 + 0
- **gcd = 1**
- LCM = 849 × 199 ÷ 1 = 168,951

</details>

**5.** Find gcd(543, 279) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 543 = 1 × 279 + 264
- 279 = 1 × 264 + 15
- 264 = 17 × 15 + 9
- 15 = 1 × 9 + 6
- 9 = 1 × 6 + 3
- 6 = 2 × 3 + 0
- **gcd = 3**
- LCM = 543 × 279 ÷ 3 = 50,499

</details>

**6.** Find gcd(919, 76) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 919 = 12 × 76 + 7
- 76 = 10 × 7 + 6
- 7 = 1 × 6 + 1
- 6 = 6 × 1 + 0
- **gcd = 1**
- LCM = 919 × 76 ÷ 1 = 69,844

</details>

**7.** Find gcd(645, 82) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 645 = 7 × 82 + 71
- 82 = 1 × 71 + 11
- 71 = 6 × 11 + 5
- 11 = 2 × 5 + 1
- 5 = 5 × 1 + 0
- **gcd = 1**
- LCM = 645 × 82 ÷ 1 = 52,890

</details>

**8.** Find gcd(182, 397) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 182 = 0 × 397 + 182
- 397 = 2 × 182 + 33
- 182 = 5 × 33 + 17
- 33 = 1 × 17 + 16
- 17 = 1 × 16 + 1
- 16 = 16 × 1 + 0
- **gcd = 1**
- LCM = 182 × 397 ÷ 1 = 72,254

</details>

**9.** Find gcd(566, 154) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 566 = 3 × 154 + 104
- 154 = 1 × 104 + 50
- 104 = 2 × 50 + 4
- 50 = 12 × 4 + 2
- 4 = 2 × 2 + 0
- **gcd = 2**
- LCM = 566 × 154 ÷ 2 = 43,582

</details>

**10.** Find gcd(149, 357) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 149 = 0 × 357 + 149
- 357 = 2 × 149 + 59
- 149 = 2 × 59 + 31
- 59 = 1 × 31 + 28
- 31 = 1 × 28 + 3
- 28 = 9 × 3 + 1
- 3 = 3 × 1 + 0
- **gcd = 1**
- LCM = 149 × 357 ÷ 1 = 53,193

</details>

**11.** Find gcd(763, 124) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 763 = 6 × 124 + 19
- 124 = 6 × 19 + 10
- 19 = 1 × 10 + 9
- 10 = 1 × 9 + 1
- 9 = 9 × 1 + 0
- **gcd = 1**
- LCM = 763 × 124 ÷ 1 = 94,612

</details>

**12.** Find gcd(443, 137) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 443 = 3 × 137 + 32
- 137 = 4 × 32 + 9
- 32 = 3 × 9 + 5
- 9 = 1 × 5 + 4
- 5 = 1 × 4 + 1
- 4 = 4 × 1 + 0
- **gcd = 1**
- LCM = 443 × 137 ÷ 1 = 60,691

</details>

**13.** Find gcd(416, 124) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 416 = 3 × 124 + 44
- 124 = 2 × 44 + 36
- 44 = 1 × 36 + 8
- 36 = 4 × 8 + 4
- 8 = 2 × 4 + 0
- **gcd = 4**
- LCM = 416 × 124 ÷ 4 = 12,896

</details>

**14.** Find gcd(282, 92) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 282 = 3 × 92 + 6
- 92 = 15 × 6 + 2
- 6 = 3 × 2 + 0
- **gcd = 2**
- LCM = 282 × 92 ÷ 2 = 12,972

</details>

**15.** Find gcd(293, 197) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 293 = 1 × 197 + 96
- 197 = 2 × 96 + 5
- 96 = 19 × 5 + 1
- 5 = 5 × 1 + 0
- **gcd = 1**
- LCM = 293 × 197 ÷ 1 = 57,721

</details>

**16.** Find gcd(478, 340) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 478 = 1 × 340 + 138
- 340 = 2 × 138 + 64
- 138 = 2 × 64 + 10
- 64 = 6 × 10 + 4
- 10 = 2 × 4 + 2
- 4 = 2 × 2 + 0
- **gcd = 2**
- LCM = 478 × 340 ÷ 2 = 81,260

</details>

**17.** Find gcd(519, 127) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 519 = 4 × 127 + 11
- 127 = 11 × 11 + 6
- 11 = 1 × 6 + 5
- 6 = 1 × 5 + 1
- 5 = 5 × 1 + 0
- **gcd = 1**
- LCM = 519 × 127 ÷ 1 = 65,913

</details>

**18.** Find gcd(668, 161) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 668 = 4 × 161 + 24
- 161 = 6 × 24 + 17
- 24 = 1 × 17 + 7
- 17 = 2 × 7 + 3
- 7 = 2 × 3 + 1
- 3 = 3 × 1 + 0
- **gcd = 1**
- LCM = 668 × 161 ÷ 1 = 107,548

</details>

**19.** Find gcd(911, 212) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 911 = 4 × 212 + 63
- 212 = 3 × 63 + 23
- 63 = 2 × 23 + 17
- 23 = 1 × 17 + 6
- 17 = 2 × 6 + 5
- 6 = 1 × 5 + 1
- 5 = 5 × 1 + 0
- **gcd = 1**
- LCM = 911 × 212 ÷ 1 = 193,132

</details>

**20.** Find gcd(264, 352) by Euclid’s method, and the LCM.

<details><summary>Show the working</summary>

- 264 = 0 × 352 + 264
- 352 = 1 × 264 + 88
- 264 = 3 × 88 + 0
- **gcd = 88**
- LCM = 264 × 352 ÷ 88 = 1,056

</details>

### Modular powers by repeated squaring

Write the power in binary, square again and again, and multiply only the needed ones.

**1.** Find 20¹⁷ mod 41.

<details><summary>Show the working</summary>

- 17 = 16 + 1
- 20² = 20² = 400 = 31 mod 41
- 20⁴ = 31² = 961 = 18 mod 41
- 20⁸ = 18² = 324 = 37 mod 41
- 20¹⁶ = 37² = 1369 = 16 mod 41
- Multiply 20 × 16 mod 41 = **33**

</details>

**2.** Find 18¹⁸ mod 45.

<details><summary>Show the working</summary>

- 18 = 16 + 2
- 18² = 18² = 324 = 9 mod 45
- 18⁴ = 9² = 81 = 36 mod 45
- 18⁸ = 36² = 1296 = 36 mod 45
- 18¹⁶ = 36² = 1296 = 36 mod 45
- Multiply 9 × 36 mod 45 = **9**

</details>

**3.** Find 9²³ mod 38.

<details><summary>Show the working</summary>

- 23 = 16 + 4 + 2 + 1
- 9² = 9² = 81 = 5 mod 38
- 9⁴ = 5² = 25 = 25 mod 38
- 9⁸ = 25² = 625 = 17 mod 38
- 9¹⁶ = 17² = 289 = 23 mod 38
- Multiply 9 × 5 × 25 × 23 mod 38 = **35**

</details>

**4.** Find 8²⁶ mod 35.

<details><summary>Show the working</summary>

- 26 = 16 + 8 + 2
- 8² = 8² = 64 = 29 mod 35
- 8⁴ = 29² = 841 = 1 mod 35
- 8⁸ = 1² = 1 = 1 mod 35
- 8¹⁶ = 1² = 1 = 1 mod 35
- Multiply 29 × 1 × 1 mod 35 = **29**

</details>

**5.** Find 4²¹ mod 19.

<details><summary>Show the working</summary>

- 21 = 16 + 4 + 1
- 4² = 4² = 16 = 16 mod 19
- 4⁴ = 16² = 256 = 9 mod 19
- 4⁸ = 9² = 81 = 5 mod 19
- 4¹⁶ = 5² = 25 = 6 mod 19
- Multiply 4 × 9 × 6 mod 19 = **7**

</details>

**6.** Find 7¹⁰ mod 35.

<details><summary>Show the working</summary>

- 10 = 8 + 2
- 7² = 7² = 49 = 14 mod 35
- 7⁴ = 14² = 196 = 21 mod 35
- 7⁸ = 21² = 441 = 21 mod 35
- Multiply 14 × 21 mod 35 = **14**

</details>

**7.** Find 17²⁵ mod 22.

<details><summary>Show the working</summary>

- 25 = 16 + 8 + 1
- 17² = 17² = 289 = 3 mod 22
- 17⁴ = 3² = 9 = 9 mod 22
- 17⁸ = 9² = 81 = 15 mod 22
- 17¹⁶ = 15² = 225 = 5 mod 22
- Multiply 17 × 15 × 5 mod 22 = **21**

</details>

**8.** Find 14³² mod 20.

<details><summary>Show the working</summary>

- 32 = 32
- 14² = 14² = 196 = 16 mod 20
- 14⁴ = 16² = 256 = 16 mod 20
- 14⁸ = 16² = 256 = 16 mod 20
- 14¹⁶ = 16² = 256 = 16 mod 20
- 14³² = 16² = 256 = 16 mod 20
- Multiply 16 mod 20 = **16**

</details>

**9.** Find 4³² mod 36.

<details><summary>Show the working</summary>

- 32 = 32
- 4² = 4² = 16 = 16 mod 36
- 4⁴ = 16² = 256 = 4 mod 36
- 4⁸ = 4² = 16 = 16 mod 36
- 4¹⁶ = 16² = 256 = 4 mod 36
- 4³² = 4² = 16 = 16 mod 36
- Multiply 16 mod 36 = **16**

</details>

**10.** Find 11¹⁸ mod 14.

<details><summary>Show the working</summary>

- 18 = 16 + 2
- 11² = 11² = 121 = 9 mod 14
- 11⁴ = 9² = 81 = 11 mod 14
- 11⁸ = 11² = 121 = 9 mod 14
- 11¹⁶ = 9² = 81 = 11 mod 14
- Multiply 9 × 11 mod 14 = **1**

</details>

**11.** Find 12²² mod 32.

<details><summary>Show the working</summary>

- 22 = 16 + 4 + 2
- 12² = 12² = 144 = 16 mod 32
- 12⁴ = 16² = 256 = 0 mod 32
- 12⁸ = 0² = 0 = 0 mod 32
- 12¹⁶ = 0² = 0 = 0 mod 32
- Multiply 16 × 0 × 0 mod 32 = **0**

</details>

**12.** Find 14¹⁹ mod 34.

<details><summary>Show the working</summary>

- 19 = 16 + 2 + 1
- 14² = 14² = 196 = 26 mod 34
- 14⁴ = 26² = 676 = 30 mod 34
- 14⁸ = 30² = 900 = 16 mod 34
- 14¹⁶ = 16² = 256 = 18 mod 34
- Multiply 14 × 26 × 18 mod 34 = **24**

</details>

**13.** Find 4³⁰ mod 54.

<details><summary>Show the working</summary>

- 30 = 16 + 8 + 4 + 2
- 4² = 4² = 16 = 16 mod 54
- 4⁴ = 16² = 256 = 40 mod 54
- 4⁸ = 40² = 1600 = 34 mod 54
- 4¹⁶ = 34² = 1156 = 22 mod 54
- Multiply 16 × 40 × 34 × 22 mod 54 = **10**

</details>

**14.** Find 15⁵ mod 36.

<details><summary>Show the working</summary>

- 5 = 4 + 1
- 15² = 15² = 225 = 9 mod 36
- 15⁴ = 9² = 81 = 9 mod 36
- Multiply 15 × 9 mod 36 = **27**

</details>

**15.** Find 8³⁹ mod 13.

<details><summary>Show the working</summary>

- 39 = 32 + 4 + 2 + 1
- 8² = 8² = 64 = 12 mod 13
- 8⁴ = 12² = 144 = 1 mod 13
- 8⁸ = 1² = 1 = 1 mod 13
- 8¹⁶ = 1² = 1 = 1 mod 13
- 8³² = 1² = 1 = 1 mod 13
- Multiply 8 × 12 × 1 × 1 mod 13 = **5**

</details>

**16.** Find 13⁶ mod 30.

<details><summary>Show the working</summary>

- 6 = 4 + 2
- 13² = 13² = 169 = 19 mod 30
- 13⁴ = 19² = 361 = 1 mod 30
- Multiply 19 × 1 mod 30 = **19**

</details>

**17.** Find 13⁵ mod 23.

<details><summary>Show the working</summary>

- 5 = 4 + 1
- 13² = 13² = 169 = 8 mod 23
- 13⁴ = 8² = 64 = 18 mod 23
- Multiply 13 × 18 mod 23 = **4**

</details>

**18.** Find 15¹⁶ mod 24.

<details><summary>Show the working</summary>

- 16 = 16
- 15² = 15² = 225 = 9 mod 24
- 15⁴ = 9² = 81 = 9 mod 24
- 15⁸ = 9² = 81 = 9 mod 24
- 15¹⁶ = 9² = 81 = 9 mod 24
- Multiply 9 mod 24 = **9**

</details>

**19.** Find 4¹⁴ mod 32.

<details><summary>Show the working</summary>

- 14 = 8 + 4 + 2
- 4² = 4² = 16 = 16 mod 32
- 4⁴ = 16² = 256 = 0 mod 32
- 4⁸ = 0² = 0 = 0 mod 32
- Multiply 16 × 0 × 0 mod 32 = **0**

</details>

**20.** Find 13³⁵ mod 17.

<details><summary>Show the working</summary>

- 35 = 32 + 2 + 1
- 13² = 13² = 169 = 16 mod 17
- 13⁴ = 16² = 256 = 1 mod 17
- 13⁸ = 1² = 1 = 1 mod 17
- 13¹⁶ = 1² = 1 = 1 mod 17
- 13³² = 1² = 1 = 1 mod 17
- Multiply 13 × 16 × 1 mod 17 = **4**

</details>

## Remember

### Number theoretic algorithms

**Euclid.** gcd(a, b) = gcd(b, a mod b), because any common divisor of a and b also divides the remainder.

gcd(252, 105): 252 mod 105 = 42; 105 mod 42 = 21; 42 mod 21 = 0. Answer **21**. It takes O(log min(a, b)) steps. Neighbouring Fibonacci numbers are the worst case.

**Extended Euclid** also finds x and y with ax + by = gcd(a, b). If the gcd is 1, x is the *inverse* of a mod b.

**Inverse of 3 mod 11:** 11 = 3·3 + 2 and 3 = 2 + 1. Back: 1 = 3 − 2 = 3 − (11 − 3·3) = 4·3 − 11. The inverse is **4**, and 12 mod 11 = 1.

**Fast power.** Square again and again, and multiply where the exponent has a 1 bit. 3¹³ mod 7: 13 = 8 + 4 + 1. The powers 3¹, 3², 3⁴, 3⁸ are 3, 2, 4, 2. So 2 × 4 × 3 = 24 mod 7 = **3**. It takes O(log n) multiplications.

| Theorem | Says |
|---|---|
| Fermat | aᵖ⁻¹ ≡ 1 (mod p), p prime, p does not divide a |
| Euler | a^φ(n) ≡ 1 (mod n) if gcd(a, n) = 1 |
| Chinese remainder | One solution modulo the product, if the moduli have no common factors |

*Chinese remainder:* x ≡ 2 (mod 3) and x ≡ 3 (mod 5) gives **x ≡ 8 (mod 15)**.

### Polynomial arithmetic

- **Horner:** 2x³ + 3x − 5 = ((2x + 0)x + 3)x − 5. A polynomial of degree n needs only n multiplications.
- Multiplying two polynomials of degree n directly takes O(n²).

### Fast Fourier transform

**Start here.** A polynomial of degree n can be stored as n + 1 *coefficients*, or as its values at n + 1 *points*. Multiplying is slow in the first form and easy in the second. The FFT moves between them quickly.

```mermaid
flowchart LR
  A["Coefficients"] -->|"FFT: n log n"| B["Values"]
  B -->|"Multiply point by point: n"| C["Values of the product"]
  C -->|"Inverse FFT: n log n"| D["Coefficients of the product"]
```

It uses the complex n-th *roots of unity* as points. Their squares are the roots for n/2, so the work halves: T(n) = 2T(n/2) + n = **Θ(n log n)**.

**Worked example.** (1 + 2x)(3 + x) at the points 1, i, −1, −i:

| Point | First | Second | Product |
|---|---|---|---|
| 1 | 3 | 4 | 12 |
| i | 1 + 2i | 3 + i | 1 + 7i |
| −1 | −1 | 2 | −2 |
| −i | 1 − 2i | 3 − i | 1 − 7i |

The constant term is the average, 12/4 = 3. The full product is **3 + 7x + 2x²**.

The FFT size must be larger than the degree of the *product*, usually the next power of 2.

### String matching

**Start here.** Find a pattern of length m in a text of length n. The naive way starts again after each mismatch: O(nm).

**KMP** does not re-read the text. When a mismatch comes, the matched part already tells you how far to slide. The *prefix function* π gives the longest proper prefix that is also a suffix.

| Pattern | A | B | A | B | A | C | A |
|---|---|---|---|---|---|---|---|
| π | 0 | 0 | 1 | 2 | 3 | 0 | 1 |

If 5 letters matched and the 6th fails, continue with π = 3 letters already matched.

| Algorithm | Preparation | Matching | Idea |
|---|---|---|---|
| Naive | – | O(nm) | Try each place |
| Rabin-Karp | O(m) | O(n + m) expected | Compare rolling hashes; check on a hit |
| Automaton | O(m × alphabet) | O(n) | One state for each matched length |
| KMP | O(m) | O(n) | Prefix function |
| Boyer-Moore | O(m + alphabet) | Often skips letters | Compare from the right end |

A Rabin-Karp hash match that is not a real match is a **spurious hit**.

### Parallel algorithms

| Term | Meaning |
|---|---|
| Speedup | T₁/Tₚ |
| Efficiency | Speedup/p |
| Cost | p × Tₚ; *cost-optimal* if equal in order to the best serial time |
| Work and depth | All operations; longest chain of dependent ones |

**Amdahl:** if a part f must be serial, speedup ≤ 1/(f + (1 − f)/p). With f = 10% it can never pass **10**.

**PRAM models:** EREW (exclusive read and write), CREW (concurrent read), CRCW (both concurrent).

| Problem | Method | Time |
|---|---|---|
| Sorting on a line of n processors | Odd-even transposition | O(n) |
| Sorting network | Bitonic, or Batcher's odd-even merge | O(log² n) depth |
| Searching a sorted list, p processors | (p + 1)-way search | O(log n/log p) |
| Merging, n processors | Rank by binary search | O(log n) |

**Odd-even transposition** on 4, 3, 2, 1:

| Step | Pairs compared | Result |
|---|---|---|
| 1 | (1, 2), (3, 4) | 3 4 1 2 |
| 2 | (2, 3) | 3 1 4 2 |
| 3 | (1, 2), (3, 4) | 1 3 2 4 |
| 4 | (2, 3) | 1 2 3 4 |

n steps are always enough. **0-1 principle:** a comparison network that sorts every input of 0s and 1s sorts everything.

### Approximation algorithms

**Start here.** If the best answer takes too long, accept one that is *provably* near it. Ratio 2 for a minimum problem means at most twice the best cost.

**Vertex cover, ratio 2.** Pick any uncovered edge, take **both** ends, and repeat. The picked edges share no vertex, so any cover needs at least one end of each. We took two.

| Problem | Ratio |
|---|---|
| Vertex cover | 2 |
| Travelling salesman with triangle inequality | 2 (double the MST), 1.5 (Christofides) |
| Set cover | about ln n |
| Bin packing, first fit decreasing | 11/9 (plus a constant) |
| 0/1 knapsack | as near as you like: an FPTAS exists |
| General travelling salesman | no constant ratio unless P = NP |

- **PTAS:** ratio 1 + ε in polynomial time for each fixed ε. **FPTAS:** polynomial in 1/ε as well.

### Randomised algorithms

| | Las Vegas | Monte Carlo |
|---|---|---|
| Answer | Always right | May be wrong |
| Time | Random | Bounded |
| Example | Randomised quicksort | Miller-Rabin primality, Karger's minimum cut |

**Repeat to be sure.** One Miller-Rabin round accepts a composite with probability at most 1/4. After 10 rounds it is at most 4⁻¹⁰, below one in a million.

**Why randomise quicksort?** No fixed input is always bad. The expected number of comparisons is about 1.39 n log₂ n for *every* input.

## Recall

**Find 7¹⁰ mod 11.**

**1**, by Fermat.

---

**Find π for the pattern AABAA.**

**0, 1, 0, 1, 2**.

---

**A program is 20% serial. What is the greatest possible speedup?**

**5**. 1/0.2.

---

**How many multiplications does Horner's rule need for degree 6?**

**6**.
