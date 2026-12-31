# Performance analysis

How time grows with input: big O, omega, theta, recurrences, master theorem

## Start

### The idea in one minute

To find a name in a telephone book of 1,000 pages you could turn every page, or open the middle and halve the rest each time: about 10 looks. The method matters more than the speed of your hands.

### Words you need first

| Word | Meaning |
|---|---|
| **Algorithm** | clear steps to solve a problem |
| **n** | the size of the input |
| **O** | grows at most like |
| **Ω** | grows at least like |
| **Θ** | grows exactly like |
| **Recurrence** | a formula that uses itself |

### The whole picture

```mermaid
flowchart LR
N0["1"]
N1["log n"]
N2["n"]
N3["n log n"]
N4["n²"]
N5["n³"]
N6["2ⁿ"]
N7["n!"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
N5 --> N6
N6 --> N7
```

### Time complexity

Not seconds, but how the number of steps grows with n.

**Example:** n = 1000: log n is about 10, n² is 1,000,000.

**Advantages**

- Independent of the computer

**Disadvantages and limits**

- **Hides constants:** for small n a "worse" method may win

### Space complexity

Extra memory needed as n grows.

**Where it is used**

- Phones and small devices; you can often trade memory for time

### Best, average and worst case

The same algorithm may be lucky or unlucky.

**Example:** Linear search: 1 look at best, n at worst, about n/2 on average.

**Where it is used**

- Worst case for safety systems, average for daily programs

> **Common mistake:** Big O is not the same as worst case. O is an upper limit for whichever case you study.

### Asymptotic notation: the basics

Keep the fastest-growing part and drop constant factors.

**Example:** 3n² + 10n + 7 is Θ(n²).

**Advantages**

- Compare methods without a computer

**Disadvantages and limits**

- Says nothing about constant factors

### Reading loops: the basics

One loop: n. A loop in a loop: n². Halving each time: log n.

**Where it is used**

- Estimating your own program in seconds

### Recurrence relations

The time of a recursive method written by itself.

**Main points**

- **Substitution:** guess and prove
- **Recursion tree:** add the levels
- **Master theorem:** compare n^(log_b a) with f(n)

**Example:** Merge sort: T(n) = 2T(n/2) + n, which gives n log n.

**Disadvantages and limits**

- The simple master theorem does not cover every recurrence

## Lesson

### First walk-through

We compare methods by how the work **grows** as the input grows, not by seconds on one machine.

```mermaid
flowchart TD
  N0["O(1)"] --> N1
  N1["O(log n)"] --> N2
  N2["O(n)"] --> N3
  N3["O(n log n)"] --> N4
  N4["O(n²)"] --> N5
  N5["O(2ⁿ)"] --> N6
  N6["O(n!)"]
```

- **Big O (O):** an upper limit; grows no faster than this.
- **Omega (Ω):** a lower limit; grows at least this fast.
- **Theta (Θ):** both, so the exact growth.

**From fast to slow:** 1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n! &lt; nⁿ.

**How to count:** one simple step is O(1). A loop to n is O(n). A loop inside a loop is O(n²). Halving each time is O(log n). Keep the biggest part and drop constants: 3n² + 5n + 2 is O(n²).

**Worked example.** for (i = 1; i &lt; n; i = i \* 2) takes values 1, 2, 4, 8 …, so it runs about log₂ n times: O(log n).

**Recurrence:** a formula for methods that call themselves.

**Master theorem** for T(n) = a T(n/b) + f(n). Compare f(n) with n^(log_b a):

- f is smaller: T = Θ(n^(log_b a)).
- They are equal: T = Θ(n^(log_b a) × log n).
- f is larger (and well behaved): T = Θ(f(n)).

**Worked example.** Merge sort: T(n) = 2T(n/2) + n. n^(log₂2) = n, equal, so Θ(n log n).

**Worked example.** Binary search: T(n) = T(n/2) + 1. n⁰ = 1, equal, so Θ(log n).

**Worked example.** T(n) = 4T(n/2) + n. n^(log₂4) = n², which is larger than n, so Θ(n²).

**Best, average and worst case** describe different inputs. **Amortized** cost is the average over many steps.

