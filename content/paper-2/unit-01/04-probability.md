# Probability

How likely something is, and Bayes’ theorem for updating a guess after new facts

## Start

### The idea in one minute

A weather app says 70% chance of rain. It does not know the future. It says that on 100 days like this, about 70 were rainy.

### Words you need first

| Word | Meaning |
|---|---|
| **Experiment** | an action with an uncertain result |
| **Sample space** | all possible results |
| **Event** | the results we care about |
| **Independent** | one does not change the other |
| **Conditional** | given that something is known |

### The whole picture

```mermaid
flowchart LR
N0["Belief before"]
N1["New evidence"]
N2["Belief after"]
N0 --> N1
N1 --> N2
```

### Probability: the basics

Favourable results divided by all equally likely results. It lies between 0 (never) and 1 (sure).

**Example:** Even number on a die: 3/6 = 1/2.

**Advantages**

- Turns uncertainty into a number

**Disadvantages and limits**

- Needs good data or fair assumptions

**Where it is used**

- Insurance, games, networks, machine learning

### Addition and complement rules

P(A or B) = P(A) + P(B) − P(A and B). P(not A) = 1 − P(A).

**Example:** At least one head in 3 tosses: 1 − 1/8 = 7/8.

**Where it is used**

- **"At least one" questions:** use 1 − none

> **Common mistake:** For "at least one", the complement is nearly always quicker.

### Conditional probability

The chance of A when you already know B: P(A∣B) = P(A and B)/P(B). Knowing B makes the sample space smaller.

**Example:** Die shows an even number. Chance that it is 2: 1/3, not 1/6.

**Where it is used**

- Medical tests, spam filters, weather

### Independent events

Events are independent if P(A and B) = P(A) × P(B).

**Advantages**

- Simple multiplication

**Disadvantages and limits**

- Often assumed when it is not true

> **Common mistake:** Independent is not the same as mutually exclusive. Exclusive events cannot happen together, so one strongly affects the other.

### Bayes' theorem: the basics

It turns a probability round. We know how often sick people test positive; Bayes tells how likely a positive person is to be sick.

**Example:** 1 in 100 is sick. The test finds 90% of the sick and wrongly marks 9% of the healthy. Of 10,000 people, 90 sick and 891 healthy test positive. So P(sick∣positive) = 90/981, about 9%.

**Advantages**

- Improves a belief as evidence arrives

**Disadvantages and limits**

- Needs the starting probability (the prior)

**Where it is used**

- Spam filters, medical tests, AI

### Random variables and expectation

A random variable gives a number to each result. The expected value is the long-run average.

**Example:** One die: (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5.

**Where it is used**

- Average running time of algorithms, risk

## Lesson

### First walk-through

**Probability** measures how likely something is, from 0 (impossible) to 1 (certain). When all outcomes are equally likely, it is favourable outcomes ÷ total outcomes.

- Rolling an even number on a die: 3 of 6, so 1/2.
- **Either event:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- **Independent events** do not affect each other: P(A ∩ B) = P(A) × P(B). Two coin tosses are independent.
- **Conditional probability** P(A | B) means "the chance of A, given that B has happened". It is P(A ∩ B) / P(B).

**Bayes' theorem** turns the question around: P(A | B) = P(B | A) × P(A) / P(B). We use it to find a likely cause after seeing a result.

**Worked example.** Machine X makes 60% of bulbs and 2% of its bulbs are bad. Machine Y makes 40% and 5% are bad. A bulb is bad. What is the chance it came from Y? Bad from X: 0.6 × 0.02 = 0.012. Bad from Y: 0.4 × 0.05 = 0.020. Total bad: 0.032. Answer: 0.020 / 0.032 = 0.625.

**Expected value** is the long-run average: multiply each value by its probability and add. For one die it is 3.5.

**Exam tip.** In a Bayes question, first write the "bad" part from every source. The answer is one part divided by the total of all the parts.

**Quick check.** Two coins are tossed. What is the chance of at least one head?

<details>
<summary>Show the answer</summary>

1 − P(no head) = 1 − 1/4 = 3/4.

</details>

### Sample space and events

The **sample space** is the list of all outcomes. An **event** is the part you care about.

```mermaid
flowchart TD
  N0["Experiment: roll a die"] --> N1
  N1["Sample space: 1 to 6"] --> N2
  N2["Event: even = 2, 4, 6"] --> N3
  N3["Probability = 3/6"]
```

Two dice give 6 × 6 = 36 outcomes. "The sum is 7" has 6 of them: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). So P = 6/36 = 1/6.

