# Counting and induction

Counting without listing: permutations, combinations, pigeonhole, inclusion-exclusion, mathematical induction

## Start

### The idea in one minute

A phone lock has four digits. How many codes are possible? You cannot write them all, but you can count them: 10 × 10 × 10 × 10 = 10,000.

### Words you need first

| Word | Meaning |
|---|---|
| **Factorial n!** | n × (n−1) × ... × 1 |
| **Permutation** | a choice where order matters |
| **Combination** | a choice where order does not matter |
| **Induction** | proof by a chain of steps |

### The whole picture

```mermaid
flowchart TD
Q{Does the order matter?} -->|Yes| P[Permutation]
Q -->|No| C[Combination]
```

### Basics of counting: the basics

Two rules start everything. "And" multiplies: 3 shirts and 2 trousers give 6 sets. "Or" adds: 3 buses or 2 trains give 5 ways.

**Where it is used**

- Passwords, number plates, size of a search

> **Common mistake:** Add only if the cases cannot happen together.

### Permutations

The number of ways to put r of n things in order: n!/(n − r)!.

**Example:** Gold, silver and bronze for 5 runners: 5 × 4 × 3 = 60.

**Where it is used**

- Seating, ranking, scheduling

### Combinations

The number of ways to choose r of n things: n!/(r!(n − r)!).

**Example:** A team of 3 from 5 people: 10. Each team was counted 3! = 6 times in the 60 ordered lists.

**Where it is used**

- Committees, lottery, choosing samples

### Pigeonhole principle: the basics

If there are more pigeons than holes, some hole has at least two pigeons.

**Example:** Among 13 people, two have the same birth month. Among n things in k boxes, some box has at least ⌈n/k⌉.

**Advantages**

- Proves that something exists without finding it

**Disadvantages and limits**

- Does not tell you which one

**Where it is used**

- Hash collisions, limits of data compression

### Inclusion-exclusion principle

Add the groups and take away what you counted twice.

```mermaid
flowchart LR
N0["Add both groups"]
N1["Take away those counted twice"]
N2["Number of different people"]
N0 --> N1
N1 --> N2
```

**Example:** 20 play cricket, 15 football, 6 both: 20 + 15 − 6 = 29 players.

**Where it is used**

- Survey questions, counting numbers divisible by 2 or 3

### Mathematical induction: the basics

Prove the first case. Then prove that each case pushes the next one.

**Picture it:** A row of dominoes: the first falls, and each one knocks down the next.

**Main points**

- Base step
- **Hypothesis:** assume it for k
- **Inductive step:** show it for k + 1

**Advantages**

- Proves infinitely many cases at once

**Disadvantages and limits**

- Does not help you to discover the formula

**Where it is used**

- Correctness of loops and recursive programs

> **Common mistake:** Without the base step, the proof is worthless.

## Lesson

### First walk-through

Counting means finding "how many ways" without writing them all down.

- **Product rule:** 3 shirts and 4 trousers give 3 × 4 = 12 outfits.
- **Sum rule:** 3 buses or 2 trains to a city give 3 + 2 = 5 choices.
- **Permutation:** order matters. nPr = n! / (n−r)!. Choosing a captain and a vice-captain is a permutation.
- **Combination:** order does not matter. nCr = n! / (r!(n−r)!). Choosing two friends for a movie is a combination.

The sign n! ("n factorial") means n × (n−1) × … × 1. So 4! = 24.

**Pigeonhole principle:** 13 people must include two born in the same month, because there are only 12 months.

**Inclusion-exclusion:** |A ∪ B| = |A| + |B| − |A ∩ B|. We subtract the overlap because it was counted twice.

**Mathematical induction** proves a rule for all numbers, like falling dominoes. First show it works for 1. Then show that if it works for k, it also works for k + 1.

**Worked example.** In a class, 20 like cricket, 15 like football and 5 like both. How many like at least one? 20 + 15 − 5 = 30.

**Worked example.** Arrange the letters of LEVEL. There are 5 letters, with L twice and E twice: 5! / (2! × 2!) = 120 / 4 = 30.

**Exam tip.** Ways to share n identical items among r people: C(n+r−1, r−1).

**Quick check.** How many handshakes happen if 6 people each shake hands once with everyone?

<details>
<summary>Show the answer</summary>

6C2 = 15.

</details>

### Which counting rule should I use?

Ask two questions: does order matter, and can items repeat?

