# Math tricks: squares

## Start

### The idea in one minute

Put coins in a 3 by 3 block. You used 9 coins, and 9 is a square number because it makes a square. The side, 3, is its square root.

### Words you need first

| Word | Meaning |
|---|---|
| **Square** | a number times itself |
| **Square root** | the number that was multiplied by itself |
| **Perfect square** | a whole number with a whole root |
| **Cube** | a number used three times in a product |

### The whole picture

```mermaid
flowchart LR
N0["7"]
N1["squared gives 49"]
N2["square root gives 7 again"]
N0 --> N1
N1 --> N2
```

### Squares

n² = n × n. A square number can end only in 0, 1, 4, 5, 6 or 9.

**Example:** 23² = (20 + 3)² = 400 + 120 + 9 = 529.

**Where it is used**

- Areas, series, simplification

> **Common mistake:** A number that ends in 2, 3, 7 or 8 is never a perfect square.

### Quick ways to square

For a number ending in 5, multiply the front part by the next number and write 25 after it.

**Example:** 65²: 6 × 7 = 42, so 4225. 98² = (100 − 2)² = 10000 − 400 + 4 = 9604.

**Advantages**

- Saves time, since no calculator is allowed

### Square roots

Ask which number times itself gives this. For large numbers break into prime factors and take one from each pair.

**Example:** 144 = 2 × 2 × 2 × 2 × 3 × 3, so the root is 2 × 2 × 3 = 12.

**Where it is used**

- Distance on a map, area, standard deviation

### Difference of squares

a² − b² = (a + b)(a − b). It turns hard subtraction into easy multiplication.

**Example:** 51² − 49² = 100 × 2 = 200.

**Where it is used**

- Products such as 98 × 102

### Squares in series questions

When gaps grow as 3, 5, 7, 9 you are looking at squares. Sums of the first odd numbers are squares.

**Example:** 1 + 3 + 5 + 7 = 16 = 4².

**Where it is used**

- Series whose gaps grow steadily

## Lesson

### About this topic

Fast ways to square a number without long multiplication. They help in number series, data interpretation and compound interest questions.

### The one rule

Pick a round base close to n. Let d be the gap between them.

![The square of 43 cut into parts: 40 × 40, two strips 40 × 3, and 3 × 3](/assets/diagrams/square-of-a-sum.svg)

*The same idea as a picture, with 40 as the base.*

> **n² = (n moved away from the base by d) × base + d²**

It works because (B ± d)² = B(B ± 2d) + d², and B ± 2d is n moved by d once more.

### Which method to use

```mermaid
flowchart TD
  N{"Number ends in 5?"} -->|Yes| F["Ending-in-5 rule"]
  N -->|No| B{"Near 50 or 100?"}
  B -->|Yes| G["Use that base"]
  B -->|No| H["Use the nearest ten"]
```

| Number | Method | Example |
|---|---|---|
| 11 to 19 | Base 10: (n + d) × 10 + d² | 13² = 16 × 10 + 9 = **169** |
| 30 to 70 | Base 50: (25 ± d), then d² in two digits | 52² = 27, 04 = **2704** |
| 80 to 120 | Base 100: (n ± d), then d² in two digits | 97² = 94, 09 = **9409** |
| Ends in 5 | Tens digit × next number, then 25 | 75² = 7 × 8, 25 = **5625** |
| Any other | Nearest ten as the base | 73² = 76 × 70 + 9 = **5329** |

### Base 50: numbers from 30 to 70

Above 50, add the gap to 25. Below 50, subtract it from 25. This is because (50 ± d)² = (25 ± d) × 100 + d².

| Above 50 | 25 + d | d² | Square | Below 50 | 25 − d | d² | Square |
|---|---|---|---|---|---|---|---|
| 51 | 26 | 01 | **2601** | 49 | 24 | 01 | **2401** |
| 52 | 27 | 04 | **2704** | 48 | 23 | 04 | **2304** |
| 53 | 28 | 09 | **2809** | 47 | 22 | 09 | **2209** |
| 54 | 29 | 16 | **2916** | 46 | 21 | 16 | **2116** |
| 55 | 30 | 25 | **3025** | 45 | 20 | 25 | **2025** |
| 56 | 31 | 36 | **3136** | 44 | 19 | 36 | **1936** |
| 57 | 32 | 49 | **3249** | 43 | 18 | 49 | **1849** |
| 58 | 33 | 64 | **3364** | 42 | 17 | 64 | **1764** |
| 59 | 34 | 81 | **3481** | 41 | 16 | 81 | **1681** |