**Exam tip.** T(n) = T(n − 1) + n gives Θ(n²). T(n) = 2T(n − 1) + 1 gives Θ(2ⁿ).

**Quick check.** Which grows faster, n log n or n²?

<details>
<summary>Show the answer</summary>

n².

</details>

### Time and space complexity

**Time complexity** counts steps as the input grows. **Space complexity** counts extra memory.

```text
total = 0                    1 time
for i in 1..n:               n times
    for j in 1..n:           n × n times
        total = total + 1
```

Time O(n²), extra space O(1). Recursion uses stack space: a depth of n means O(n) space.

### Reading loops, a small table

| Loop | Runs | Order |
|---|---|---|
| i = i + 1 up to n | n | O(n) |
| i = i + 2 up to n | n/2 | O(n) |
| i = i × 2 up to n | log₂ n | O(log n) |
| j up to i, inside i up to n | n(n + 1)/2 | O(n²) |
| j = j × 2 inside i up to n | n log n | O(n log n) |
| while i × i ≤ n | √n | O(√n) |

### Largest input in a given time

**Worked example.** One step takes 1 µs and we have 1 second = 10⁶ steps.

| Steps needed | Largest n |
|---|---|
| n | 1,000,000 |
| n² | 1000 |
| n³ | 100 |
| 2ⁿ | 19 |
| n! | 9 |

**Tower of Hanoi:** T(n) = 2T(n − 1) + 1 = 2ⁿ − 1 moves. Example: 5 discs: 31.

**From quick to slow:** binary search, heap sort, adding two n × n matrices, Hanoi.

### Little-o and little-omega

- f = **O**(g): f grows no faster than g (like ≤).
- f = **Ω**(g): at least as fast (like ≥).
- f = **Θ**(g): the same rate (like =).
- f = **o**(g): strictly slower (like &lt;).
- f = **ω**(g): strictly faster (like >).

**Worked example.** log(n!) = Θ(n log n). 2ⁿ⁺¹ = O(2ⁿ), but 2²ⁿ is not O(2ⁿ).

### Solving recurrences three ways

**Substitution (unrolling):** T(n) = T(n − 1) + n = T(n − 2) + (n − 1) + n = … = 1 + 2 + … + n = n(n + 1)/2, so Θ(n²).

**Recursion tree** for T(n) = 2T(n/2) + n: each level costs n, and there are log₂ n + 1 levels, so Θ(n log n).

**Master theorem:** compare f(n) with n^(log_b a).

| T(n) | n^(log_b a) | Answer |
|---|---|---|
| 8T(n/2) + n² | n³ | Θ(n³) |
| 7T(n/2) + n² | n^2.81 | Θ(n^2.81), Strassen |
| 2T(n/2) + n² | n | Θ(n²) |
| 3T(n/4) + n log n | n^0.79 | Θ(n log n) |
| T(2n/3) + 1 | 1 | Θ(log n) |

**When it does not apply directly:** 2T(n/2) + n/log n, because the difference is not a power of n.

**Worked example.** T(n) = 2T(√n) + log n. Put n = 2ᵐ: S(m) = 2S(m/2) + m = Θ(m log m). So T(n) = Θ(log n × log log n).

### When the master theorem has a log below

T(n) = 2T(n/2) + n/log n. Each level costs n/log(n/2ⁱ). The sum over the levels is n × (1 + 1/2 + 1/3 + …) = **Θ(n log log n)**.

**Extended rule** for T(n) = aT(n/b) + n^(log_b a) × (log n)^k:

| k | Answer |
|---|---|
| k > −1 | n^(log_b a) (log n)^(k + 1) |
| k = −1 | n^(log_b a) log log n |
| k &lt; −1 | n^(log_b a) |

**Worked example.** T(m) = T(3m/4) + 1: a = 1, so m⁰ = 1, k = 0: **Θ(log m)**.

### Amortised analysis

A list doubles its space when full. Most insertions cost 1, but some cost n for copying. For n insertions the copying costs 1 + 2 + 4 + … &lt; 2n, so the total is below 3n and the **average is O(1)**. Methods: **aggregate**, **accounting** (save a little each time) and **potential**.

## Examples

### Time of a loop

Count how many times the inside runs. Loops inside each other multiply. Loops one after another add.