```mermaid
flowchart TD
  A{"Does the order matter?"} -->|Yes| B{"Repeats allowed?"}
  A -->|No| C{"Repeats allowed?"}
  B -->|Yes| D["n^r"]
  B -->|No| E["n! / (n − r)!"]
  C -->|Yes| F["C(n + r − 1, r)"]
  C -->|No| G["C(n, r)"]
```

| | Order matters | Order does not matter |
|---|---|---|
| No repeats | nPr = n!/(n−r)! | nCr = n!/(r!(n−r)!) |
| Repeats allowed | nʳ | C(n+r−1, r) |

**Worked example.** Choose 2 letters from {A, B, C}. Order, no repeat: 6 (AB, BA, AC, CA, BC, CB). No order, no repeat: 3. Order with repeat: 9. No order with repeat: 6.

**Worked example.** How many 4-digit PINs are there? Repeats are allowed and order matters: 10⁴ = 10,000.

### Arrangements with repeated letters, and poker hands

**Worked example.** BANANA has 6 letters: A three times, N twice. 6!/(3! 2!) = 720/12 = **60**.

**Worked example.** 5 cards from 52: 52C5 = **2,598,960**.

**Circular arrangements:** (n − 1)!, because turning the table changes nothing. Six people round a table: 120. For a necklace that can be turned over: (n − 1)!/2.

### Stars and bars, worked

How many ways can x + y + z = 7 with whole numbers from 0? Draw 7 stars and 2 bars: ★★|★★★★|★ means 2 + 4 + 1. Choose the places of the bars: C(9, 2) = **36**.

**General:** x₁ + … + xᵣ = n has C(n + r − 1, r − 1) answers.

**If each must be at least 1:** give one to each first, then C(n − 1, r − 1). Example: x + y + z = 7 with all ≥ 1: C(6, 2) = 15.

**Minimum values:** subtract them first. Example: x ≥ 2, y ≥ 1, z ≥ 0, sum 7: spread the other 4: C(6, 2) = 15.

The same formula counts 7 equal balls in 3 different boxes.

### Onto functions, equal boxes and climbing stairs

**Every person gets at least one job.** Count all ways, then use inclusion and exclusion.

**Worked example.** 4 different jobs, 3 people: 3⁴ − 3 × 2⁴ + 3 × 1⁴ = 81 − 48 + 3 = **36**.

**Equal books in equal boxes:** only the group sizes matter. Example: 5 equal books in at most 3 equal boxes: 5; 4+1; 3+2; 3+1+1; 2+2+1: **5** ways.

**Stairs, one or two at a time:** the last move was 1 or 2, so ways(n) = ways(n − 1) + ways(n − 2): 1, 2, 3, 5, 8. Example: 5 stairs: 8 ways (Fibonacci numbers).

**Several letters in a power:** the number in front of xᵃyᵇzᶜ in (x + y + z)ⁿ is n!/(a! b! c!). Example: x²yz in the 4th power: 24/2 = **12**.

**Always divisible:** n³ − n = (n − 1)n(n + 1), three neighbours, so 6 divides it.

### Adding up all numbers made from given digits

Make every 3-digit number from the digits 1, 3 and 5, each used once. What is their sum?

1. There are 3! = 6 numbers.
2. In each place every digit appears 6/3 = 2 times.
3. The digits add up to 9, so each place adds 2 × 9 = 18.
4. Sum = 18 × (100 + 10 + 1) = 18 × 111 = **1998**.

Check: 135 + 153 + 315 + 351 + 513 + 531 = 1998.

**General:** (n − 1)! × (sum of the digits) × 11…1 (n ones), for n different digits.

### Pigeonhole principle in detail

If n items go into k boxes, some box holds at least ⌈n/k⌉ items. (⌈ ⌉ means round up.)

**Worked example.** 100 people: at least ⌈100/12⌉ = 9 share a birth month.

**Worked example.** How many people are needed so that surely 3 share a birth month? In the worst case each month has 2: 24 people. One more makes **25**.

**Formula:** to force r items into one of k boxes you need k(r − 1) + 1.

### Inclusion-exclusion for three sets

Add the singles, subtract the pairs, add back the triple:

|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|

**Worked example.** Numbers from 1 to 100 divisible by 2, 3 or 5. Singles: 50 + 33 + 20 = 103. Pairs (by 6, 10, 15): 16 + 10 + 6 = 32. Triple (by 30): 3. Total 103 − 32 + 3 = **74**.

**Derangement:** nobody gets their own item. For 1, 2, 3, 4, 5 items the counts are 0, 1, 2, 9, 44.

