# Group theory

Sets with one operation that follow fixed rules: groups, subgroups, cosets, homomorphism, rings, fields

## Start

### The idea in one minute

On a clock, 9 + 5 = 2. You always stay on the clock, there is a "do nothing" move of 0 hours, and every move can be undone. That is all a group is.

### Words you need first

| Word | Meaning |
|---|---|
| **Binary operation** | joins two things into one |
| **Closure** | the answer stays in the set |
| **Identity** | the element that changes nothing |
| **Inverse** | the element that undoes |
| **Order** | number of elements |

### The whole picture

```mermaid
flowchart LR
N0["Closed set"]
N1["Semigroup: add associativity"]
N2["Monoid: add identity"]
N3["Group: add inverses"]
N4["Abelian group: order does not matter"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Semigroup and monoid

A semigroup needs closure and associativity: (a·b)·c = a·(b·c). A monoid also has an identity.

**Example:** Joining strings: a monoid whose identity is the empty string. Strings cannot be un-joined, so it is not a group.

**Where it is used**

- Text processing, parallel adding of data

### Group

A monoid in which each element has an inverse.

**Main points**

- Closure
- Associative
- Identity
- Inverse

**Example:** Integers with + form a group. With × they do not, since 1/2, the inverse of 2, is not an integer.

**Advantages**

- One proof covers numbers, rotations and codes together

**Disadvantages and limits**

- The idea is abstract at first

**Where it is used**

- Cryptography, error-correcting codes, symmetry in graphics and chemistry

### Subgroup and cosets

A subgroup is a group inside a group. Adding one fixed element to it gives a coset, a shifted copy.

**Example:** In the clock group of 12, {0, 3, 6, 9} is a subgroup. {1, 4, 7, 10} is a coset.

**Where it is used**

- Error-correcting codes

> **Common mistake:** Lagrange: the size of a subgroup divides the size of the group. So a group of 10 has no subgroup of 4.

### Product and quotient

A product joins two groups in pairs. A quotient treats each coset of a normal subgroup as one element.

**Picture it:** Forget the hour and keep only the quarter: a smaller group appears.

**Where it is used**

- Building large structures from small ones; clock arithmetic

### Homomorphism, isomorphism, automorphism

A homomorphism is a map that keeps the operation: f(a·b) = f(a)·f(b). If it is also one-one and onto, it is an isomorphism: the same group with other names. An isomorphism from a group to itself is an automorphism.

**Picture it:** The same chess game played with wooden and with plastic pieces.

**Advantages**

- What is proved for one structure is true for its isomorphic copy

### Rings

A ring has two operations, + and ×. With + it is an abelian group; × is associative and spreads over +.

**Example:** Integers, polynomials, square matrices.

**Where it is used**

- Number theory, matrices, polynomials

### Integral domain and field

In an integral domain ab = 0 only if a or b is 0. In a field you can also divide by everything except 0.

**Example:** Integers: an integral domain, not a field. Rational numbers: a field. Clock arithmetic modulo a prime: a field.

**Where it is used**

- AES encryption, Reed-Solomon codes on discs

## Lesson

### First walk-through

A **group** is a set with one operation that follows four rules. Think of whole numbers with addition.

- **Closure:** adding two whole numbers gives a whole number.
- **Associative:** (a + b) + c = a + (b + c).
- **Identity:** something that changes nothing. Here it is 0.
- **Inverse:** something that undoes it. For 5 it is −5.

If order also does not matter (a + b = b + a), it is an **abelian group**. With fewer rules we get: closure and associative = **semigroup**; add an identity = **monoid**.

A **subgroup** is a smaller group inside, using the same operation. A **coset** is a subgroup shifted by one element. A **cyclic group** can be made by repeating one element, called the generator, as a clock face is made by repeating "+1 hour".

**Lagrange's theorem:** the size of a subgroup always divides the size of the group. A group of 12 cannot have a subgroup of 5.

A **homomorphism** is a map between groups that keeps the operation. If it is also one-one and onto, it is an **isomorphism**: the same group with different names.

A **ring** has addition and multiplication, like whole numbers. A **field** also lets you divide by anything except 0, like fractions.

**Worked example.** Is {0, 1, 2, 3} with addition mod 4 a group? 3 + 2 = 5, which is 1 mod 4, so it stays inside. The identity is 0. The inverse of 1 is 3 because 1 + 3 = 4 = 0. Yes, and it is cyclic with generator 1.

**Exam tip.** The generators of the integers mod n are the numbers with no common factor with n. For n = 8 they are 1, 3, 5, 7.

**Quick check.** Is the set of whole numbers with multiplication a group?

<details>
<summary>Show the answer</summary>

No. The inverse of 2 would be 1/2, which is not a whole number.

</details>

### From semigroup to group

Each step adds one rule.

```mermaid
flowchart TD
  N0["Closed: magma"] --> N1
  N1["+ associative: semigroup"] --> N2
  N2["+ identity: monoid"] --> N3
  N3["+ inverse: group"] --> N4
  N4["+ commutative: abelian group"]