**1.** What is the time of this code? `for (i = 0; i < n; i++) x++;`

<details><summary>Show the working</summary>

- It runs n times.
- **Θ(n)**

</details>

**2.** What is the time of this code? `for (i = 0; i < n; i += 2) x++;`

<details><summary>Show the working</summary>

- It runs n/2 times; a constant does not matter.
- **Θ(n)**

</details>

**3.** What is the time of this code? `for (i = 1; i < n; i *= 2) x++;`

<details><summary>Show the working</summary>

- Count: i = 1, 2, 4, 8, ….
- **Θ(log n)**

</details>

**4.** What is the time of this code? `for (i = n; i > 0; i /= 3) x++;`

<details><summary>Show the working</summary>

- Count: n is divided by 3 each time.
- **Θ(log n)**

</details>

**5.** What is the time of this code? `for (i = 0; i < n; i++) for (j = 0; j < n; j++) x++;`

<details><summary>Show the working</summary>

- Count: n × n.
- **Θ(n²)**

</details>

**6.** What is the time of this code? `for (i = 0; i < n; i++) for (j = 0; j < i; j++) x++;`

<details><summary>Show the working</summary>

- Count: 0 + 1 + … + (n − 1) = n(n − 1)/2.
- **Θ(n²)**

</details>

**7.** What is the time of this code? `for (i = 0; i < n; i++) for (j = 1; j < n; j *= 2) x++;`

<details><summary>Show the working</summary>

- It runs n times log n.
- **Θ(n log n)**

</details>

**8.** What is the time of this code? `for (i = 1; i < n; i *= 2) for (j = 0; j < i; j++) x++;`

<details><summary>Show the working</summary>

- Count: 1 + 2 + 4 + … is less than 2n.
- **Θ(n)**

</details>

**9.** What is the time of this code? `for (i = 1; i * i <= n; i++) x++;`

<details><summary>Show the working</summary>

- Count: stops when i passes √n.
- **Θ(√n)**

</details>

**10.** What is the time of this code? `for (i = 0; i < n; i++) x++; for (j = 0; j < n; j++) x++;`

<details><summary>Show the working</summary>

- Count: n + n = 2n; loops one after another are added.
- **Θ(n)**

</details>

**11.** What is the time of this code? `for (i = 0; i < 100; i++) x++;`

<details><summary>Show the working</summary>

- Count: always 100, whatever n is.
- **Θ(1)**

</details>

**12.** What is the time of this code? `for (i = 0; i < n; i++) for (j = 0; j < 100; j++) x++;`

<details><summary>Show the working</summary>

- Count: 100n.
- **Θ(n)**

</details>

**13.** What is the time of this code? `for (i = 0; i < n; i++) for (j = i; j < n; j++) for (k = 0; k < n; k++) x++;`

<details><summary>Show the working</summary>

- Count: about n²/2 pairs, each with n steps.
- **Θ(n³)**

</details>

**14.** What is the time of this code? `for (i = 2; i < n; i = i * i) x++;`

<details><summary>Show the working</summary>

- Count: i = 2, 4, 16, 256, …; the power doubles.
- **Θ(log log n)**

</details>

**15.** What is the time of this code? `for (i = 1; i <= n; i++) for (j = 1; j <= n; j += i) x++;`

<details><summary>Show the working</summary>

- Count: n/1 + n/2 + n/3 + … = n × (1 + 1/2 + 1/3 + …).
- **Θ(n log n)**

</details>

**16.** What is the time of this code? `for (i = 0; i < n; i++) for (j = 0; j < i * i; j++) x++;`

<details><summary>Show the working</summary>

- Count: 0² + 1² + 2² + … is about n³/3.
- **Θ(n³)**

</details>

**17.** What is the time of this code? `for (i = 1; i < n; i *= 2) for (j = 1; j < n; j *= 2) x++;`

<details><summary>Show the working</summary>

- Count: log n × log n.
- **Θ((log n)²)**

</details>

**18.** What is the time of this code? `for (i = n; i > 1; i /= 2) for (j = 0; j < n; j++) x++;`

<details><summary>Show the working</summary>

- Count: log n rounds of n steps.
- **Θ(n log n)**

</details>