### Counting multiples in a range

Multiples of k from 1 to N: ⌊N/k⌋. Include 0 and negative numbers if the range has them.

**Worked example.** Multiples of 6 from 0 to 100: 0, 6, …, 96: 17 of them.

**Worked example.** Multiples of 6 from −6 to 34: −6, 0, 6, 12, 18, 24, 30: 7.

### Mathematical induction, a full proof

Show that 1 + 2 + … + n = n(n + 1)/2.

```mermaid
flowchart TD
  N0["Base: true for n = 1"] --> N1
  N1["Assume it is true for k"] --> N2
  N2["Prove it for k + 1"] --> N3
  N3["So it is true for every n"]
```

1. **Base step.** n = 1: left side 1, right side 1 × 2/2 = 1. True.
2. **Assume** it is true for n = k: the sum to k is k(k + 1)/2.
3. **Show** it for k + 1: k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2. This is the formula with n = k + 1. Done.

**Strong induction** assumes it is true for all numbers up to k, not only k. Use it when the next case depends on several earlier ones.

### Binomial theorem and recurrence

(a + b)ⁿ is the sum of C(n, r) aⁿ⁻ʳ bʳ. So (a + b)³ = a³ + 3a²b + 3ab² + b³. Putting a = b = 1 shows that all the C(n, r) add up to 2ⁿ.

A **recurrence** defines a term from earlier terms, such as Fibonacci: F(n) = F(n−1) + F(n−2).

**Worked example.** Solve a(n) = 5a(n−1) − 6a(n−2). Write r² − 5r + 6 = 0, so r = 2 or 3. The answer has the form a(n) = A·2ⁿ + B·3ⁿ. Find A and B from the first two terms.

### Working out a recurrence forwards and backwards

**Worked example.** F(0) = 1, F(1) = 2, F(n) = F(n−1) + 2F(n−2). F(2) = 4, F(3) = 8, F(4) = 16. The pattern is 2ⁿ.

**Backwards:** if h(n) = 2h(n−1) + 4 and h(4) = 92, then h(3) = (92 − 4)/2 = 44, h(2) = 20, h(1) = 8, h(0) = 2.

**Catalan numbers** 1, 1, 2, 5, 14, 42 count brackets, binary trees and stack orders: C(2n, n)/(n + 1).

### Clock (modular) arithmetic

a mod n is the remainder. a ≡ b (mod n) means that n divides a − b.

**Worked example.** It is 4 o'clock on a 12-hour clock. After 101 hours: 101 mod 12 = 5, so it is **9 o'clock**.

You may take remainders at any step: (a + b) mod n = ((a mod n) + (b mod n)) mod n. The same goes for ×. **Do not** do this with division.

### Prime factors and divisors

Every whole number above 1 is a product of primes in only one way.

**Worked example.** 360 = 2³ × 3² × 5. It has 3 **distinct** primes. Number of divisors: (3 + 1)(2 + 1)(1 + 1) = **24**.

**GCD × LCM** = product of the two numbers. Example: 12 and 18: 6 × 36 = 216 = 12 × 18.

**Triangles from dots:** choose 3 dots, then subtract those on one line. Example: 10 dots with 4 on a line: C(10,3) − C(4,3) = 120 − 4 = 116.

## Examples

### Permutations and combinations

First ask: does the order matter? Then ask: can things repeat?

**1.** In how many ways can 9 same sweets be given to 4 children?

<details><summary>Show the working</summary>

- Stars and bars: C(9 + 4 − 1, 4 − 1) = C(12, 3)
- **220**

</details>

**2.** In how many ways can the letters of INDIA be arranged?

<details><summary>Show the working</summary>

- 5 letters. Repeated: I 2 times
- 5! ÷ (2!) = **60**

</details>

**3.** In how many ways can a team of 2 be chosen from 7 people?

<details><summary>Show the working</summary>

- Order does not matter, so use C(n, r).
- 42 ÷ 2 = **21**

</details>

**4.** In how many ways can a team of 4 be chosen from 5 people?

<details><summary>Show the working</summary>

- Order does not matter, so use C(n, r).
- 120 ÷ 24 = **5**

</details>

**5.** In how many ways can 2 people out of 5 stand in a row?

<details><summary>Show the working</summary>

- Order matters, so use P(n, r).
- 5 × 4 = **20**

</details>

**6.** In how many ways can 3 boys and 2 girls be chosen from 6 boys and 6 girls?

<details><summary>Show the working</summary>