**Complement:** P(not A) = 1 − P(A). It is often the quick way for "at least one".

**Worked example.** Roll a die 4 times. P(at least one 6) = 1 − (5/6)⁴ = 1 − 625/1296 ≈ 0.518.

### Mutually exclusive and independent are different

**Mutually exclusive:** both cannot happen together (a coin cannot be head and tail). P(A ∩ B) = 0. **Independent:** one tells you nothing about the other. P(A ∩ B) = P(A)P(B).

If two events can each happen (probability above 0), they cannot be both exclusive and independent. If one happened, you would know that the other did not.

### Conditional probability with a picture

"Given B" means: throw away everything outside B, and count inside B only.

**Worked example.** A family has two children, and boys and girls are equally likely. Outcomes: BB, BG, GB, GG. Given at least one boy, what is the chance of two boys? Keep BB, BG, GB. The answer is **1/3**, not 1/2.

### Bayes' theorem with a tree

```mermaid
flowchart LR
  S[Person] -->|0.01 ill| I[Ill]
  S -->|0.99 well| W[Well]
  I -->|0.9| P1[Test positive: 0.009]
  W -->|0.05| P2[Test positive: 0.0495]
```

Positive tests in total: 0.009 + 0.0495 = 0.0585. P(ill given positive) = 0.009/0.0585 ≈ **0.154**. Even with a good test, most positives here are well, because the illness is rare.

### Bayes with rare causes, worked

**Worked example.** A cold causes a cough 80% of the time. 5% of people have a cold and 10% have a cough. P(cold given cough) = 0.8 × 0.05/0.1 = **0.4**.

**Drawing without putting back:** = 5 red and 3 blue balls, take 2. Same colour: (C(5,2) + C(3,2))/C(8,2) = (10 + 3)/28 = **13/28**.

**Three coins, one or two heads:** 3 + 3 = 6 of 8: 3/4.

### Random variables and common distributions

A **random variable** is a number that depends on chance.

```mermaid
flowchart LR
  R["Distributions"] --> N0["Binomial: successes in n tries"]
  R --> N1["Poisson: arrivals in a time"]
  R --> N2["Geometric: tries until the first success"]
  R --> N3["Normal: bell shape"]
```

- **Expected value** E(X) = sum of value × probability. **Variance** = E(X²) − (E(X))². It shows the spread.
- **Binomial:** n tries, each succeeding with chance p. P(k successes) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ. Mean np, variance np(1 − p).
- **Poisson:** rare events in a fixed time, such as calls per minute. Mean = variance = λ.
- **Normal:** the bell curve. About 68% lies within one standard deviation and 95% within two.

**Worked example.** 5 fair coins, exactly 2 heads: C(5,2)/2⁵ = 10/32 = 0.3125.

### Waiting lines: Poisson arrivals and Little's law

If events come at an average rate, the chance of exactly k in a period with mean λ is e^(−λ) λᵏ/k!. The chance of **none** is e^(−λ).

**Worked example.** 30 customers an hour on average. In 40 minutes the mean is 20. P(none) = e^(−20).

**Little's law:** average number in the system L = arrival rate λ × average time W.

**Worked example.** 10 customers arrive a minute and 40 are inside on average: each stays 40/10 = **4 minutes**.

In a simple one-server queue (M/M/1) with arrival rate λ and service rate μ: use ρ = λ/μ, average number in the system = ρ/(1 − ρ), average time = 1/(μ − λ).

**Worked example.** λ = 8, μ = 10 an hour: ρ = 0.8, 4 customers on average, 0.5 hour each.

### A probability from a formula

If p(i) is given by a rule, add p over the values you want. First check that all of them add up to 1.

**Worked example.** p(i) = (5 − i)/15 for i = 0 to 4: 5/15, 4/15, 3/15, 2/15, 1/15, total 1. P(even) = p(0) + p(2) + p(4) = 9/15 = **0.6**.

## Examples

### Dice, coins and balls

Probability = good results ÷ all results, when all results are equally likely.

**1.** Two dice are thrown. What is the probability that the sum is 8?

<details><summary>Show the working</summary>

- Good results: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2)
- 5 out of 36 = **5/36**

</details>

**2.** Two dice are thrown. What is the probability that the sum is 11?

<details><summary>Show the working</summary>