**19.** What is the time of this code? `for (i = 0; i * i < n; i++) for (j = 0; j < n; j++) x++;`

<details><summary>Show the working</summary>

- Count: √n rounds of n steps.
- **Θ(n√n)**

</details>

**20.** What is the time of this code? `for (i = n; i > 0; i /= 2) for (j = 0; j < i; j++) x++;`

<details><summary>Show the working</summary>

- Count: n + n/2 + n/4 + … is less than 2n.
- **Θ(n)**

</details>

### Master theorem

Compare f(n) with n raised to the power log a to the base b. The one that grows faster wins. If they are equal, multiply by log n.

**1.** Solve T(n) = 5T(n/2) + n.

<details><summary>Show the working</summary>

- a = 5, b = 2, so log₂ 5 = 2.32
- n to the power log₂ 5 ≈ 2.32 grows faster than n (case 1).
- **Θ(n^(log₂ 5))**

</details>

**2.** Solve T(n) = 2T(n/3) + n.

<details><summary>Show the working</summary>

- a = 2, b = 3, so log₃ 2 = 0.63
- n grows faster (case 3). The extra condition also holds: a ÷ b¹ is less than 1.
- **Θ(n)**

</details>

**3.** Solve T(n) = 7T(n/4) + n.

<details><summary>Show the working</summary>

- a = 7, b = 4, so log₄ 7 = 1.40
- n to the power log₄ 7 ≈ 1.40 grows faster than n (case 1).
- **Θ(n^(log₄ 7))**

</details>

**4.** Solve T(n) = 7T(n/3) + 1.

<details><summary>Show the working</summary>

- a = 7, b = 3, so log₃ 7 = 1.77
- n to the power log₃ 7 ≈ 1.77 grows faster than 1 (case 1).
- **Θ(n^(log₃ 7))**

</details>

**5.** Solve T(n) = 9T(n/2) + 1.

<details><summary>Show the working</summary>

- a = 9, b = 2, so log₂ 9 = 3.17
- n to the power log₂ 9 ≈ 3.17 grows faster than 1 (case 1).
- **Θ(n^(log₂ 9))**

</details>

**6.** Solve T(n) = 3T(n/2) + n³.

<details><summary>Show the working</summary>

- a = 3, b = 2, so log₂ 3 = 1.58
- n³ grows faster (case 3). The extra condition also holds: a ÷ b³ is less than 1.
- **Θ(n³)**

</details>

**7.** Solve T(n) = 16T(n/2) + n².

<details><summary>Show the working</summary>

- a = 16, b = 2, so log₂ 16 = 4
- n to the power 4 grows faster than n² (case 1).
- **Θ(n⁴)**

</details>

**8.** Solve T(n) = 2T(n/2) + n³.

<details><summary>Show the working</summary>

- a = 2, b = 2, so log₂ 2 = 1
- n³ grows faster (case 3). The extra condition also holds: a ÷ b³ is less than 1.
- **Θ(n³)**

</details>

**9.** Solve T(n) = 2T(n/4) + n³.

<details><summary>Show the working</summary>

- a = 2, b = 4, so log₄ 2 = 0.50
- n³ grows faster (case 3). The extra condition also holds: a ÷ b³ is less than 1.
- **Θ(n³)**

</details>

**10.** Solve T(n) = 7T(n/3) + n.

<details><summary>Show the working</summary>

- a = 7, b = 3, so log₃ 7 = 1.77
- n to the power log₃ 7 ≈ 1.77 grows faster than n (case 1).
- **Θ(n^(log₃ 7))**

</details>

**11.** Solve T(n) = T(n/2) + n.

<details><summary>Show the working</summary>

- a = 1, b = 2, so log₂ 1 = 0
- n grows faster (case 3). The extra condition also holds: a ÷ b¹ is less than 1.
- **Θ(n)**

</details>

**12.** Solve T(n) = 2T(n/2) + n.

<details><summary>Show the working</summary>

- a = 2, b = 2, so log₂ 2 = 1
- They are equal, so multiply by log n (case 2).
- **Θ(n log n)**

</details>

**13.** Solve T(n) = T(n/3) + n².

<details><summary>Show the working</summary>