- C(6, 3) = 20 and C(6, 2) = 15
- Both must happen, so multiply: **300**

</details>

**7.** In how many ways can 1 boy and 2 girls be chosen from 6 boys and 5 girls?

<details><summary>Show the working</summary>

- C(6, 1) = 6 and C(5, 2) = 10
- Both must happen, so multiply: **60**

</details>

**8.** In how many ways can 3 boys and 1 girl be chosen from 5 boys and 3 girls?

<details><summary>Show the working</summary>

- C(5, 3) = 10 and C(3, 1) = 3
- Both must happen, so multiply: **30**

</details>

**9.** In how many ways can 5 same sweets be given to 3 children so that each gets at least one?

<details><summary>Show the working</summary>

- Give one to each first. 2 are left.
- C(5 − 1, 3 − 1) = C(4, 2) = **6**

</details>

**10.** In how many ways can 5 people sit at a round table?

<details><summary>Show the working</summary>

- Turning the table changes nothing, so fix one person.
- (5 − 1)! = **24**

</details>

**11.** In how many ways can 1 boy and 2 girls be chosen from 6 boys and 6 girls?

<details><summary>Show the working</summary>

- C(6, 1) = 6 and C(6, 2) = 15
- Both must happen, so multiply: **90**

</details>

**12.** In how many ways can 6 same sweets be given to 2 children?

<details><summary>Show the working</summary>

- Stars and bars: C(6 + 2 − 1, 2 − 1) = C(7, 1)
- **7**

</details>

**13.** In how many ways can a team of 4 be chosen from 7 people?

<details><summary>Show the working</summary>

- Order does not matter, so use C(n, r).
- 840 ÷ 24 = **35**

</details>

**14.** In how many ways can a team of 2 be chosen from 5 people?

<details><summary>Show the working</summary>

- Order does not matter, so use C(n, r).
- 20 ÷ 2 = **10**

</details>

**15.** In how many ways can the letters of BANANA be arranged?

<details><summary>Show the working</summary>

- 6 letters. Repeated: A 3 times, N 2 times
- 6! ÷ (3! × 2!) = **60**

</details>

**16.** In how many ways can the letters of COMMITTEE be arranged?

<details><summary>Show the working</summary>

- 9 letters. Repeated: M 2 times, T 2 times, E 2 times
- 9! ÷ (2! × 2! × 2!) = **45,360**

</details>

**17.** In how many ways can 8 people sit at a round table?

<details><summary>Show the working</summary>

- Turning the table changes nothing, so fix one person.
- (8 − 1)! = **5,040**

</details>

**18.** In how many ways can a team of 3 be chosen from 6 people?

<details><summary>Show the working</summary>

- Order does not matter, so use C(n, r).
- 120 ÷ 6 = **20**

</details>

**19.** In how many ways can 10 same sweets be given to 4 children?

<details><summary>Show the working</summary>

- Stars and bars: C(10 + 4 − 1, 4 − 1) = C(13, 3)
- **286**

</details>

**20.** In how many ways can 9 people sit at a round table?

<details><summary>Show the working</summary>

- Turning the table changes nothing, so fix one person.
- (9 − 1)! = **40,320**

</details>

### Inclusion–exclusion and pigeonhole

Take away what was counted twice. For pigeonhole, fill every box as much as allowed, then add one.

**1.** How many numbers from 1 to 500 are divisible by neither 6 nor 2?

<details><summary>Show the working</summary>

- By 6: 83. By 2: 250. By both (LCM 6): 83.
- 83 + 250 − 83 = 250
- 500 − 250 = **250**

</details>

**2.** How many numbers from 1 to 500 are divisible by neither 2 nor 10?

<details><summary>Show the working</summary>

- By 2: 250. By 10: 50. By both (LCM 10): 50.
- 250 + 50 − 50 = 250
- 500 − 250 = **250**

</details>

**3.** How many numbers from 1 to 300 are divisible by neither 2 nor 6?

<details><summary>Show the working</summary>

- By 2: 150. By 6: 50. By both (LCM 6): 50.
- 150 + 50 − 50 = 150
- 300 − 150 = **150**

</details>

**4.** How many numbers from 1 to 200 are divisible by 5 or 9?

<details><summary>Show the working</summary>

- By 5: 40. By 9: 22. By both (LCM 45): 4.
- 40 + 22 − 4 = 58
- **58**

</details>

**5.** How many numbers from 1 to 1000 are divisible by 9 or 3?

<details><summary>Show the working</summary>