- Good results: (5, 6), (6, 5)
- 2 out of 36 = **1/18**

</details>

**3.** A bag has 4 red and 6 blue balls. Two are taken out without putting any back. What is the probability of both red?

<details><summary>Show the working</summary>

- 4/10 × 3/9
- **2/15**

</details>

**4.** A bag has 7 red and 2 blue balls. Two are taken out without putting any back. What is the probability of both red?

<details><summary>Show the working</summary>

- 7/9 × 6/8
- **7/12**

</details>

**5.** Two dice are thrown. What is the probability that the sum is 7?

<details><summary>Show the working</summary>

- Good results: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)
- 6 out of 36 = **1/6**

</details>

**6.** Two dice are thrown. What is the probability that the sum is 2?

<details><summary>Show the working</summary>

- Good results: (1, 1)
- 1 out of 36 = **1/36**

</details>

**7.** Two dice are thrown. What is the probability that the sum is at least 10?

<details><summary>Show the working</summary>

- Sums 10 to 12 can happen in 3 + 2 + 1 = 6 ways.
- 6 out of 36 = **1/6**

</details>

**8.** A bag has 5 red and 2 blue balls. Two are taken out without putting any back. What is the probability of one of each colour?

<details><summary>Show the working</summary>

- Red then blue, or blue then red: 2 × 5/7 × 2/6
- **10/21**

</details>

**9.** A fair coin is thrown 5 times. What is the probability of at least one head?

<details><summary>Show the working</summary>

- The opposite is "no head": 1/32
- 1 − 1/32 = **31/32**

</details>

**10.** Two dice are thrown. What is the probability that the sum is at least 11?

<details><summary>Show the working</summary>

- Sums 11 to 12 can happen in 2 + 1 = 3 ways.
- 3 out of 36 = **1/12**

</details>

**11.** A fair coin is thrown 3 times. What is the probability of at least one head?

<details><summary>Show the working</summary>

- The opposite is "no head": 1/8
- 1 − 1/8 = **7/8**

</details>

**12.** A fair coin is thrown 4 times. What is the probability of at least one head?

<details><summary>Show the working</summary>

- The opposite is "no head": 1/16
- 1 − 1/16 = **15/16**

</details>

**13.** A fair coin is thrown 6 times. What is the probability of exactly 3 heads?

<details><summary>Show the working</summary>

- C(6, 3) = 20 good results out of 2⁶ = 64
- **5/16**

</details>

**14.** Two dice are thrown. What is the probability that the sum is at least 8?

<details><summary>Show the working</summary>

- Sums 8 to 12 can happen in 5 + 4 + 3 + 2 + 1 = 15 ways.
- 15 out of 36 = **5/12**

</details>

**15.** A fair coin is thrown 6 times. What is the probability of at least one head?

<details><summary>Show the working</summary>

- The opposite is "no head": 1/64
- 1 − 1/64 = **63/64**

</details>

**16.** A fair coin is thrown 5 times. What is the probability of exactly 2 heads?

<details><summary>Show the working</summary>

- C(5, 2) = 10 good results out of 2⁵ = 32
- **5/16**

</details>

**17.** Two dice are thrown. What is the probability that the sum is 6?

<details><summary>Show the working</summary>

- Good results: (1, 5), (2, 4), (3, 3), (4, 2), (5, 1)
- 5 out of 36 = **5/36**

</details>

**18.** A bag has 4 red and 4 blue balls. Two are taken out without putting any back. What is the probability of both red?

<details><summary>Show the working</summary>

- 4/8 × 3/7
- **3/14**

</details>

**19.** A bag has 4 red and 2 blue balls. Two are taken out without putting any back. What is the probability of one of each colour?

<details><summary>Show the working</summary>

- Red then blue, or blue then red: 2 × 4/6 × 2/5
- **8/15**

</details>

**20.** A bag has 3 red and 3 blue balls. Two are taken out without putting any back. What is the probability of both red?

<details><summary>Show the working</summary>

- 3/6 × 2/5
- **1/5**

</details>

### Bayes’ theorem with counting

Imagine 10,000 things and count. It is the same as the formula and much easier.

**1.** 5% of notes are fake. A checker flags 80% of the fake ones, and also flags 20% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 500 fake, 9,500 good.
- Flagged: 400 fake and 1,900 good.
- 400 ÷ (400 + 1,900) = **0.174**

</details>

