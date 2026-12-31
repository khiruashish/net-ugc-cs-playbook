# Formula sheet

## Paper 1

| Topic | Formula |
|---|---|
| SGPA | Σ(credit × grade point)/Σ credits |
| Difficulty index | correct/total |
| Discrimination index | (upper correct − lower correct)/one group's size |
| Standard error | σ/√n |
| z-score | (x − μ)/σ |
| Chi-square | Σ(O − E)²/E; df = (r − 1)(c − 1) |
| Sampling interval | N/n |
| Communication channels | n(n − 1)/2 |
| Simple interest | PRT/100 |
| Compound amount | P(1 + R/100)ⁿ |
| CI − SI, 2 years | P(R/100)² |
| Present worth | 100A/(100 + RT) |
| Profit % | (SP − CP)/CP × 100 |
| Successive % | a + b + ab/100 |
| Average speed, equal distances | 2ab/(a + b) |
| Work together | ab/(a + b) |
| Price rise R%, cut needed | R/(100 + R) × 100 |
| Percentage change | (new − old)/old × 100 |
| Square near 50 | (50 ± d)² = (25 ± d) × 100 + d² |
| Square near 100 | (100 ± d)² = (100 ± 2d) × 100 + d² |
| Square, any base B | (B ± d)² = B(B ± 2d) + d² |
| Pie angle | % × 3.6° |
| Mode (approx.) | 3 median − 2 mean |
| GER | enrolled/population of the age group × 100 |
| Impact | I = P × A × T |
| Wind power | ½ρAv³ |

## Discrete structures and optimization

| Topic | Formula |
|---|---|
| Relations / reflexive / symmetric | 2^(n²) / 2^(n²−n) / 2^(n(n+1)/2) |
| Antisymmetric | 2ⁿ·3^(n(n−1)/2) |
| Stars and bars | C(n + k − 1, k − 1) |
| Derangements | 0, 1, 2, 9, 44 for n = 1 to 5 |
| Bell | 1, 2, 5, 15, 52 |
| Catalan | C(2n, n)/(n + 1): 1, 1, 2, 5, 14, 42 |
| Bayes | P(A\|B) = P(B\|A)P(A)/P(B) |
| Euler (planar, connected) | V − E + F = 2; E ≤ 3V − 6; bipartite E ≤ 2V − 4 |
| Spanning trees of Kₙ | nⁿ⁻² |
| Boolean functions | 2^(2ⁿ) |
| Transportation basis | m + n − 1 |
| PERT mean / variance | (a + 4m + b)/6; ((b − a)/6)² |
| Float | LS − ES |

## Architecture

| Topic | Formula |
|---|---|
| 2's complement range | −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 |
| IEEE bias | 127 / 1023 |
| CPU time | IC × CPI × cycle time |
| MIPS | MHz/CPI |
| Pipeline time | (k + n − 1)t |
| Amdahl | 1/((1 − f) + f/s) |
| AMAT | hit time + miss rate × penalty |
| Sets | cache size/(block × ways) |
| Error codes | detect d − 1; correct ⌊(d − 1)/2⌋ |
| Hamming bits | 2ʳ ≥ m + r + 1 |

## Programming and graphics

| Topic | Formula |
|---|---|
| Row-major address | base + (i·cols + j)·size |
| Bresenham | p₀ = 2Δy − Δx; +2Δy or +2Δy − 2Δx |
| Midpoint circle | p₀ = 1 − r |
| Rotation | x' = x cosθ − y sinθ; y' = x sinθ + y cosθ |
| Bezier | n + 1 points, degree n |
| Frame buffer | width × height × depth |

## DBMS

| Topic | Formula |
|---|---|
| Lossless | R1 ∩ R2 → R1 or R2 |
| B+ internal node | p·P + (p − 1)·K ≤ block |
| Blocks | ⌈records/⌊B/R⌋⌉ |
| Nested loop / block nested loop | nᵣbₛ + bᵣ / bᵣbₛ + bᵣ |
| Confidence, lift | sup(AB)/sup(A); conf/sup(B) |
| Entropy, Gini | −Σp log₂p; 1 − Σp² |

## Operating system

| Topic | Formula |
|---|---|
| Turnaround, waiting | CT − AT; TAT − BT |
| Processes after n forks | 2ⁿ |
| CPU utilisation | 1 − pⁿ |
| EAT with TLB | h(t + m) + (1 − h)(t + 2m) |
| Deadlock-free resources | n(k − 1) + 1 |
| Response ratio | (W + S)/S |

## Software engineering

| Topic | Formula |
|---|---|
| Cyclomatic complexity | E − N + 2; predicates + 1 |
| FP | UFP(0.65 + 0.01ΣF) |
| COCOMO organic | 2.4·KLOC^1.05; 2.5·E^0.38 |
| BVA / robust / worst | 4n + 1 / 6n + 1 / 5ⁿ |
| DRE | E/(E + D) |
| Earned value | SV = EV − PV; CV = EV − AC; SPI = EV/PV; CPI = EV/AC |
| Availability | MTTF/(MTTF + MTTR) |
| Halstead volume | N log₂ n |

## Algorithms

| Topic | Formula |
|---|---|
| Master theorem | Compare f(n) with n^(log_b a) |
| Leaves | two-child nodes + 1 |
| AVL minimum nodes | N(h) = N(h−1) + N(h−2) + 1: 1, 2, 4, 7, 12, 20 |
| Comparison sorting bound | ⌈log₂ n!⌉ |
| Open addressing, unsuccessful | 1/(1 − α) |
| Hanoi | 2ⁿ − 1 |
| Speedup, efficiency | T₁/Tₚ; S/p |

## Theory and compilers

| Topic | Formula |
|---|---|
| DFA from NFA | ≤ 2ⁿ states |
| n-th symbol from the end | DFA 2ⁿ, NFA n + 1 |
| CNF / GNF derivation | 2n − 1 / n steps |
| Left recursion | A → βA'; A' → αA' \| ε |

## Networks

| Topic | Formula |
|---|---|
| Nyquist / Shannon | 2B log₂L / B log₂(1 + SNR) |
| Stop-and-wait | 1/(1 + 2a) |
| GBN / SR window | 2ᵏ − 1 / 2ᵏ⁻¹ |
| ALOHA | Ge^(−2G) 18.4%; slotted Ge^(−G) 36.8% |
| CSMA/CD frame | ≥ 2 × Tp × bandwidth |
| Hosts in /n | 2^(32−n) − 2 |
| Mesh links | n(n − 1)/2 |
| RSA | ed ≡ 1 mod (p − 1)(q − 1) |

## Artificial intelligence

| Topic | Formula |
|---|---|
| A* | f = g + h |
| Alpha-beta best case | b^(m/2) |
| Fuzzy | max, min, 1 − μ |
| Roulette | fᵢ/Σf |
| Sigmoid derivative | f(1 − f) |
| Perceptron | Δw = η(t − y)x |
| Precision, recall | TP/(TP + FP); TP/(TP + FN) |
| CNN output | (W − F + 2P)/S + 1 |
| MYCIN | CF₁ + CF₂(1 − CF₁) |