- By 9: 111. By 3: 333. By both (LCM 9): 111.
- 111 + 333 − 111 = 333
- **333**

</details>

**6.** How many people are needed to be sure that at least 4 share one of the 12 months?

<details><summary>Show the working</summary>

- Worst case: 3 in each of the 12 boxes, which is 36. One more forces a match.
- 12 × 3 + 1 = **37**

</details>

**7.** How many numbers from 1 to 300 are divisible by neither 3 nor 5?

<details><summary>Show the working</summary>

- By 3: 100. By 5: 60. By both (LCM 15): 20.
- 100 + 60 − 20 = 140
- 300 − 140 = **160**

</details>

**8.** How many people are needed to be sure that at least 5 share one of the 26 first letters?

<details><summary>Show the working</summary>

- Worst case: 4 in each of the 26 boxes, which is 104. One more forces a match.
- 26 × 4 + 1 = **105**

</details>

**9.** How many cards are needed to be sure that at least 4 share one of the 4 suits of cards?

<details><summary>Show the working</summary>

- Worst case: 3 in each of the 4 boxes, which is 12. One more forces a match.
- 4 × 3 + 1 = **13**

</details>

**10.** How many people are needed to be sure that at least 5 share one of the 7 days of the week?

<details><summary>Show the working</summary>

- Worst case: 4 in each of the 7 boxes, which is 28. One more forces a match.
- 7 × 4 + 1 = **29**

</details>

**11.** How many numbers from 1 to 100 are divisible by 5 or 10?

<details><summary>Show the working</summary>

- By 5: 20. By 10: 10. By both (LCM 10): 10.
- 20 + 10 − 10 = 20
- **20**

</details>

**12.** How many numbers from 1 to 200 are divisible by 9 or 5?

<details><summary>Show the working</summary>

- By 9: 22. By 5: 40. By both (LCM 45): 4.
- 22 + 40 − 4 = 58
- **58**

</details>

**13.** How many numbers from 1 to 500 are divisible by neither 3 nor 6?

<details><summary>Show the working</summary>

- By 3: 166. By 6: 83. By both (LCM 6): 83.
- 166 + 83 − 83 = 166
- 500 − 166 = **334**

</details>

**14.** How many cards are needed to be sure that at least 2 share one of the 4 suits of cards?

<details><summary>Show the working</summary>

- Worst case: 1 in each of the 4 boxes, which is 4. One more forces a match.
- 4 × 1 + 1 = **5**

</details>

**15.** How many numbers from 1 to 200 are divisible by 4 or 2?

<details><summary>Show the working</summary>

- By 4: 50. By 2: 100. By both (LCM 4): 50.
- 50 + 100 − 50 = 100
- **100**

</details>

**16.** How many numbers from 1 to 100 are divisible by 2 or 6?

<details><summary>Show the working</summary>

- By 2: 50. By 6: 16. By both (LCM 6): 16.
- 50 + 16 − 16 = 50
- **50**

</details>

**17.** How many numbers from 1 to 200 are divisible by 7 or 4?

<details><summary>Show the working</summary>

- By 7: 28. By 4: 50. By both (LCM 28): 7.
- 28 + 50 − 7 = 71
- **71**

</details>

**18.** How many cards are needed to be sure that at least 3 share one of the 4 suits of cards?

<details><summary>Show the working</summary>

- Worst case: 2 in each of the 4 boxes, which is 8. One more forces a match.
- 4 × 2 + 1 = **9**

</details>

**19.** How many numbers from 1 to 200 are divisible by 2 or 6?

<details><summary>Show the working</summary>

- By 2: 100. By 6: 33. By both (LCM 6): 33.
- 100 + 33 − 33 = 100
- **100**

</details>

**20.** How many people are needed to be sure that at least 3 share one of the 7 days of the week?

<details><summary>Show the working</summary>

- Worst case: 2 in each of the 7 boxes, which is 14. One more forces a match.
- 7 × 2 + 1 = **15**

</details>

## Remember

### Basics of counting

**Start here.** Two rules solve most questions.

- **Product rule:** step 1 *and then* step 2. Multiply.
- **Sum rule:** one kind *or* another kind, with no overlap. Add.

**Worked example.** A password has 2 letters and then 3 digits: 26² × 10³ = **676,000**. If the characters may not repeat: 26 × 25 × 10 × 9 × 8 = **468,000**.

"At least one" is easier by the opposite: total − none. Four-bit strings with at least one 1: 16 − 1 = **15**.

### Permutations and combinations