**2.** 10% of notes are fake. A checker flags 95% of the fake ones, and also flags 10% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 1,000 fake, 9,000 good.
- Flagged: 950 fake and 900 good.
- 950 ÷ (950 + 900) = **0.514**

</details>

**3.** 10% of emails are spam. A checker flags 98% of the spam ones, and also flags 2% of the good ones by mistake. An email is flagged. What is the probability that it is really spam?

<details><summary>Show the working</summary>

- Imagine 10,000 emails: 1,000 spam, 9,000 good.
- Flagged: 980 spam and 180 good.
- 980 ÷ (980 + 180) = **0.845**

</details>

**4.** 30% of parts are faulty. A checker flags 80% of the faulty ones, and also flags 2% of the good ones by mistake. A part is flagged. What is the probability that it is really faulty?

<details><summary>Show the working</summary>

- Imagine 10,000 parts: 3,000 faulty, 7,000 good.
- Flagged: 2,400 faulty and 140 good.
- 2,400 ÷ (2,400 + 140) = **0.945**

</details>

**5.** 5% of emails are spam. A checker flags 98% of the spam ones, and also flags 2% of the good ones by mistake. An email is flagged. What is the probability that it is really spam?

<details><summary>Show the working</summary>

- Imagine 10,000 emails: 500 spam, 9,500 good.
- Flagged: 490 spam and 190 good.
- 490 ÷ (490 + 190) = **0.721**

</details>

**6.** 20% of parts are faulty. A checker flags 98% of the faulty ones, and also flags 5% of the good ones by mistake. A part is flagged. What is the probability that it is really faulty?

<details><summary>Show the working</summary>

- Imagine 10,000 parts: 2,000 faulty, 8,000 good.
- Flagged: 1,960 faulty and 400 good.
- 1,960 ÷ (1,960 + 400) = **0.831**

</details>

**7.** 20% of parts are faulty. A checker flags 95% of the faulty ones, and also flags 20% of the good ones by mistake. A part is flagged. What is the probability that it is really faulty?

<details><summary>Show the working</summary>

- Imagine 10,000 parts: 2,000 faulty, 8,000 good.
- Flagged: 1,900 faulty and 1,600 good.
- 1,900 ÷ (1,900 + 1,600) = **0.543**

</details>

**8.** 1% of notes are fake. A checker flags 95% of the fake ones, and also flags 10% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 100 fake, 9,900 good.
- Flagged: 95 fake and 990 good.
- 95 ÷ (95 + 990) = **0.088**

</details>

**9.** 5% of notes are fake. A checker flags 90% of the fake ones, and also flags 5% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 500 fake, 9,500 good.
- Flagged: 450 fake and 475 good.
- 450 ÷ (450 + 475) = **0.486**

</details>

**10.** 1% of parts are faulty. A checker flags 90% of the faulty ones, and also flags 10% of the good ones by mistake. A part is flagged. What is the probability that it is really faulty?

<details><summary>Show the working</summary>

- Imagine 10,000 parts: 100 faulty, 9,900 good.
- Flagged: 90 faulty and 990 good.
- 90 ÷ (90 + 990) = **0.083**

</details>

**11.** 5% of parts are faulty. A checker flags 98% of the faulty ones, and also flags 10% of the good ones by mistake. A part is flagged. What is the probability that it is really faulty?

<details><summary>Show the working</summary>

- Imagine 10,000 parts: 500 faulty, 9,500 good.
- Flagged: 490 faulty and 950 good.
- 490 ÷ (490 + 950) = **0.34**

</details>

**12.** 30% of parts are faulty. A checker flags 90% of the faulty ones, and also flags 10% of the good ones by mistake. A part is flagged. What is the probability that it is really faulty?

<details><summary>Show the working</summary>

- Imagine 10,000 parts: 3,000 faulty, 7,000 good.
- Flagged: 2,700 faulty and 700 good.
- 2,700 ÷ (2,700 + 700) = **0.794**

</details>

**13.** 10% of notes are fake. A checker flags 80% of the fake ones, and also flags 20% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 1,000 fake, 9,000 good.
- Flagged: 800 fake and 1,800 good.
- 800 ÷ (800 + 1,800) = **0.308**

</details>

**14.** 5% of notes are fake. A checker flags 95% of the fake ones, and also flags 5% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 500 fake, 9,500 good.
- Flagged: 475 fake and 475 good.
- 475 ÷ (475 + 475) = **0.5**