```

| Structure | Closed | Associative | Identity | Inverse | Example |
|---|---|---|---|---|---|
| Groupoid (magma) | Yes | | | | Whole numbers with − |
| Semigroup | Yes | Yes | | | 1, 2, 3, … with + |
| Monoid | Yes | Yes | Yes | | 0, 1, 2, … with + |
| Group | Yes | Yes | Yes | Yes | All integers with + |

If order does not matter as well, we add the word **abelian** (or commutative).

### Reading a Cayley table

A **Cayley table** is a multiplication table for the group. This is {0, 1, 2} with addition mod 3.

| + | 0 | 1 | 2 |
|---|---|---|---|
| **0** | 0 | 1 | 2 |
| **1** | 1 | 2 | 0 |
| **2** | 2 | 0 | 1 |

Every item appears once in each row and column. The row that copies the heading belongs to the identity (0). Where you see 0, the two items are inverses: 1 and 2. The table is a mirror image across the diagonal, so the group is abelian.

The **order of an element** is how many times you combine it to reach the identity. Here 1 + 1 + 1 = 0, so 1 has order 3.

### Inverses, identity and orders

- The identity is unique, and each item has exactly one inverse.
- **Inverse of a product:** (ab)⁻¹ = b⁻¹a⁻¹. The order turns round, like taking off shoes before socks.
- **Cancellation:** ab = ac gives b = c.
- a and a⁻¹ have the same order. The order of a divides the size of the group.
- If a² = e for every a, the group is abelian.

**Worked example.** Operation a ∗ b = a + b − 3 on integers. Identity: a + e − 3 = a, so e = 3. Inverse of a: a + x − 3 = 3, so x = 6 − a.

**Permutation group Sₙ** has n! members; it is not abelian for n ≥ 3. A **cycle** (1 2 3) sends 1 → 2 → 3 → 1. A permutation is **even** or **odd** by its number of swaps; a cycle of length k needs k − 1.

### Subgroups, cosets and Lagrange's theorem

In integers mod 6, H = {0, 2, 4} is a **subgroup**: it is closed and has an identity and inverses. Shift it by 1: 1 + H = {1, 3, 5}. This is a **coset**. The two cosets have the same size and cover the whole group: 6 = 3 × 2.

That is **Lagrange's theorem**. The number of cosets is the **index** = 6/3 = 2.

**Useful results:** a group with a prime number of elements is cyclic, and its only subgroups are {identity} and itself. The converse of Lagrange is not always true.

A cyclic group of n elements has exactly one subgroup for each divisor of n. For 12 the divisors are 1, 2, 3, 4, 6, 12, so there are 6 subgroups.

### Homomorphism, isomorphism and automorphism

A **homomorphism** f keeps the operation: f(a ∗ b) = f(a) ∘ f(b). Example: f(x) = x mod 2 sends integers to {0, 1}. Even + odd = odd matches 0 + 1 = 1.

- The **kernel** is everything sent to the identity. Here it is the even numbers.
- **Isomorphism:** also one-one and onto. The two groups are the same with new names.
- **Automorphism:** an isomorphism from a group to itself. Example: x → −x on the integers.

### Normal subgroups, quotients and products

A subgroup is **normal** if its left and right cosets match. Every subgroup of an abelian group is normal. Then the cosets themselves form a group, the **quotient group** G/H. For integers mod 6 with H = {0, 2, 4}, G/H has two members: "even" and "odd".

A **direct product** G × H uses pairs and works on each part separately. Its size is |G| × |H|. ℤ₂ × ℤ₃ is cyclic because 2 and 3 share no factor. ℤ₂ × ℤ₂ is not cyclic.

### Quick facts about groups

- The inverse of xy is y⁻¹x⁻¹: the order turns round. = If x⁵ = e and y³ = e, the inverse of x²y is y²x³.
- If (xy)² = x²y² for all x and y, the group is **commutative**.
- A non-empty **finite** set inside a group that is closed under the operation is already a subgroup.
- The size of a subgroup divides the size of the group. So does the order of every element.
- A group with an even number of elements has an element a ≠ e with a ∗ a = e.
- The only idempotent (a ∗ a = a) in a group is e. In a semigroup there can be many.

### Rings, integral domains and fields

```mermaid
flowchart TD
  N0["Ring"] --> N1
  N1["Commutative ring with 1"] --> N2
  N2["Integral domain: no zero divisors"] --> N3
  N3["Field: every non-zero item has an inverse"]