- a = 1, b = 3, so log₃ 1 = 0
- n² grows faster (case 3). The extra condition also holds: a ÷ b² is less than 1.
- **Θ(n²)**

</details>

**14.** Solve T(n) = 8T(n/4) + n³.

<details><summary>Show the working</summary>

- a = 8, b = 4, so log₄ 8 = 1.50
- n³ grows faster (case 3). The extra condition also holds: a ÷ b³ is less than 1.
- **Θ(n³)**

</details>

**15.** Solve T(n) = 16T(n/3) + n².

<details><summary>Show the working</summary>

- a = 16, b = 3, so log₃ 16 = 2.52
- n to the power log₃ 16 ≈ 2.52 grows faster than n² (case 1).
- **Θ(n^(log₃ 16))**

</details>

**16.** Solve T(n) = 7T(n/2) + n³.

<details><summary>Show the working</summary>

- a = 7, b = 2, so log₂ 7 = 2.81
- n³ grows faster (case 3). The extra condition also holds: a ÷ b³ is less than 1.
- **Θ(n³)**

</details>

**17.** Solve T(n) = 3T(n/3) + n².

<details><summary>Show the working</summary>

- a = 3, b = 3, so log₃ 3 = 1
- n² grows faster (case 3). The extra condition also holds: a ÷ b² is less than 1.
- **Θ(n²)**

</details>

**18.** Solve T(n) = 7T(n/2) + 1.

<details><summary>Show the working</summary>

- a = 7, b = 2, so log₂ 7 = 2.81
- n to the power log₂ 7 ≈ 2.81 grows faster than 1 (case 1).
- **Θ(n^(log₂ 7))**

</details>

**19.** Solve T(n) = 3T(n/4) + n².

<details><summary>Show the working</summary>

- a = 3, b = 4, so log₄ 3 = 0.79
- n² grows faster (case 3). The extra condition also holds: a ÷ b² is less than 1.
- **Θ(n²)**

</details>

**20.** Solve T(n) = 5T(n/3) + 1.

<details><summary>Show the working</summary>

- a = 5, b = 3, so log₃ 5 = 1.46
- n to the power log₃ 5 ≈ 1.46 grows faster than 1 (case 1).
- **Θ(n^(log₃ 5))**

</details>

## Remember

### Why count steps?

**Start here.** Seconds depend on the machine. The *growth* of the number of steps does not. For large input, growth decides everything.

| n | log₂ n | n | n log₂ n | n² | 2ⁿ |
|---|---|---|---|---|---|
| 10 | 3.3 | 10 | 33 | 100 | 1,024 |
| 20 | 4.3 | 20 | 86 | 400 | about 1 million |
| 1,000 | 10 | 1,000 | about 10,000 | 1 million | has 302 digits |

- **Time complexity:** steps as a function of input size. **Space complexity:** memory, including the recursion stack.
- **Best, average and worst case** are different *inputs*. **O, Ω and Θ** are different *bounds*. You can give an O bound for the best case.

### Asymptotic notation

| Notation | Exact meaning | Think |
|---|---|---|
| f = O(g) | f(n) ≤ c·g(n) for some c > 0 and all large n | ≤ |
| f = Ω(g) | f(n) ≥ c·g(n) for some c > 0 and all large n | ≥ |
| f = Θ(g) | Both | = |
| f = o(g) | f/g → 0 | < |
| f = ω(g) | f/g → ∞ | > |

**Worked example.** Show 3n² + 5n = O(n²). For n ≥ 5, 5n ≤ n², so 3n² + 5n ≤ 4n². Take **c = 4, n₀ = 5**.

**Compare two functions** by taking the limit of f/g, or by taking logs. n^(log n) against 2ⁿ: the logs are (log n)² and n, so 2ⁿ is larger.

**Order to remember:** 1, log log n, log n, √n, n, n log n, n², n³, 2ⁿ, n!, nⁿ.

**Traps**

- log₂ n and log₁₀ n have the same order. **2ⁿ and 3ⁿ do not**, nor do 2ⁿ and 2²ⁿ.
- Not every pair can be compared: n and n^(1 + sin n).
- log(n!) = Θ(n log n), but n! is not Θ(nⁿ).

### Reading loops