</details>

**15.** 5% of emails are spam. A checker flags 95% of the spam ones, and also flags 2% of the good ones by mistake. An email is flagged. What is the probability that it is really spam?

<details><summary>Show the working</summary>

- Imagine 10,000 emails: 500 spam, 9,500 good.
- Flagged: 475 spam and 190 good.
- 475 ÷ (475 + 190) = **0.714**

</details>

**16.** 5% of notes are fake. A checker flags 98% of the fake ones, and also flags 10% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 500 fake, 9,500 good.
- Flagged: 490 fake and 950 good.
- 490 ÷ (490 + 950) = **0.34**

</details>

**17.** 20% of notes are fake. A checker flags 90% of the fake ones, and also flags 2% of the good ones by mistake. A note is flagged. What is the probability that it is really fake?

<details><summary>Show the working</summary>

- Imagine 10,000 notes: 2,000 fake, 8,000 good.
- Flagged: 1,800 fake and 160 good.
- 1,800 ÷ (1,800 + 160) = **0.918**

</details>

**18.** 40% of emails are spam. A checker flags 90% of the spam ones, and also flags 20% of the good ones by mistake. An email is flagged. What is the probability that it is really spam?

<details><summary>Show the working</summary>

- Imagine 10,000 emails: 4,000 spam, 6,000 good.
- Flagged: 3,600 spam and 1,200 good.
- 3,600 ÷ (3,600 + 1,200) = **0.75**

</details>

**19.** 5% of parts are faulty. A checker flags 90% of the faulty ones, and also flags 20% of the good ones by mistake. A part is flagged. What is the probability that it is really faulty?

<details><summary>Show the working</summary>

- Imagine 10,000 parts: 500 faulty, 9,500 good.
- Flagged: 450 faulty and 1,900 good.
- 450 ÷ (450 + 1,900) = **0.191**

</details>

**20.** 2% of emails are spam. A checker flags 80% of the spam ones, and also flags 2% of the good ones by mistake. An email is flagged. What is the probability that it is really spam?

<details><summary>Show the working</summary>

- Imagine 10,000 emails: 200 spam, 9,800 good.
- Flagged: 160 spam and 196 good.
- 160 ÷ (160 + 196) = **0.449**

</details>

## Remember

### Probability

**Start here.** With equally likely outcomes, P = favourable ÷ total.

| Rule | Form |
|---|---|
| Complement | P(not A) = 1 − P(A) |
| Addition | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| Conditional | P(A given B) = P(A ∩ B)/P(B) |
| Independent | P(A ∩ B) = P(A)·P(B) |
| Mutually exclusive | P(A ∩ B) = 0 |

**Trap.** Mutually exclusive events with non-zero probability are **never** independent. If one occurs, the other cannot.

**Worked example.** Two dice. P(sum 7) = 6/36 = **1/6**. P(sum 7 given that the first is 4) is also 1/6, so these two events are independent.

| Distribution | Use | Mean | Variance |
|---|---|---|---|
| Binomial (n, p) | Successes in n trials | np | np(1 − p) |
| Geometric (p) | Trials up to the first success | 1/p | (1 − p)/p² |
| Poisson (λ) | Rare events in an interval | λ | λ |

**Linearity:** E(X + Y) = E(X) + E(Y), even if X and Y are **dependent**. If n people take hats at random, the expected number of correct hats is n × 1/n = 1.

### Bayes' theorem

**Start here.** You know how often a cause gives a result. Bayes turns it round: you saw the result, so how likely is the cause?

> P(cause given result) = P(result given cause) × P(cause) ÷ P(result)

**Worked example.** 1% of code changes have a serious bug. A scanner flags 90% of the bad changes and 5% of the good ones. A change is flagged. How likely is a bug? Take 10,000 changes:

```mermaid
flowchart LR
  A[10,000 changes] --> B[100 bad]
  A --> G[9,900 good]
  B --> BF[90 flagged]
  B --> BN[10 missed]
  G --> GF[495 flagged]
  G --> GN[9,405 clear]
```

P = 90/(90 + 495) = **0.154**, or about 15%. The bug is rare, so most flags are false. Ignoring this is the *base rate fallacy*.

## Recall

**Box A has 3 red and 1 blue ball. Box B has 1 red and 3 blue. A box is picked at random and a red ball is drawn. Find P(box A).**

**3/4**. (3/4)/(3/4 + 1/4); the halves cancel.