```

- **Ring:** + makes an abelian group, × is associative, and × distributes over +. Integers are a ring.
- **Integral domain:** a commutative ring with 1 and no **zero divisors**. A zero divisor is a non-zero item that gives 0 when multiplied by another non-zero item. In mod 6, 2 × 3 = 0, so ℤ₆ is not one.
- **Field:** every non-zero item has a multiplicative inverse. Fractions and real numbers are fields. ℤₙ is a field only when n is prime.

**Worked example.** In ℤ₇, the inverse of 3 is 5, because 3 × 5 = 15 = 1 (mod 7).

Finite fields have pⁿ elements, with p prime. They are used in codes and in encryption such as AES.

### Subrings, ideals, integral domains and fields

- **Subring:** a smaller ring inside a ring. Check that subtraction and multiplication stay inside.
- **Left ideal:** multiplying from the left by **any** element of the big ring stays inside. **Right ideal:** the same from the right.
- **Integral domain:** if ab = 0, then a = 0 or b = 0. = In ℤ₆, 2 × 3 = 0, so it is not one.
- **Field:** every non-zero element has an inverse.

Every field is an integral domain. The integers are an integral domain but **not** a field. A **finite** integral domain is always a field. ℤₙ is a field exactly when n is prime.

### Automorphisms of the integers, and quasigroups

An automorphism of (ℤ, +) must send the generator 1 to a generator: 1 or −1. So there are only **two**: x → x and x → −x. For ℤₙ there are φ(n). Example: ℤ₈ has 4.

**Quasigroup:** every equation a ∗ x = b has exactly one answer, but it need not be associative. A quasigroup with an identity is a **loop**. An associative loop is a group.

**The sign map** sends each non-zero real number to +1 or −1. It is a homomorphism, because sign(ab) = sign(a) × sign(b). Its kernel is the positive numbers.

## Examples

### Orders and generators in Zₙ

Keep adding the element until you get 0. The number of steps is its order.

**1.** What is the order of 19 in Z₂₃ (addition mod 23)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 23 ÷ gcd(19, 23) = 23 ÷ 1
- **23**

</details>

**2.** What is the order of 27 in Z₂₈ (addition mod 28)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 28 ÷ gcd(27, 28) = 28 ÷ 1
- **28**

</details>

**3.** What is the order of 15 in Z₂₂ (addition mod 22)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 22 ÷ gcd(15, 22) = 22 ÷ 1
- **22**

</details>

**4.** What is the order of 3 in Z₁₁ (addition mod 11)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 11 ÷ gcd(3, 11) = 11 ÷ 1
- **11**
- Check: 3, 6, 9, 1, 4, 7, 10, 2, 5, 8, 0

</details>

**5.** Which elements generate Z₂₁, and how many are there?

<details><summary>Show the working</summary>

- a is a generator when gcd(a, 21) = 1.
- **1, 2, 4, 5, 8, 10, 11, 13, 16, 17, 19, 20**: 12 generators

</details>

**6.** Which elements generate Z₁₂, and how many are there?

<details><summary>Show the working</summary>

- a is a generator when gcd(a, 12) = 1.
- **1, 5, 7, 11**: 4 generators

</details>

**7.** Which elements generate Z₂₃, and how many are there?

<details><summary>Show the working</summary>

- a is a generator when gcd(a, 23) = 1.
- **1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22**: 22 generators

</details>

**8.** What is the order of 2 in Z₁₀ (addition mod 10)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 10 ÷ gcd(2, 10) = 10 ÷ 2
- **5**
- Check: 2, 4, 6, 8, 0

</details>

**9.** What is the order of 3 in Z₈ (addition mod 8)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 8 ÷ gcd(3, 8) = 8 ÷ 1
- **8**
- Check: 3, 6, 1, 4, 7, 2, 5, 0

</details>

**10.** What is the order of 6 in Z₁₀ (addition mod 10)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 10 ÷ gcd(6, 10) = 10 ÷ 2
- **5**
- Check: 6, 2, 8, 4, 0

</details>

**11.** Which elements generate Z₁₆, and how many are there?

<details><summary>Show the working</summary>

- a is a generator when gcd(a, 16) = 1.
- **1, 3, 5, 7, 9, 11, 13, 15**: 8 generators

</details>

**12.** Which elements generate Z₉, and how many are there?

<details><summary>Show the working</summary>

- a is a generator when gcd(a, 9) = 1.
- **1, 2, 4, 5, 7, 8**: 6 generators

</details>

**13.** What is the order of 2 in Z₁₄ (addition mod 14)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 14 ÷ gcd(2, 14) = 14 ÷ 2
- **7**
- Check: 2, 4, 6, 8, 10, 12, 0

</details>

**14.** Which elements generate Z₂₄, and how many are there?

<details><summary>Show the working</summary>

- a is a generator when gcd(a, 24) = 1.
- **1, 5, 7, 11, 13, 17, 19, 23**: 8 generators

</details>

**15.** What is the order of 22 in Z₂₆ (addition mod 26)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 26 ÷ gcd(22, 26) = 26 ÷ 2
- **13**

</details>

**16.** What is the order of 14 in Z₁₉ (addition mod 19)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 19 ÷ gcd(14, 19) = 19 ÷ 1
- **19**

</details>

**17.** What is the order of 13 in Z₂₅ (addition mod 25)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 25 ÷ gcd(13, 25) = 25 ÷ 1
- **25**

</details>

**18.** What is the order of 4 in Z₉ (addition mod 9)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 9 ÷ gcd(4, 9) = 9 ÷ 1
- **9**
- Check: 4, 8, 3, 7, 2, 6, 1, 5, 0

</details>

**19.** What is the order of 5 in Z₂₄ (addition mod 24)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 24 ÷ gcd(5, 24) = 24 ÷ 1
- **24**

</details>

**20.** What is the order of 6 in Z₃₀ (addition mod 30)?

<details><summary>Show the working</summary>

- Order = n ÷ gcd(a, n) = 30 ÷ gcd(6, 30) = 30 ÷ 6
- **5**
- Check: 6, 12, 18, 24, 0

</details>

### Multiplication mod n: order and inverse

The units are the numbers with no common factor with n.

**1.** In the group of units mod 7 (multiplication), find the order and the inverse of 4.

<details><summary>Show the working</summary>

- Powers of 4: 4, 2, 1
- It reaches 1 after 3 steps, so the **order is 3**
- 4 × 2 = 8 = 1 mod 7, so the **inverse is 2**

</details>

**2.** In the group of units mod 12 (multiplication), find the order and the inverse of 5.

<details><summary>Show the working</summary>

- Powers of 5: 5, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 5 × 5 = 25 = 1 mod 12, so the **inverse is 5**

</details>

**3.** In the group of units mod 11 (multiplication), find the order and the inverse of 10.

<details><summary>Show the working</summary>

- Powers of 10: 10, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 10 × 10 = 100 = 1 mod 11, so the **inverse is 10**

</details>

**4.** In the group of units mod 14 (multiplication), find the order and the inverse of 3.

<details><summary>Show the working</summary>

- Powers of 3: 3, 9, 13, 11, 5, 1
- It reaches 1 after 6 steps, so the **order is 6**
- 3 × 5 = 15 = 1 mod 14, so the **inverse is 5**

</details>

**5.** In the group of units mod 16 (multiplication), find the order and the inverse of 3.

<details><summary>Show the working</summary>

- Powers of 3: 3, 9, 11, 1
- It reaches 1 after 4 steps, so the **order is 4**
- 3 × 11 = 33 = 1 mod 16, so the **inverse is 11**

</details>

**6.** In the group of units mod 10 (multiplication), find the order and the inverse of 3.

<details><summary>Show the working</summary>

- Powers of 3: 3, 9, 7, 1
- It reaches 1 after 4 steps, so the **order is 4**
- 3 × 7 = 21 = 1 mod 10, so the **inverse is 7**

</details>

**7.** In the group of units mod 13 (multiplication), find the order and the inverse of 2.

<details><summary>Show the working</summary>

- Powers of 2: 2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7, 1
- It reaches 1 after 12 steps, so the **order is 12**
- 2 × 7 = 14 = 1 mod 13, so the **inverse is 7**

</details>

**8.** In the group of units mod 16 (multiplication), find the order and the inverse of 11.

<details><summary>Show the working</summary>

- Powers of 11: 11, 9, 3, 1
- It reaches 1 after 4 steps, so the **order is 4**
- 11 × 3 = 33 = 1 mod 16, so the **inverse is 3**

</details>

**9.** In the group of units mod 14 (multiplication), find the order and the inverse of 5.

<details><summary>Show the working</summary>

- Powers of 5: 5, 11, 13, 9, 3, 1
- It reaches 1 after 6 steps, so the **order is 6**
- 5 × 3 = 15 = 1 mod 14, so the **inverse is 3**

</details>

**10.** In the group of units mod 15 (multiplication), find the order and the inverse of 7.

<details><summary>Show the working</summary>

- Powers of 7: 7, 4, 13, 1
- It reaches 1 after 4 steps, so the **order is 4**
- 7 × 13 = 91 = 1 mod 15, so the **inverse is 13**

</details>

**11.** In the group of units mod 9 (multiplication), find the order and the inverse of 4.

<details><summary>Show the working</summary>

- Powers of 4: 4, 7, 1
- It reaches 1 after 3 steps, so the **order is 3**
- 4 × 7 = 28 = 1 mod 9, so the **inverse is 7**

</details>

**12.** In the group of units mod 7 (multiplication), find the order and the inverse of 5.

<details><summary>Show the working</summary>

- Powers of 5: 5, 4, 6, 2, 3, 1
- It reaches 1 after 6 steps, so the **order is 6**
- 5 × 3 = 15 = 1 mod 7, so the **inverse is 3**

</details>

**13.** In the group of units mod 12 (multiplication), find the order and the inverse of 7.

<details><summary>Show the working</summary>

- Powers of 7: 7, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 7 × 7 = 49 = 1 mod 12, so the **inverse is 7**

</details>

**14.** In the group of units mod 11 (multiplication), find the order and the inverse of 6.

<details><summary>Show the working</summary>

- Powers of 6: 6, 3, 7, 9, 10, 5, 8, 4, 2, 1
- It reaches 1 after 10 steps, so the **order is 10**
- 6 × 2 = 12 = 1 mod 11, so the **inverse is 2**

</details>

**15.** In the group of units mod 16 (multiplication), find the order and the inverse of 9.

<details><summary>Show the working</summary>

- Powers of 9: 9, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 9 × 9 = 81 = 1 mod 16, so the **inverse is 9**

</details>

**16.** In the group of units mod 15 (multiplication), find the order and the inverse of 11.

<details><summary>Show the working</summary>

- Powers of 11: 11, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 11 × 11 = 121 = 1 mod 15, so the **inverse is 11**

</details>

**17.** In the group of units mod 5 (multiplication), find the order and the inverse of 4.

<details><summary>Show the working</summary>

- Powers of 4: 4, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 4 × 4 = 16 = 1 mod 5, so the **inverse is 4**

</details>

**18.** In the group of units mod 12 (multiplication), find the order and the inverse of 11.

<details><summary>Show the working</summary>

- Powers of 11: 11, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 11 × 11 = 121 = 1 mod 12, so the **inverse is 11**

</details>

**19.** In the group of units mod 14 (multiplication), find the order and the inverse of 13.

<details><summary>Show the working</summary>

- Powers of 13: 13, 1
- It reaches 1 after 2 steps, so the **order is 2**
- 13 × 13 = 169 = 1 mod 14, so the **inverse is 13**

</details>

**20.** In the group of units mod 9 (multiplication), find the order and the inverse of 2.

<details><summary>Show the working</summary>

- Powers of 2: 2, 4, 8, 7, 5, 1
- It reaches 1 after 6 steps, so the **order is 6**
- 2 × 5 = 10 = 1 mod 9, so the **inverse is 5**

</details>

### Permutations and cycles

A cycle of length k is k − 1 swaps.

**1.** A permutation sends 1, 2, 3, 4, 5, 6, 7 to 1, 4, 5, 2, 6, 3, 7. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(2 4)(3 5 6)**
- Order = LCM of the lengths 2, 3 = **6**
- Swaps needed = 3, so it is **odd**

</details>

**2.** A permutation sends 1, 2, 3, 4, 5, 6 to 2, 4, 6, 3, 5, 1. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 2 4 3 6)**
- Order = LCM of the lengths 5 = **5**
- Swaps needed = 4, so it is **even**

</details>

**3.** A permutation sends 1, 2, 3, 4, 5 to 4, 5, 2, 1, 3. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4)(2 5 3)**
- Order = LCM of the lengths 2, 3 = **6**
- Swaps needed = 3, so it is **odd**

</details>

**4.** A permutation sends 1, 2, 3, 4, 5 to 4, 3, 5, 1, 2. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4)(2 3 5)**
- Order = LCM of the lengths 2, 3 = **6**
- Swaps needed = 3, so it is **odd**

</details>

**5.** A permutation sends 1, 2, 3, 4 to 4, 2, 3, 1. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4)**
- Order = LCM of the lengths 2 = **2**
- Swaps needed = 1, so it is **odd**

</details>

**6.** A permutation sends 1, 2, 3, 4, 5, 6, 7 to 4, 7, 6, 5, 3, 2, 1. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4 5 3 6 2 7)**
- Order = LCM of the lengths 7 = **7**
- Swaps needed = 6, so it is **even**

</details>

**7.** A permutation sends 1, 2, 3, 4, 5 to 1, 2, 5, 3, 4. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(3 5 4)**
- Order = LCM of the lengths 3 = **3**
- Swaps needed = 2, so it is **even**

</details>

**8.** A permutation sends 1, 2, 3, 4, 5 to 4, 1, 5, 2, 3. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4 2)(3 5)**
- Order = LCM of the lengths 3, 2 = **6**
- Swaps needed = 3, so it is **odd**

</details>

**9.** A permutation sends 1, 2, 3, 4, 5, 6, 7 to 3, 7, 2, 4, 1, 5, 6. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 3 2 7 6 5)**
- Order = LCM of the lengths 6 = **6**
- Swaps needed = 5, so it is **odd**

</details>

**10.** A permutation sends 1, 2, 3, 4, 5, 6, 7 to 6, 4, 2, 1, 3, 7, 5. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 6 7 5 3 2 4)**
- Order = LCM of the lengths 7 = **7**
- Swaps needed = 6, so it is **even**

</details>

**11.** A permutation sends 1, 2, 3, 4 to 4, 2, 1, 3. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4 3)**
- Order = LCM of the lengths 3 = **3**
- Swaps needed = 2, so it is **even**

</details>

**12.** A permutation sends 1, 2, 3, 4, 5, 6, 7 to 4, 3, 1, 2, 5, 6, 7. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4 2 3)**
- Order = LCM of the lengths 4 = **4**
- Swaps needed = 3, so it is **odd**

</details>

**13.** A permutation sends 1, 2, 3, 4, 5 to 5, 2, 1, 4, 3. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 5 3)**
- Order = LCM of the lengths 3 = **3**
- Swaps needed = 2, so it is **even**

</details>

**14.** A permutation sends 1, 2, 3, 4 to 2, 3, 4, 1. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 2 3 4)**
- Order = LCM of the lengths 4 = **4**
- Swaps needed = 3, so it is **odd**

</details>

**15.** A permutation sends 1, 2, 3, 4, 5, 6 to 1, 2, 3, 6, 4, 5. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(4 6 5)**
- Order = LCM of the lengths 3 = **3**
- Swaps needed = 2, so it is **even**

</details>

**16.** A permutation sends 1, 2, 3, 4, 5, 6, 7 to 3, 5, 2, 6, 7, 1, 4. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 3 2 5 7 4 6)**
- Order = LCM of the lengths 7 = **7**
- Swaps needed = 6, so it is **even**

</details>

**17.** A permutation sends 1, 2, 3, 4 to 3, 4, 2, 1. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 3 2 4)**
- Order = LCM of the lengths 4 = **4**
- Swaps needed = 3, so it is **odd**

</details>

**18.** A permutation sends 1, 2, 3, 4, 5, 6 to 5, 2, 1, 4, 6, 3. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 5 6 3)**
- Order = LCM of the lengths 4 = **4**
- Swaps needed = 3, so it is **odd**

</details>

**19.** A permutation sends 1, 2, 3, 4, 5 to 5, 3, 1, 2, 4. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 5 4 2 3)**
- Order = LCM of the lengths 5 = **5**
- Swaps needed = 4, so it is **even**

</details>

**20.** A permutation sends 1, 2, 3, 4 to 4, 3, 1, 2. Write its cycles, its order, and say if it is even or odd.

<details><summary>Show the working</summary>

- Start at 1 and follow the arrows until you return.
- Cycles: **(1 4 2 3)**
- Order = LCM of the lengths 4 = **4**
- Swaps needed = 3, so it is **odd**

</details>

## Remember

### The ladder of structures

**Start here.** Take a set and one operation, such as numbers with +. Each new rule moves you one step up.

```mermaid
flowchart LR
  A["Groupoid (magma): closed"] -->|+ associative| B[Semigroup]
  B -->|+ identity| C[Monoid]
  C -->|+ inverses| D[Group]
  D -->|+ commutative| E[Abelian group]