| Code | Steps |
|---|---|
| `for i = 1..n` | n |
| `for (i = 1; i < n; i *= 2)` | log n |
| `for (i = 2; i < n; i = i * i)` | log log n |
| `for i = 1..n: for j = 1..i` | n(n + 1)/2 = Θ(n²) |
| `for i = 1..n: for (j = 1; j <= n; j += i)` | n(1 + 1/2 + … + 1/n) = Θ(n log n) |
| `while (s < n) { i++; s += i; }` | √n |
| `for (i = n; i > 0; i /= 2) for j = 1..i` | n + n/2 + … = Θ(n) |

### Amortised analysis

**Start here.** A monthly pass costs a lot on day 1 and nothing later. Spread over the month, each ride is cheap.

A dynamic array that doubles: n appends cost n writes plus 1 + 2 + 4 + … < 2n copies. In total less than 3n, so **O(1) amortised** each.

| Method | Idea |
|---|---|
| Aggregate | Total cost ÷ number of operations |
| Accounting | Pay extra now, use the credit later |
| Potential | Stored "energy" Φ; amortised = actual + change in Φ |

It is not the average case: no probability is involved.

### Recurrences

**Start here.** A recursive program describes its own cost with a formula that refers to itself.

Merge sort: T(n) = 2T(n/2) + n.

#### Method 1: recursion tree

```mermaid
flowchart TD
  A["n"] --> B["n/2"]
  A --> C["n/2"]
  B --> D["n/4"]
  B --> E["n/4"]
  C --> F["n/4"]
  C --> G["n/4"]
```

Every level adds up to n. There are log₂ n + 1 levels. Total: **Θ(n log n)**.

#### Method 2: substitution

Guess the answer, then prove it by induction. For T(n) = T(n − 1) + n, unfold: n + (n − 1) + … + 1 = **Θ(n²)**.

#### Method 3: master theorem

For T(n) = aT(n/b) + f(n), the leaves cost n^(log_b a). Compare them with f(n).

| Winner | Result | Example |
|---|---|---|
| Leaves, by a power of n | Θ(n^(log_b a)) | 8T(n/2) + n² = Θ(n³) |
| Tie, f = n^(log_b a) logᵏ n | Θ(f(n) log n) | 2T(n/2) + n log n = Θ(n log² n) |
| f, by a power of n (and regular) | Θ(f(n)) | 2T(n/2) + n² = Θ(n²) |

**Trap: the gap.** T(n) = 2T(n/2) + n/log n does not fit the three cases, because log n is not a power of n. The answer is Θ(n log log n).

#### Method 4: change the variable

T(n) = 2T(√n) + log n. Put n = 2ᵐ, S(m) = T(2ᵐ) = 2S(m/2) + m = Θ(m log m). So T(n) = **Θ(log n · log log n)**.

#### Common results

| Recurrence | Answer | Where |
|---|---|---|
| T(n/2) + 1 | log n | Binary search |
| T(n/2) + n | n | Quickselect, good pivots |
| T(n − 1) + 1 | n | Factorial |
| 2T(n − 1) + 1 | 2ⁿ | Hanoi, exactly 2ⁿ − 1 |
| T(n − 1) + T(n − 2) + 1 | φⁿ, φ ≈ 1.618 | Naive Fibonacci |
| 3T(n/2) + n | n^1.585 | Karatsuba multiplication |
| 7T(n/2) + n² | n^2.807 | Strassen |
| T(n/3) + T(2n/3) + n | n log n | Uneven split |
| T(n/5) + T(7n/10) + n | n | Median of medians |

**Expert note.** For the last line: 1/5 + 7/10 = 9/10 < 1, so each level costs at most 0.9 of the one above. A decreasing geometric sum is dominated by the first term. **Akra-Bazzi** covers such unequal parts in general.

## Recall

**Solve T(n) = 9T(n/3) + n.**

**Θ(n²)**. The leaves win.

---

**Solve T(n) = T(n/2) + 2ⁿ.**

**Θ(2ⁿ)**.

---

**How many times does the body run for `i = 1; while (i <= 100) i = i * 3`?**

**5**. i = 1, 3, 9, 27, 81.

---

**Which grows faster: n² or n log⁵ n?**

**n²**. A power of n beats any power of log n.