```mermaid
flowchart TD
  Q{Does order matter?} -->|Yes| A{May items repeat?}
  Q -->|No| B{May items repeat?}
  A -->|Yes| C["nʳ"]
  A -->|No| D["P(n, r) = n!/(n − r)!"]
  B -->|No| E["C(n, r) = n!/(r!(n − r)!)"]
  B -->|Yes| F["C(n + r − 1, r)"]
```

| Case | n = 5, r = 3 | Example |
|---|---|---|
| Order, repeat | 125 | PIN with 5 symbols |
| Order, no repeat | 60 | Gold, silver, bronze |
| No order, no repeat | 10 | Choose a team |
| No order, repeat | 35 | Three scoops from five flavours |

- **Repeated letters.** MISSISSIPPI: 11!/(4! 4! 2!) = **34,650**.
- **Round table:** (n − 1)! seatings. For a necklace that can be flipped: (n − 1)!/2.
- **Stars and bars.** x + y + z = 10 with x, y, z ≥ 0: C(12, 2) = **66**. If each is at least 1: C(9, 2) = **36**.
- **Pascal:** C(n, r) = C(n − 1, r − 1) + C(n − 1, r). **Sum of a row** = 2ⁿ.
- **Binomial theorem:** the term in xʳ of (1 + x)ⁿ is C(n, r)xʳ.

### Pigeonhole principle

**Start here.** Put 5 pigeons in 4 holes and some hole has at least 2.

> n items in k boxes: some box has at least **⌈n/k⌉** items.

- Among 100 people, at least ⌈100/12⌉ = **9** share a birth month.
- **Fewest items to be sure of m in one box:** k(m − 1) + 1. To be sure of 3 socks of one colour from 4 colours: 4 × 2 + 1 = **9**.

**Trap.** It says that a box exists. It does not say which one.

### Inclusion-exclusion

**Start here.** If you add two overlapping groups, the overlap is counted twice, so subtract it once.

- ∣A ∪ B∣ = ∣A∣ + ∣B∣ − ∣A ∩ B∣
- ∣A ∪ B ∪ C∣ = singles − pairs + triple

![Venn diagram of developers who know Java, Python and SQL](/assets/diagrams/inclusion-exclusion.svg)

Java 38, Python 23, SQL 23. The pairs are 8, 10 and 7, and all three is 3. So 84 − 25 + 3 = **62** know at least one.

**Derangements** (nobody gets their own item): Dₙ = n!(1 − 1/1! + 1/2! − … ± 1/n!). The values are 0, 1, 2, 9, 44, 265 for n = 1 to 6.

**Euler's φ** also comes from it: φ(60) = 60 × 1/2 × 2/3 × 4/5 = **16**.

### Mathematical induction

**Start here.** Think of dominoes. The first one falls, and each one knocks over the next. So all of them fall.

```mermaid
flowchart LR
  B["Base: P(1) is true"] --> K["Assume P(k)"]
  K --> N["Prove P(k + 1)"]
  N --> A["P(n) for all n ≥ 1"]
```

**Worked example.** Show that 1 + 3 + … + (2n − 1) = n².

1. Base: 1 = 1².
2. Assume the sum of the first k is k².
3. Add the next odd number: k² + (2k + 1) = (k + 1)². Done.

**Strong induction** assumes P(1), …, P(k) together. Use it when a case depends on earlier ones, as in "every n ≥ 2 has a prime factor". Ordinary induction, strong induction and the well-ordering principle are equivalent.

**Trap.** Without the base case a false claim can be "proved": if n = n + 1 is assumed for k, it follows for k + 1.

### Recurrences and generating functions

**Linear recurrence.** For aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1, a₁ = 4, solve r² − 5r + 6 = 0. The roots are 2 and 3. So aₙ = A·2ⁿ + B·3ⁿ with A + B = 1 and 2A + 3B = 4. This gives A = −1, B = 2: **aₙ = 2·3ⁿ − 2ⁿ**.

With a double root r, use (A + Bn)rⁿ. **Generating function:** 1/(1 − x) = 1 + x + x² + …

## Recall

**How many 3-digit even numbers can be made from 1, 2, 3, 4, 5 without repeating a digit?**

**24**. Two choices for the last digit, then 4 × 3.

---

**How many cards must be drawn from a pack of 52 to be sure of 4 of the same suit?**

**13**. 4 × 3 + 1.

---

**How many numbers from 1 to 100 are divisible by 2 or 5?**

**60**. 50 + 20 − 10.