#### Carry when d is 10 or more

Only two digits of d² stay on the right; the rest is added to the left.

- 62²: d = 12, left 25 + 12 = 37, d² = 144. Carry 1: 38, 44 = **3844**.
- 38²: d = 12, left 25 − 12 = 13, d² = 144. Carry 1: 14, 44 = **1444**.

### Base 100: numbers from 80 to 120

Move the number itself, not 25.

- 88²: d = 12, left 88 − 12 = 76, d² = 144. Carry 1: 77, 44 = **7744**.
- 104²: d = 4, left 104 + 4 = 108, d² = 16: **10816**.

### Numbers ending in 5

Multiply the tens digit by the next number, then write 25.

- 35²: 3 × 4 = 12, then 25 = **1225**.
- 85²: 8 × 9 = 72, then 25 = **7225**.

### Nearest ten: all other numbers

Move one copy to the ten and the other the opposite way.

- 23² = 20 × 26 + 3² = 520 + 9 = **529**.
- 27² = 30 × 24 + 3² = 720 + 9 = **729**.
- 84² = 80 × 88 + 4² = 7040 + 16 = **7056**.

### Next to a known square

Add n and n + 1: 71² = 70² + 70 + 71 = 4900 + 141 = **5041**.

### Three-digit numbers

The same rule works.

- 205² = 210 × 200 + 25 = **42025**.
- 298² = 296 × 300 + 4 = **88804**.
- 115² = 11 × 12, then 25 = **13225**.

### Quick check on options

A perfect square never ends in 2, 3, 7 or 8.

### Table of squares, 10 to 99

The row is the tens digit and the column is the units digit.

| | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| **1_** | 100 | 121 | 144 | 169 | 196 | 225 | 256 | 289 | 324 | 361 |
| **2_** | 400 | 441 | 484 | 529 | 576 | 625 | 676 | 729 | 784 | 841 |
| **3_** | 900 | 961 | 1024 | 1089 | 1156 | 1225 | 1296 | 1369 | 1444 | 1521 |
| **4_** | 1600 | 1681 | 1764 | 1849 | 1936 | 2025 | 2116 | 2209 | 2304 | 2401 |
| **5_** | 2500 | 2601 | 2704 | 2809 | 2916 | 3025 | 3136 | 3249 | 3364 | 3481 |
| **6_** | 3600 | 3721 | 3844 | 3969 | 4096 | 4225 | 4356 | 4489 | 4624 | 4761 |
| **7_** | 4900 | 5041 | 5184 | 5329 | 5476 | 5625 | 5776 | 5929 | 6084 | 6241 |
| **8_** | 6400 | 6561 | 6724 | 6889 | 7056 | 7225 | 7396 | 7569 | 7744 | 7921 |
| **9_** | 8100 | 8281 | 8464 | 8649 | 8836 | 9025 | 9216 | 9409 | 9604 | 9801 |

### Practice

Find each square in your head. Aim for all 20 in 5 minutes, then open the answers.

1. 53²
2. 46²
3. 58²
4. 42²
5. 61²
6. 37²
7. 66²
8. 33²
9. 96²
10. 91²
11. 89²
12. 107²
13. 113²
14. 45²
15. 95²
16. 72²
17. 28²
18. 81²
19. 195²
20. 304²

<details>
<summary>Show answers</summary>

1. **2809** (25 + 3 = 28, then 09)
2. **2116** (25 − 4 = 21, then 16)
3. **3364** (25 + 8 = 33, then 64)
4. **1764** (25 − 8 = 17, then 64)
5. **3721** (25 + 11 = 36, then 121; carry 1)
6. **1369** (25 − 13 = 12, then 169; carry 1)
7. **4356** (25 + 16 = 41, then 256; carry 2)
8. **1089** (25 − 17 = 8, then 289; carry 2)
9. **9216** (96 − 4 = 92, then 16)
10. **8281** (91 − 9 = 82, then 81)
11. **7921** (89 − 11 = 78, then 121; carry 1)
12. **11449** (107 + 7 = 114, then 49)
13. **12769** (113 + 13 = 126, then 169; carry 1)
14. **2025** (4 × 5 = 20, then 25)
15. **9025** (9 × 10 = 90, then 25)
16. **5184** (70 × 74 + 4)
17. **784** (30 × 26 + 4)
18. **6561** (6400 + 80 + 81)
19. **38025** (19 × 20 = 380, then 25)
20. **92416** (300 × 308 + 16)