```

| Example | Structure | What is missing for the next step |
|---|---|---|
| Positive integers with + | Semigroup | No identity (0) |
| Strings with concatenation | Monoid | No inverse for "ab" |
| Integers with × | Monoid | 2 has no integer inverse |
| Integers with + | Abelian group | – |
| Invertible 2 × 2 matrices with × | Group | Not commutative |

Java's `reduce(identity, op)` works safely in parallel when `op` is **associative** and `identity` is a true identity. That is a monoid.

### Groups

A group (G, ∗) is closed and associative, has an identity e, and every a has an inverse a⁻¹.

**Facts from these rules:** the identity is unique, inverses are unique, and (ab)⁻¹ = **b⁻¹a⁻¹**. You put on socks and then shoes, but take off the shoes first.

**Example: Z₄ = {0, 1, 2, 3} with addition mod 4**

| + | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 1 | 2 | 3 |
| **1** | 1 | 2 | 3 | 0 |
| **2** | 2 | 3 | 0 | 1 |
| **3** | 3 | 0 | 1 | 2 |

Each element appears once in every row and column. That is true for every finite group.

- **Order of a group** = number of elements. **Order of a** = the smallest k ≥ 1 with aᵏ = e. In Z₄, the orders of 0, 1, 2, 3 are 1, 4, 2, 4.
- **Quick test:** if a² = e for every a, the group is abelian.
- **Smallest non-abelian group:** S₃, with 6 elements.

### Subgroups and Lagrange

A subset H is a *subgroup* if it is a group with the same operation. **One-step test:** H is non-empty, and ab⁻¹ ∈ H for all a, b ∈ H.

**Coset:** shift H by an element: aH = {ah : h ∈ H}.

In Z₆ take H = {0, 3}. The cosets cut Z₆ into equal blocks:

```mermaid
flowchart LR
  Z["Z₆"] --> A["0 + H = {0, 3}"]
  Z --> B["1 + H = {1, 4}"]
  Z --> C["2 + H = {2, 5}"]
```

> **Lagrange:** the order of a subgroup divides the order of the finite group.

- So a group of order 12 has no subgroup of order 5. The order of each element also divides ∣G∣, and a^∣G∣ = e.
- A group of **prime** order is cyclic and has only two subgroups.
- **Trap: the converse is false.** A₄ has order 12 but no subgroup of order 6.

### Cyclic groups

All elements are powers of one *generator*.

| Fact about a cyclic group of order n | n = 12 |
|---|---|
| Number of generators is φ(n) | φ(12) = 4: 1, 5, 7, 11 |
| Exactly one subgroup for each divisor | 6 subgroups |
| Order of k in Zₙ is n/gcd(n, k) | order of 8 is 12/4 = 3 |

Every cyclic group is abelian. The converse is false: Z₂ × Z₂ is abelian but not cyclic.

### Permutation groups

Sₙ holds all n! arrangements of n items.

- **Cycle notation:** (1 3 2) sends 1 → 3 → 2 → 1.
- **Order** = LCM of the lengths of the disjoint cycles. (1 2 3)(4 5) has order **6**.
- **Even or odd:** a cycle of length k is k − 1 swaps. The even permutations form Aₙ, with n!/2 elements for n ≥ 2.

### Normal subgroups, quotients and products

- H is **normal** if aH = Ha for every a. All subgroups of an abelian group are normal, and so is every subgroup of index 2.
- **Quotient G/H:** treat each coset as one element. Its order is ∣G∣/∣H∣. Z₆/{0, 3} has three elements and behaves like Z₃.
- **Direct product G × H:** pairs, worked place by place. **Zₘ × Zₙ is cyclic if and only if gcd(m, n) = 1.** So Z₂ × Z₃ ≅ Z₆, but Z₂ × Z₂ is not Z₄.

### Maps between groups

**Start here.** A *homomorphism* keeps the operation: f(ab) = f(a)f(b). Combine first and then map, or map first and then combine; the answer is the same.

| Map | Homomorphism that is also | Example |
|---|---|---|
| Monomorphism | One-to-one | n → 2n on integers |
| Epimorphism | Onto | n → n mod 5, onto Z₅ |
| Isomorphism | Both | log from (ℝ⁺, ×) to (ℝ, +) |
| Automorphism | Isomorphism from G to itself | n → −n on integers |

- **Kernel** = the elements sent to the identity. It is always normal. f is one-to-one if and only if the kernel is {e}.
- **First isomorphism theorem:** G/ker f ≅ image of f.
- Zₙ has **φ(n)** automorphisms.

**To show two groups are not isomorphic,** compare size, commutativity and the orders of the elements. Z₄ has an element of order 4. Z₂ × Z₂ has none.

### Rings, integral domains and fields

**Start here.** Now use two operations, + and ×, as with ordinary numbers.

```mermaid
flowchart LR
  R["Ring: abelian group in +, associative ×, distributive"] --> C["Commutative ring with 1"]
  C -->|no zero divisors| I[Integral domain]
  I -->|every non-zero element has an inverse| F[Field]