</details>

## Examples

### Squares in your head

Choose the nearest easy number: 50, 100 or a multiple of 10.

**1.** Find 61² quickly.

<details><summary>Show the working</summary>

- 61 = 50 + 11
- Left part: 25 + 11 = 36. Right part: 11² = 121
- Carry the 1
- **3,721**

</details>

**2.** Find 32² quickly.

<details><summary>Show the working</summary>

- 32 = 50 − 18
- Left part: 25 − 18 = 7. Right part: 18² = 324
- Carry the 3
- **1,024**

</details>

**3.** Find 97² quickly.

<details><summary>Show the working</summary>

- 97 = 100 − 3
- Left part: 97 − 3 = 94. Right part: 3² = 9
- **9,409**

</details>

**4.** Find 68² quickly.

<details><summary>Show the working</summary>

- 68 = 50 + 18
- Left part: 25 + 18 = 43. Right part: 18² = 324
- Carry the 3
- **4,624**

</details>

**5.** Find 42² quickly.

<details><summary>Show the working</summary>

- 42 = 50 − 8
- Left part: 25 − 8 = 17. Right part: 8² = 64
- **1,764**

</details>

**6.** Find 77² quickly.

<details><summary>Show the working</summary>

- (80 − 3)² = 80² − 2 × 80 × 3 + 3²
- 6400 − 480 + 9
- **5,929**

</details>

**7.** Find 118² quickly.

<details><summary>Show the working</summary>

- 118 = 100 + 18
- Left part: 118 + 18 = 136. Right part: 18² = 324
- Carry the 3
- **13,924**

</details>

**8.** Find 36² quickly.

<details><summary>Show the working</summary>

- 36 = 50 − 14
- Left part: 25 − 14 = 11. Right part: 14² = 196
- Carry the 1
- **1,296**

</details>

**9.** Find 35² quickly.

<details><summary>Show the working</summary>

- It ends in 5, so 3 × 4 = 12, then write 25
- **1,225**

</details>

**10.** Find 13² quickly.

<details><summary>Show the working</summary>

- (10 + 3)² = 10² + 2 × 10 × 3 + 3²
- 100 + 60 + 9
- **169**

</details>

**11.** Find 107² quickly.

<details><summary>Show the working</summary>

- 107 = 100 + 7
- Left part: 107 + 7 = 114. Right part: 7² = 49
- **11,449**

</details>

**12.** Find 102² quickly.

<details><summary>Show the working</summary>

- 102 = 100 + 2
- Left part: 102 + 2 = 104. Right part: 2² = 4
- **10,404**

</details>

**13.** Find 73² quickly.

<details><summary>Show the working</summary>

- (70 + 3)² = 70² + 2 × 70 × 3 + 3²
- 4900 + 420 + 9
- **5,329**

</details>

**14.** Find 59² quickly.

<details><summary>Show the working</summary>

- 59 = 50 + 9
- Left part: 25 + 9 = 34. Right part: 9² = 81
- **3,481**

</details>

**15.** Find 15² quickly.

<details><summary>Show the working</summary>

- It ends in 5, so 1 × 2 = 2, then write 25
- **225**

</details>

**16.** Find 45² quickly.

<details><summary>Show the working</summary>

- It ends in 5, so 4 × 5 = 20, then write 25
- **2,025**

</details>

**17.** Find 96² quickly.

<details><summary>Show the working</summary>

- 96 = 100 − 4
- Left part: 96 − 4 = 92. Right part: 4² = 16
- **9,216**

</details>

**18.** Find 39² quickly.

<details><summary>Show the working</summary>

- 39 = 50 − 11
- Left part: 25 − 11 = 14. Right part: 11² = 121
- Carry the 1
- **1,521**

</details>

**19.** Find 71² quickly.

<details><summary>Show the working</summary>

- (70 + 1)² = 70² + 2 × 70 × 1 + 1²
- 4900 + 140 + 1
- **5,041**

</details>

**20.** Find 63² quickly.

<details><summary>Show the working</summary>

- 63 = 50 + 13
- Left part: 25 + 13 = 38. Right part: 13² = 169
- Carry the 1
- **3,969**

</details>