```

| Structure | Type | Reason |
|---|---|---|
| Integers | Integral domain | 2 has no inverse |
| Z₆ | Commutative ring only | 2 × 3 = 0, so 2 and 3 are *zero divisors* |
| Z₇ | Field | 7 is prime |
| 2 × 2 real matrices | Non-commutative ring | AB ≠ BA in general |
| Rationals, reals, complex numbers | Fields | – |

- **Zₙ is a field if and only if n is prime.**
- Every field is an integral domain. Every **finite** integral domain is a field.
- A finite field has pᵏ elements for a prime p. So there is a field with 8 elements, but none with 6. **GF(8) is not Z₈.**

### Applications

- **RSA and Diffie-Hellman** use groups modulo n or p. RSA rests on a^φ(n) ≡ 1 (mod n).
- **AES** works in the field GF(2⁸).
- **Error-correcting codes:** the code words of a linear code form a subgroup, and cosets are used for decoding. A minimum distance d detects d − 1 errors and corrects ⌊(d − 1)/2⌋.

**Worked example.** The code {000, 111} has d = 3. It detects 2 errors and corrects **1**.

## Recall

**How many generators does Z₁₅ have?**

**8**. φ(15) = 2 × 4.

---

**A group has 35 elements. What are the possible orders of its elements?**

**1, 5, 7 or 35**, by Lagrange.

---

**What is the inverse of 3 in (Z₁₀*, ×)?**

**7**. 3 × 7 = 21 ≡ 1.

---

**Is Z₄ × Z₆ cyclic?**

**No**. gcd(4, 6) = 2.

---

**What is the order of the permutation (1 2 3 4)(5 6)?**

**4**. LCM of 4 and 2.
