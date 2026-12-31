# Optimization

Finding the best plan within limits: linear programming, simplex, transportation, assignment, PERT-CPM

## Start

### The idea in one minute

A sweet shop has limited sugar and time. How many of each sweet should it make for the highest profit? Optimisation finds the best choice when resources are limited.

### Words you need first

| Word | Meaning |
|---|---|
| **Objective** | what we want to make largest or smallest |
| **Constraint** | a limit |
| **Feasible** | obeys all limits |
| **Optimal** | the best feasible answer |
| **Slack** | the unused part of a resource |

### The whole picture

```mermaid
flowchart LR
N0["Real problem"]
N1["Variables"]
N2["Objective and constraints"]
N3["Solve"]
N4["Check if changes matter"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Mathematical model of linear programming

Write the choices as variables, the aim as a sum, and the limits as inequalities. All must be straight-line expressions.

**Example:** Max 3x + 2y with x + y ≤ 4, x ≤ 3, x, y ≥ 0.

**Advantages**

- Clear and solved quickly even with thousands of variables

**Disadvantages and limits**

- Real life is often not linear
- Fractions may come out

**Where it is used**

- Diet planning, transport, production, airline crews

### Graphical solution: the basics

With two variables, draw the lines. The allowed area is a polygon and the best answer is at a corner.

**Example:** Corners (0,0), (3,0), (3,1), (0,4) give 0, 9, 11, 8. The best is (3, 1).

**Disadvantages and limits**

- Works only for two variables

### Simplex method: the basics

It walks from corner to neighbouring corner, always to a better one, until none is better.

**Advantages**

- Handles many variables
- Also shows the value of each resource

**Disadvantages and limits**

- Many steps in rare worst cases

### Dual simplex

Used when the table looks optimal but breaks a limit (a negative right side). It repairs feasibility and keeps optimality.

**Where it is used**

- Adding a new constraint after solving

### Sensitivity analysis: the basics

Asks how much the numbers can change before the answer changes. The shadow price is the gain from one more unit of a resource.

**Where it is used**

- Deciding whether buying more material is worth it

### Integer programming: the basics

The variables must be whole numbers: you cannot buy 2.6 buses. Methods: branch and bound, cutting planes.

**Disadvantages and limits**

- Much harder than ordinary linear programming

> **Common mistake:** Rounding the ordinary answer may give a wrong or impossible answer.

### Transportation model

Send goods from factories to shops at the lowest cost. Start with the north-west corner, least cost or Vogel method, and improve with MODI.

**Where it is used**

- Distribution of grain, fuel, parcels

### Assignment model

Give n jobs to n people, one each, at the lowest total cost. The Hungarian method is used.

**Where it is used**

- Drivers to buses, teachers to classes

### PERT and CPM: the basics

Both draw a project as a network of activities. CPM uses one known time for each activity. PERT uses three guesses: (o + 4m + p)/6.

**Main points**

- **CPM:** for repeated work such as building
- **PERT:** for new, uncertain work such as research

**Advantages**

- Shows which tasks may not be late

**Disadvantages and limits**

- Large networks are hard to update

### Critical path

The longest path through the network. It gives the shortest time for the project. Activities on it have no float.

**Example:** Paths of 9 and 12 days: the project takes 12 days, and the first path can wait 3 days.

**Where it is used**

- Tells the manager which tasks must not be late

### Resource levelling and cost

Levelling moves tasks that have float, so that daily need for people is even. Crashing spends extra money to shorten critical tasks.

**Advantages**

- Steady use of people and machines

**Disadvantages and limits**

- The project may take longer or cost more

> **Common mistake:** Shortening a task that is not critical does not shorten the project.

## Lesson

### First walk-through

**Optimization** means finding the best plan within limits: the most profit or the least cost.

**Linear programming (LPP)** has three parts: decision variables (how many tables and chairs?), an objective (maximise profit), and constraints (limited wood and time). With two variables you can draw it. The allowed area is the **feasible region**, and if a best answer exists, it is found at a corner.

**Worked example.** Maximise 3x + 2y with x + y ≤ 4, x ≤ 2, and x, y ≥ 0. Corners: (0,0) gives 0, (2,0) gives 6, (2,2) gives 10, (0,4) gives 8. Best: x = 2, y = 2, profit 10.

- **Simplex method:** walks from corner to better corner, for problems with many variables. A **slack variable** stands for the unused amount of a limit.
- **Duality:** every maximum problem has a matching minimum problem with the same best value.
- **Transportation problem:** send goods from factories to shops at least cost. Starting plans: north-west corner, least cost, Vogel's method. A basic plan uses m + n − 1 cells.
- **Assignment problem:** give n workers n jobs at least cost, using the **Hungarian method**.

**PERT and CPM** plan projects. The **critical path** is the longest chain of tasks. It sets the shortest finish time, and any delay on it delays the project. PERT expected time = (optimistic + 4 × likely + pessimistic) / 6.

**Worked example.** Optimistic 2, likely 5, pessimistic 8 days: (2 + 20 + 8) / 6 = 5 days.

**Exam tip.** PERT is for uncertain times (three guesses). CPM is for known times. PERT variance is ((pessimistic − optimistic) / 6)².

**Quick check.** Does a task on the critical path have spare time?

<details>
<summary>Show the answer</summary>

No. Its slack is zero.

</details>

### Writing the mathematical model

Turning words into maths is half the work.

**Worked example.** A workshop makes tables and chairs. A table needs 4 hours of cutting and 2 of polishing and earns ₹700. A chair needs 3 and 1 and earns ₹500. There are 240 cutting hours and 100 polishing hours. Let x = tables and y = chairs. Maximise 700x + 500y with 4x + 3y ≤ 240, 2x + y ≤ 100 and x, y ≥ 0.

**Solve by corners:** (0,0) gives 0. (50,0) gives 35,000. (0,80) gives 40,000. The two lines meet at x = 30, y = 40, which gives 21,000 + 20,000 = **41,000**, the best.

**Special cases:** **infeasible** (no point fits all limits), **unbounded** (profit can grow for ever), **many best answers** (the profit line runs along an edge), **degenerate** (more than two lines meet at a corner).

### Convex sets and functions

A set is **convex** if the straight line between any two of its points stays inside. A circle is convex; a crescent is not. The feasible region of an LPP is always convex.

A **convex function** curves up like a bowl. Every local minimum is then a **global** minimum, and the set of minima is convex. If it is strictly convex there is at most one.

### Standard form and basic feasible solutions

**Standard form:** all limits are equations, all variables ≥ 0, all right sides ≥ 0.

- x + y ≤ 4 becomes x + y + s = 4 (slack).
- x + y ≥ 2 becomes x + y − s = 2 (surplus).
- A variable that may be negative becomes x = x′ − x″.
- Minimise z is the same as maximise −z.

With m equations and n variables, set n − m of them to 0 and solve. That is a **basic solution**. If nothing is negative it is **feasible**, and it is a corner of the region. There are at most nCm of them.

**Worked example.** 2 equations and 4 variables: at most 4C2 = 6 basic solutions.

### The simplex method in plain steps

```mermaid
flowchart TD
  N0["Write with slack variables"] --> N1
  N1["Start at a corner"] --> N2
  N2["Pick the entering variable"] --> N3
  N3["Ratio test: pick the leaving one"] --> N4
  N4["Pivot"] --> N5
  N5["Any improvement left? Repeat, else stop"]
```

1. Add a **slack variable** to each ≤ limit to make it an equation.
2. Put the numbers in a table. Start at the corner where x = y = 0.
3. **Entering variable:** the one that improves the profit most.
4. **Leaving variable:** the row with the smallest non-negative ratio (right side ÷ entering column).
5. Change the table (pivot) and repeat until nothing improves.

For ≥ limits subtract a **surplus** variable and add an **artificial** one. The **Big-M** or **two-phase** method then removes the artificial ones.

### Duality and the dual simplex method

Every "maximise" problem (**primal**) has a "minimise" partner (**dual**). A limit in one becomes a variable in the other.

| Primal | Dual |
|---|---|
| Maximise cx | Minimise by |
| Ax ≤ b, x ≥ 0 | Aᵀy ≥ c, y ≥ 0 |

If both have a best answer, the values are equal. The dual values are called **shadow prices**: how much more you would earn with one more unit of a resource.

The **dual simplex method** is for a table that looks best but has a negative right side (not feasible). It picks the **leaving** row first and then the entering column. The ordinary method does it the other way round.

### Sensitivity analysis

After finding the best plan, ask "what if the numbers change a little?". What if chairs earn ₹520? What if 10 more cutting hours are available? **Sensitivity analysis** gives the range in which the present plan stays best, so you need not solve everything again.

A resource that is not fully used has shadow price 0: buying more of it brings nothing.

### Integer programming

Sometimes answers must be whole numbers: you cannot buy 2.6 buses. Rounding may break a limit or miss the best answer.

- **Branch and bound:** solve without the whole-number rule. If x = 2.6, make two problems, x ≤ 2 and x ≥ 3, and continue. Drop a branch that cannot beat the best answer so far.
- **Gomory's cutting plane:** add a new limit that cuts off the fractional answer but no whole-number answer.

**0-1 programming** allows only yes (1) or no (0).

### Transportation problem, worked

```mermaid
flowchart TD
  N0["Balance supply and demand"] --> N1
  N1["First solution: North-West, least cost or Vogel"] --> N2
  N2["Test with MODI"] --> N3
  N3["Improve along a loop"] --> N4
  N4["Optimal"]
```

Two factories have supplies 20 and 30. Two shops need 25 and 25. Costs per unit:

| | Shop 1 | Shop 2 | Supply |
|---|---|---|---|
| **F1** | 4 | 6 | 20 |
| **F2** | 5 | 3 | 30 |

**North-west corner:** fill from the top left. F1→S1 20, F2→S1 5, F2→S2 25. Cost = 80 + 25 + 75 = **180**.

**Least cost:** begin with the cheapest cell, F2→S2 at 3: 25. Then F1→S1 20 and F2→S1 5. The cost is again 180.

Check for the best answer with the **MODI (u-v)** or **stepping-stone** method. If supply and demand differ, add a **dummy** row or column with cost 0.

### Transportation: loops and degeneracy

A plan with m factories and n shops should use **m + n − 1** independent cells. With fewer it is **degenerate**: put a tiny amount ε in an empty cell to go on.

A **loop** joins used cells with right-angle turns and returns to the start. It has an **even** number of cells, at least 4, with at most two in any row or column.

### Assignment problem: the Hungarian method

```mermaid
flowchart TD
  N0["Subtract row minimums"] --> N1
  N1["Subtract column minimums"] --> N2
  N2["Cover zeros with fewest lines"] --> N3
  N3["Lines = n? Then assign"] --> N4
  N4["Else adjust and cover again"]
```

Three workers and three jobs with these costs:

| | J1 | J2 | J3 |
|---|---|---|---|
| **W1** | 9 | 2 | 7 |
| **W2** | 6 | 4 | 3 |
| **W3** | 5 | 8 | 1 |

1. Subtract the smallest number of each row from that row.
2. Subtract the smallest number of each column from that column.
3. Cover all zeros with the fewest lines. If you need n lines, choose one zero in each row and column. If fewer, take the smallest uncovered number, subtract it from the uncovered cells, add it where lines cross, and repeat.

Best here: W1→J2 (2), W2→J1 (6), W3→J3 (1). Total **9**.

### PERT and CPM, worked

| Task | Needs | Days |
|---|---|---|
| A | None | 3 |
| B | A | 4 |
| C | A | 2 |
| D | B, C | 5 |

```mermaid
flowchart LR
  S((Start)) --> A[A 3] --> B[B 4] --> D[D 5] --> E((End))
  A --> C[C 2] --> D
```

Paths: A-B-D = 12 and A-C-D = 10. The **critical path** is A-B-D, so the project takes **12 days**. C can be 2 days late without harm; this is its **slack (float)**.

**Crashing** spends extra money to shorten tasks. Only critical tasks are worth crashing, starting with the lowest **cost slope** = (crash cost − normal cost) ÷ (normal time − crash time). **Resource levelling** moves tasks within their slack, so that workers are used evenly.

### Merge and burst events, and basic solutions

**Merge event:** several activities **end** there. **Burst event:** several activities **start** there. PERT mainly looks at time, with three guesses for each activity.

**Basic solution:** with m equations and n unknowns, set n − m unknowns to 0 and solve the rest. An answer with more non-zero unknowns than equations is not basic.

**Worked example.** x + y + z = 6, x − y = 2: with z = 0: x = 4, y = 2 (basic). x = 3, y = 1, z = 2 also solves it, but three non-zero values for two equations: not basic.

**Transportation, m sources and n places:** a non-degenerate basic answer fills exactly **m + n − 1** boxes, in independent positions.

**Diet problem:** make the cost small, with "at least" limits. Its dual makes a profit large, with "at most" limits.

**Integer linear programming** has no known quick method; ordinary linear programming has.

### Which method for which problem?

| Problem | Method |
|---|---|
| Linear, two variables | Graph |
| Linear, many variables | Simplex |
| Whole-number answers | Branch and bound, Gomory cuts |
| Transportation | North-west corner, least cost, Vogel, then MODI |
| Assignment | Hungarian |
| Non-linear with equations as limits | **Lagrange multipliers** |
| **Quadratic programming** (squares in the objective, linear limits) | **Wolfe's modified simplex** |

**Lagrange, worked:** make xy largest with x + y = 10. Write L = xy − λ(x + y − 10). Set the slopes to 0: y = λ, x = λ, so x = y = 5 and xy = **25**.

**Dual when variables have no sign limit:** for max cx with Ax ≤ b and x free, the dual is min by with Aᵀy **= c**, y ≥ 0. If x ≥ 0 is given, it is Aᵀy **≥ c**.

## Examples

### Linear programming by corners

The best value is always at a corner of the allowed region. Find the corners and test each one.

**1.** Maximise Z = 4x + 7y with 4x + 2y ≤ 24, 2x + 2y ≤ 18, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (3, 6).
- Test the corners: (0, 0) gives 0; (0, 9) gives 63; (3, 6) gives 54; (6, 0) gives 24
- **Z = 63 at x = 0, y = 9**

</details>

**2.** Maximise Z = 4x + 6y with 3x + 4y ≤ 18, 2x + 2y ≤ 10, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 3).
- Test the corners: (0, 0) gives 0; (0, 9/2) gives 27; (2, 3) gives 26; (5, 0) gives 20
- **Z = 27 at x = 0, y = 9/2**

</details>

**3.** Maximise Z = 4x + 9y with 3x + 3y ≤ 18, 2x + 4y ≤ 20, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 4).
- Test the corners: (0, 0) gives 0; (0, 5) gives 45; (2, 4) gives 44; (6, 0) gives 24
- **Z = 45 at x = 0, y = 5**

</details>

**4.** Maximise Z = 6x + 4y with 2x + 3y ≤ 19, 4x + 3y ≤ 23, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 5).
- Test the corners: (0, 0) gives 0; (0, 19/3) gives 25.33; (2, 5) gives 32; (23/4, 0) gives 34.5
- **Z = 34.5 at x = 23/4, y = 0**

</details>

**5.** Maximise Z = 2x + 7y with 4x + 4y ≤ 24, 4x + 2y ≤ 20, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (4, 2).
- Test the corners: (0, 0) gives 0; (0, 6) gives 42; (4, 2) gives 22; (5, 0) gives 10
- **Z = 42 at x = 0, y = 6**

</details>

**6.** Maximise Z = 7x + 7y with 4x + 3y ≤ 11, 3x + 2y ≤ 8, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 1).
- Test the corners: (0, 0) gives 0; (0, 11/3) gives 25.67; (2, 1) gives 21; (8/3, 0) gives 18.67
- **Z = 25.67 at x = 0, y = 11/3**

</details>

**7.** Maximise Z = 2x + 5y with 4x + 4y ≤ 20, 3x + y ≤ 11, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (3, 2).
- Test the corners: (0, 0) gives 0; (0, 5) gives 25; (3, 2) gives 16; (11/3, 0) gives 7.33
- **Z = 25 at x = 0, y = 5**

</details>

**8.** Maximise Z = 7x + 8y with x + 4y ≤ 19, 2x + 3y ≤ 18, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (3, 4).
- Test the corners: (0, 0) gives 0; (0, 19/4) gives 38; (3, 4) gives 53; (9, 0) gives 63
- **Z = 63 at x = 9, y = 0**

</details>

**9.** Maximise Z = 2x + 2y with 2x + y ≤ 14, x + 2y ≤ 22, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 10).
- Test the corners: (0, 0) gives 0; (0, 11) gives 22; (2, 10) gives 24; (7, 0) gives 14
- **Z = 24 at x = 2, y = 10**

</details>

**10.** Maximise Z = 5x + 5y with 3x + y ≤ 20, 4x + y ≤ 21, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (1, 17).
- Test the corners: (0, 0) gives 0; (0, 20) gives 100; (1, 17) gives 90; (21/4, 0) gives 26.25
- **Z = 100 at x = 0, y = 20**

</details>

**11.** Maximise Z = 2x + 9y with 2x + 3y ≤ 13, 3x + y ≤ 9, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 3).
- Test the corners: (0, 0) gives 0; (0, 13/3) gives 39; (2, 3) gives 31; (3, 0) gives 6
- **Z = 39 at x = 0, y = 13/3**

</details>

**12.** Maximise Z = 4x + 3y with x + y ≤ 9, x + 3y ≤ 17, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (5, 4).
- Test the corners: (0, 0) gives 0; (0, 17/3) gives 17; (5, 4) gives 32; (9, 0) gives 36
- **Z = 36 at x = 9, y = 0**

</details>

**13.** Maximise Z = 7x + 8y with 2x + 4y ≤ 16, 2x + 3y ≤ 14, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (4, 2).
- Test the corners: (0, 0) gives 0; (0, 4) gives 32; (4, 2) gives 44; (7, 0) gives 49
- **Z = 49 at x = 7, y = 0**

</details>

**14.** Maximise Z = 9x + 6y with x + 3y ≤ 23, 4x + 2y ≤ 22, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 7).
- Test the corners: (0, 0) gives 0; (0, 23/3) gives 46; (2, 7) gives 60; (11/2, 0) gives 49.5
- **Z = 60 at x = 2, y = 7**

</details>

**15.** Maximise Z = 6x + 6y with 2x + 3y ≤ 19, 4x + y ≤ 13, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (2, 5).
- Test the corners: (0, 0) gives 0; (0, 19/3) gives 38; (2, 5) gives 42; (13/4, 0) gives 19.5
- **Z = 42 at x = 2, y = 5**

</details>

**16.** Maximise Z = 4x + 5y with x + 3y ≤ 16, x + 4y ≤ 20, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (4, 4).
- Test the corners: (0, 0) gives 0; (0, 5) gives 25; (4, 4) gives 36; (16, 0) gives 64
- **Z = 64 at x = 16, y = 0**

</details>

**17.** Maximise Z = 2x + 7y with 3x + 2y ≤ 13, 4x + 3y ≤ 19, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (1, 5).
- Test the corners: (0, 0) gives 0; (0, 19/3) gives 44.33; (1, 5) gives 37; (13/3, 0) gives 8.67
- **Z = 44.33 at x = 0, y = 19/3**

</details>

**18.** Maximise Z = 2x + 2y with x + 3y ≤ 16, 3x + 2y ≤ 13, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (1, 5).
- Test the corners: (0, 0) gives 0; (0, 16/3) gives 10.67; (1, 5) gives 12; (13/3, 0) gives 8.67
- **Z = 12 at x = 1, y = 5**

</details>

**19.** Maximise Z = 9x + 8y with x + 2y ≤ 19, 2x + 2y ≤ 24, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (5, 7).
- Test the corners: (0, 0) gives 0; (0, 19/2) gives 76; (5, 7) gives 101; (12, 0) gives 108
- **Z = 108 at x = 12, y = 0**

</details>

**20.** Maximise Z = 8x + 5y with 3x + 2y ≤ 13, 3x + 4y ≤ 17, x ≥ 0, y ≥ 0.

<details><summary>Show the working</summary>

- The two lines meet at (3, 2).
- Test the corners: (0, 0) gives 0; (0, 17/4) gives 21.25; (3, 2) gives 34; (13/3, 0) gives 34.67
- **Z = 34.67 at x = 13/3, y = 0**

</details>

### Transportation: first plan

North-west corner starts at the top left and ignores cost. Least cost always takes the cheapest free cell.

**1.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 15, 8, 7; S₂: 4, 8, 6; S₃: 10, 12, 7. Supply is 20, 45, 50. Demand is 30, 45, 40.

<details><summary>Show the working</summary>

- S₁ → D₁: 20 units × 15 = 300
- S₂ → D₁: 10 units × 4 = 40
- S₂ → D₂: 35 units × 8 = 280
- S₃ → D₂: 10 units × 12 = 120
- S₃ → D₃: 40 units × 7 = 280
- **Cost = 1,020**
- This is only a starting plan. It may not be the cheapest.

</details>

**2.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 10, 6, 9; S₂: 5, 6, 15; S₃: 13, 15, 14. Supply is 25, 50, 45. Demand is 20, 45, 55.

<details><summary>Show the working</summary>

- S₁ → D₁: 20 units × 10 = 200
- S₁ → D₂: 5 units × 6 = 30
- S₂ → D₂: 40 units × 6 = 240
- S₂ → D₃: 10 units × 15 = 150
- S₃ → D₃: 45 units × 14 = 630
- **Cost = 1,250**
- This is only a starting plan. It may not be the cheapest.

</details>

**3.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 7, 15, 3; S₂: 7, 6, 14; S₃: 8, 7, 12. Supply is 15, 55, 35. Demand is 40, 40, 25.

<details><summary>Show the working</summary>

- S₁ → D₁: 15 units × 7 = 105
- S₂ → D₁: 25 units × 7 = 175
- S₂ → D₂: 30 units × 6 = 180
- S₃ → D₂: 10 units × 7 = 70
- S₃ → D₃: 25 units × 12 = 300
- **Cost = 830**
- This is only a starting plan. It may not be the cheapest.

</details>

**4.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 13, 14, 5; S₂: 10, 11, 3; S₃: 7, 6, 5. Supply is 20, 50, 50. Demand is 35, 45, 40.

<details><summary>Show the working</summary>

- S₁ → D₁: 20 units × 13 = 260
- S₂ → D₁: 15 units × 10 = 150
- S₂ → D₂: 35 units × 11 = 385
- S₃ → D₂: 10 units × 6 = 60
- S₃ → D₃: 40 units × 5 = 200
- **Cost = 1,055**
- This is only a starting plan. It may not be the cheapest.

</details>

**5.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 8, 13, 2; S₂: 4, 10, 2; S₃: 3, 15, 12. Supply is 50, 50, 30. Demand is 30, 15, 85.

<details><summary>Show the working</summary>

- S₁ → D₁: 30 units × 8 = 240
- S₁ → D₂: 15 units × 13 = 195
- S₁ → D₃: 5 units × 2 = 10
- S₂ → D₃: 50 units × 2 = 100
- S₃ → D₃: 30 units × 12 = 360
- **Cost = 905**
- This is only a starting plan. It may not be the cheapest.

</details>

**6.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 7, 3, 15; S₂: 15, 9, 7; S₃: 1, 2, 3. Supply is 10, 50, 25. Demand is 40, 10, 35.

<details><summary>Show the working</summary>

- S₁ → D₁: 10 units × 7 = 70
- S₂ → D₁: 30 units × 15 = 450
- S₂ → D₂: 10 units × 9 = 90
- S₂ → D₃: 10 units × 7 = 70
- S₃ → D₃: 25 units × 3 = 75
- **Cost = 755**
- This is only a starting plan. It may not be the cheapest.

</details>

**7.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 13, 5, 2; S₂: 8, 11, 12; S₃: 15, 5, 9. Supply is 40, 35, 10. Demand is 15, 20, 50.

<details><summary>Show the working</summary>

- S₁ → D₁: 15 units × 13 = 195
- S₁ → D₂: 20 units × 5 = 100
- S₁ → D₃: 5 units × 2 = 10
- S₂ → D₃: 35 units × 12 = 420
- S₃ → D₃: 10 units × 9 = 90
- **Cost = 815**
- This is only a starting plan. It may not be the cheapest.

</details>

**8.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 8, 1, 11; S₂: 12, 7, 13; S₃: 13, 12, 9. Supply is 45, 10, 55. Demand is 30, 35, 45.

<details><summary>Show the working</summary>

- S₁ → D₁: 30 units × 8 = 240
- S₁ → D₂: 15 units × 1 = 15
- S₂ → D₂: 10 units × 7 = 70
- S₃ → D₂: 10 units × 12 = 120
- S₃ → D₃: 45 units × 9 = 405
- **Cost = 850**
- This is only a starting plan. It may not be the cheapest.

</details>

**9.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 5, 10, 12; S₂: 2, 8, 11; S₃: 2, 9, 10. Supply is 55, 20, 15. Demand is 40, 15, 35.

<details><summary>Show the working</summary>

- S₁ → D₁: 40 units × 5 = 200
- S₁ → D₂: 15 units × 10 = 150
- S₂ → D₃: 20 units × 11 = 220
- S₃ → D₃: 15 units × 10 = 150
- **Cost = 720**
- This is only a starting plan. It may not be the cheapest.

</details>

**10.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 1, 15, 4; S₂: 14, 1, 8; S₃: 2, 11, 13. Supply is 10, 55, 55. Demand is 40, 35, 45.

<details><summary>Show the working</summary>

- S₁ → D₁: 10 units × 1 = 10
- S₂ → D₁: 30 units × 14 = 420
- S₂ → D₂: 25 units × 1 = 25
- S₃ → D₂: 10 units × 11 = 110
- S₃ → D₃: 45 units × 13 = 585
- **Cost = 1,150**
- This is only a starting plan. It may not be the cheapest.

</details>

**11.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 1, 15, 5; S₂: 5, 10, 13; S₃: 15, 4, 10. Supply is 35, 20, 55. Demand is 10, 55, 45.

<details><summary>Show the working</summary>

- S₁ → D₁: 10 units × 1 = 10
- S₁ → D₂: 25 units × 15 = 375
- S₂ → D₂: 20 units × 10 = 200
- S₃ → D₂: 10 units × 4 = 40
- S₃ → D₃: 45 units × 10 = 450
- **Cost = 1,075**
- This is only a starting plan. It may not be the cheapest.

</details>

**12.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 9, 1, 10; S₂: 5, 2, 6; S₃: 12, 10, 4. Supply is 10, 55, 35. Demand is 40, 35, 25.

<details><summary>Show the working</summary>

- S₁ → D₁: 10 units × 9 = 90
- S₂ → D₁: 30 units × 5 = 150
- S₂ → D₂: 25 units × 2 = 50
- S₃ → D₂: 10 units × 10 = 100
- S₃ → D₃: 25 units × 4 = 100
- **Cost = 490**
- This is only a starting plan. It may not be the cheapest.

</details>

**13.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 2, 9, 15; S₂: 14, 4, 7; S₃: 8, 6, 14. Supply is 50, 35, 35. Demand is 40, 15, 65.

<details><summary>Show the working</summary>

- S₁ → D₁: 40 units × 2 = 80
- S₁ → D₂: 10 units × 9 = 90
- S₂ → D₂: 5 units × 4 = 20
- S₂ → D₃: 30 units × 7 = 210
- S₃ → D₃: 35 units × 14 = 490
- **Cost = 890**
- This is only a starting plan. It may not be the cheapest.

</details>

**14.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 4, 5, 7; S₂: 6, 13, 8; S₃: 3, 13, 2. Supply is 45, 35, 25. Demand is 45, 25, 35.

<details><summary>Show the working</summary>

- S₁ → D₁: 45 units × 4 = 180
- S₂ → D₂: 25 units × 13 = 325
- S₂ → D₃: 10 units × 8 = 80
- S₃ → D₃: 25 units × 2 = 50
- **Cost = 635**
- This is only a starting plan. It may not be the cheapest.

</details>

**15.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 5, 12, 3; S₂: 4, 6, 15; S₃: 4, 7, 10. Supply is 55, 30, 55. Demand is 45, 45, 50.

<details><summary>Show the working</summary>

- S₁ → D₁: 45 units × 5 = 225
- S₁ → D₂: 10 units × 12 = 120
- S₂ → D₂: 30 units × 6 = 180
- S₃ → D₂: 5 units × 7 = 35
- S₃ → D₃: 50 units × 10 = 500
- **Cost = 1,060**
- This is only a starting plan. It may not be the cheapest.

</details>

**16.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 12, 10, 4; S₂: 5, 2, 13; S₃: 15, 9, 3. Supply is 35, 55, 20. Demand is 50, 40, 20.

<details><summary>Show the working</summary>

- S₁ → D₁: 35 units × 12 = 420
- S₂ → D₁: 15 units × 5 = 75
- S₂ → D₂: 40 units × 2 = 80
- S₃ → D₃: 20 units × 3 = 60
- **Cost = 635**
- This is only a starting plan. It may not be the cheapest.

</details>

**17.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 5, 3, 7; S₂: 11, 14, 10; S₃: 5, 9, 12. Supply is 20, 30, 45. Demand is 15, 50, 30.

<details><summary>Show the working</summary>

- S₁ → D₁: 15 units × 5 = 75
- S₁ → D₂: 5 units × 3 = 15
- S₂ → D₂: 30 units × 14 = 420
- S₃ → D₂: 15 units × 9 = 135
- S₃ → D₃: 30 units × 12 = 360
- **Cost = 1,005**
- This is only a starting plan. It may not be the cheapest.

</details>

**18.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 3, 10, 7; S₂: 14, 6, 13; S₃: 1, 2, 13. Supply is 25, 45, 45. Demand is 55, 40, 20.

<details><summary>Show the working</summary>

- S₁ → D₁: 25 units × 3 = 75
- S₂ → D₁: 30 units × 14 = 420
- S₂ → D₂: 15 units × 6 = 90
- S₃ → D₂: 25 units × 2 = 50
- S₃ → D₃: 20 units × 13 = 260
- **Cost = 895**
- This is only a starting plan. It may not be the cheapest.

</details>

**19.** Find the first plan and its cost by the least cost method. Costs are S₁: 14, 10, 6; S₂: 7, 5, 15; S₃: 9, 2, 1. Supply is 40, 50, 50. Demand is 45, 35, 60.

<details><summary>Show the working</summary>

- S₃ → D₃: 50 units × 1 = 50
- S₂ → D₂: 35 units × 5 = 175
- S₁ → D₃: 10 units × 6 = 60
- S₂ → D₁: 15 units × 7 = 105
- S₁ → D₁: 30 units × 14 = 420
- **Cost = 810**
- This is only a starting plan. It may not be the cheapest.

</details>

**20.** Find the first plan and its cost by the north-west corner method. Costs are S₁: 3, 11, 13; S₂: 14, 6, 2; S₃: 15, 12, 4. Supply is 10, 15, 50. Demand is 15, 35, 25.

<details><summary>Show the working</summary>

- S₁ → D₁: 10 units × 3 = 30
- S₂ → D₁: 5 units × 14 = 70
- S₂ → D₂: 10 units × 6 = 60
- S₃ → D₂: 25 units × 12 = 300
- S₃ → D₃: 25 units × 4 = 100
- **Cost = 560**
- This is only a starting plan. It may not be the cheapest.

</details>

### Assignment problem

This is the Hungarian method. Each answer was checked against all six possible ways.

**1.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 3, 7, 5; B: 10, 3, 6; C: 10, 3, 12.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 4, 2; 7, 0, 3; 7, 0, 9
- Then out of each column: 0, 4, 0; 7, 0, 1; 7, 0, 7
- The zeros are not enough for all three, so cover them with the fewest lines and adjust once more.
- **A does job 1, B does job 3, C does job 2**: 3 + 6 + 3 = **12**

</details>

**2.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 16, 18, 13; B: 13, 17, 13; C: 11, 14, 18.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 3, 5, 0; 0, 4, 0; 0, 3, 7
- Then out of each column: 3, 2, 0; 0, 1, 0; 0, 0, 7
- Choose one zero in each row and column.
- **A does job 3, B does job 1, C does job 2**: 13 + 13 + 14 = **40**

</details>

**3.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 2, 9, 2; B: 8, 17, 1; C: 19, 15, 8.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 7, 0; 7, 16, 0; 11, 7, 0
- Then out of each column: 0, 0, 0; 7, 9, 0; 11, 0, 0
- Choose one zero in each row and column.
- **A does job 1, B does job 3, C does job 2**: 2 + 1 + 15 = **18**

</details>

**4.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 2, 13, 8; B: 3, 17, 14; C: 7, 8, 7.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 11, 6; 0, 14, 11; 0, 1, 0
- Then out of each column: 0, 10, 6; 0, 13, 11; 0, 0, 0
- The zeros are not enough for all three, so cover them with the fewest lines and adjust once more.
- **A does job 3, B does job 1, C does job 2**: 8 + 3 + 8 = **19**

</details>

**5.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 14, 6, 10; B: 11, 1, 4; C: 14, 10, 11.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 8, 0, 4; 10, 0, 3; 4, 0, 1
- Then out of each column: 4, 0, 3; 6, 0, 2; 0, 0, 0
- The zeros are not enough for all three, so cover them with the fewest lines and adjust once more.
- **A does job 2, B does job 3, C does job 1**: 6 + 4 + 14 = **24**

</details>

**6.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 12, 20, 7; B: 8, 15, 6; C: 6, 8, 10.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 5, 13, 0; 2, 9, 0; 0, 2, 4
- Then out of each column: 5, 11, 0; 2, 7, 0; 0, 0, 4
- The zeros are not enough for all three, so cover them with the fewest lines and adjust once more.
- **A does job 3, B does job 1, C does job 2**: 7 + 8 + 8 = **23**

</details>

**7.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 18, 6, 15; B: 7, 10, 5; C: 14, 16, 19.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 12, 0, 9; 2, 5, 0; 0, 2, 5
- Then out of each column: 12, 0, 9; 2, 5, 0; 0, 2, 5
- Choose one zero in each row and column.
- **A does job 2, B does job 3, C does job 1**: 6 + 5 + 14 = **25**

</details>

**8.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 20, 4, 13; B: 3, 9, 2; C: 9, 10, 11.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 16, 0, 9; 1, 7, 0; 0, 1, 2
- Then out of each column: 16, 0, 9; 1, 7, 0; 0, 1, 2
- Choose one zero in each row and column.
- **A does job 2, B does job 3, C does job 1**: 4 + 2 + 9 = **15**

</details>

**9.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 9, 5, 3; B: 20, 14, 15; C: 16, 16, 3.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 6, 2, 0; 6, 0, 1; 13, 13, 0
- Then out of each column: 0, 2, 0; 0, 0, 1; 7, 13, 0
- Choose one zero in each row and column.
- **A does job 1, B does job 2, C does job 3**: 9 + 14 + 3 = **26**

</details>

**10.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 16, 9, 18; B: 12, 4, 9; C: 8, 13, 18.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 7, 0, 9; 8, 0, 5; 0, 5, 10
- Then out of each column: 7, 0, 4; 8, 0, 0; 0, 5, 5
- Choose one zero in each row and column.
- **A does job 2, B does job 3, C does job 1**: 9 + 9 + 8 = **26**

</details>

**11.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 14, 16, 19; B: 6, 9, 2; C: 8, 12, 14.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 2, 5; 4, 7, 0; 0, 4, 6
- Then out of each column: 0, 0, 5; 4, 5, 0; 0, 2, 6
- Choose one zero in each row and column.
- **A does job 2, B does job 3, C does job 1**: 16 + 2 + 8 = **26**

</details>

**12.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 16, 17, 10; B: 17, 13, 9; C: 16, 7, 8.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 6, 7, 0; 8, 4, 0; 9, 0, 1
- Then out of each column: 0, 7, 0; 2, 4, 0; 3, 0, 1
- Choose one zero in each row and column.
- **A does job 1, B does job 3, C does job 2**: 16 + 9 + 7 = **32**

</details>

**13.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 6, 18, 7; B: 12, 15, 19; C: 16, 1, 2.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 12, 1; 0, 3, 7; 15, 0, 1
- Then out of each column: 0, 12, 0; 0, 3, 6; 15, 0, 0
- Choose one zero in each row and column.
- **A does job 3, B does job 1, C does job 2**: 7 + 12 + 1 = **20**

</details>

**14.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 18, 4, 20; B: 17, 9, 6; C: 16, 7, 14.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 14, 0, 16; 11, 3, 0; 9, 0, 7
- Then out of each column: 5, 0, 16; 2, 3, 0; 0, 0, 7
- Choose one zero in each row and column.
- **A does job 2, B does job 3, C does job 1**: 4 + 6 + 16 = **26**

</details>

**15.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 4, 14, 7; B: 10, 7, 17; C: 1, 8, 16.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 10, 3; 3, 0, 10; 0, 7, 15
- Then out of each column: 0, 10, 0; 3, 0, 7; 0, 7, 12
- Choose one zero in each row and column.
- **A does job 3, B does job 2, C does job 1**: 7 + 7 + 1 = **15**

</details>

**16.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 19, 16, 20; B: 7, 14, 1; C: 12, 15, 9.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 3, 0, 4; 6, 13, 0; 3, 6, 0
- Then out of each column: 0, 0, 4; 3, 13, 0; 0, 6, 0
- Choose one zero in each row and column.
- **A does job 2, B does job 3, C does job 1**: 16 + 1 + 12 = **29**

</details>

**17.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 3, 14, 12; B: 14, 18, 13; C: 11, 3, 2.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 11, 9; 1, 5, 0; 9, 1, 0
- Then out of each column: 0, 10, 9; 1, 4, 0; 9, 0, 0
- Choose one zero in each row and column.
- **A does job 1, B does job 3, C does job 2**: 3 + 13 + 3 = **19**

</details>

**18.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 5, 14, 5; B: 1, 3, 18; C: 2, 9, 12.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 9, 0; 0, 2, 17; 0, 7, 10
- Then out of each column: 0, 7, 0; 0, 0, 17; 0, 5, 10
- Choose one zero in each row and column.
- **A does job 3, B does job 2, C does job 1**: 5 + 3 + 2 = **10**

</details>

**19.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 2, 18, 3; B: 14, 18, 8; C: 1, 17, 15.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 0, 16, 1; 6, 10, 0; 0, 16, 14
- Then out of each column: 0, 6, 1; 6, 0, 0; 0, 6, 14
- The zeros are not enough for all three, so cover them with the fewest lines and adjust once more.
- **A does job 3, B does job 2, C does job 1**: 3 + 18 + 1 = **22**

</details>

**20.** Give three jobs to three workers at the lowest cost. The costs for jobs 1, 2, 3 are: A: 3, 2, 12; B: 14, 1, 14; C: 17, 8, 9.

<details><summary>Show the working</summary>

- Take the smallest number out of each row: 1, 0, 10; 13, 0, 13; 9, 0, 1
- Then out of each column: 0, 0, 9; 12, 0, 12; 8, 0, 0
- Choose one zero in each row and column.
- **A does job 1, B does job 2, C does job 3**: 3 + 1 + 9 = **13**

</details>

## Remember

### Which model?

```mermaid
flowchart TD
  P[Best use of limited resources] --> L{What is being decided?}
  L -->|Amounts, fractions allowed| A[Linear programming]
  L -->|Whole numbers or yes and no| B[Integer programming]
  L -->|Goods from sources to places| C[Transportation]
  L -->|One worker for one job| D[Assignment]
  L -->|When to do each task| E[PERT-CPM]
```

### Linear programming: the model

**Start here.** You want the largest profit or the smallest cost, but resources are limited. If all the rules are straight-line formulas, it is a linear programme (LP).

**Story.** A workshop makes tables (x) and chairs (y). Profit is ₹4 and ₹3 (hundreds). Wood: 2x + y ≤ 10. Labour: x + 3y ≤ 15.

- **Decision variables:** x, y ≥ 0.
- **Objective:** maximise z = 4x + 3y.
- **Constraints:** the two limits.

### Graphical solution

Draw each limit as a line. The area that satisfies all of them is the **feasible region**.

![Feasible region with corners (0,0), (5,0), (3,4) and (0,5)](/assets/diagrams/lp-feasible-region.svg)

> If an LP has a best solution, at least one **corner** gives it.

The best corner is (3, 4), with **z = 24**.

| Special case | On the graph | In simplex |
|---|---|---|
| Many best solutions | Objective is parallel to an edge | A non-basic variable has 0 in the final z-row |
| Unbounded | z can grow for ever | Entering column has no positive entry |
| Infeasible | No common area | An artificial variable stays positive |
| Degenerate | Extra line through a corner | A basic variable is 0 |

**Trap.** An unbounded *region* need not mean an unbounded *solution*. Minimising over it may be fine.

### Simplex method

**Start here.** Simplex walks from corner to corner and improves z each time.

First change ≤ into = by adding a **slack** (unused amount): 2x + y + s₁ = 10 and x + 3y + s₂ = 15. For ≥, subtract a *surplus* and add an *artificial* variable (Big-M or two-phase method).

**Start:** x = y = 0

| Basis | x | y | s₁ | s₂ | Value | Ratio |
|---|---|---|---|---|---|---|
| s₁ | **2** | 1 | 1 | 0 | 10 | 5 ← leaves |
| s₂ | 1 | 3 | 0 | 1 | 15 | 15 |
| z | **−4** | −3 | 0 | 0 | 0 | |

1. **Entering:** the most negative number in the z-row (−4), so x.
2. **Leaving:** the smallest ratio value ÷ *positive* entry (5), so s₁.
3. Make the pivot 1 and the rest of its column 0.

| Basis | x | y | s₁ | s₂ | Value | Ratio |
|---|---|---|---|---|---|---|
| x | 1 | 0.5 | 0.5 | 0 | 5 | 10 |
| s₂ | 0 | **2.5** | −0.5 | 1 | 10 | 4 ← leaves |
| z | 0 | **−1** | 2 | 0 | 20 | |

| Basis | x | y | s₁ | s₂ | Value |
|---|---|---|---|---|---|
| x | 1 | 0 | 0.6 | −0.2 | **3** |
| y | 0 | 1 | −0.2 | 0.4 | **4** |
| z | 0 | 0 | 1.8 | 0.4 | **24** |

There is no negative number in the z-row, so this is the best. It matches the graph.

**Exam facts.** With n variables and m equations there are at most C(n, m) basic solutions. The smallest ratio keeps the solution feasible. **Bland's rule** stops cycling.

### Duality

**Start here.** Every LP has a partner. The first asks "what should I make?" The dual asks "what is each unit of resource worth?"

| Primal (max) | Dual (min) |
|---|---|
| max 4x + 3y | min 10u + 15v |
| 2x + y ≤ 10 | u ≥ 0 |
| x + 3y ≤ 15 | v ≥ 0 |
| x ≥ 0 | 2u + v ≥ 4 |
| y ≥ 0 | u + 3v ≥ 3 |

- The dual solution is under the slacks in the final table: u = 1.8, v = 0.4. Check: 18 + 6 = **24**.
- **Weak duality:** each feasible dual value ≥ each feasible primal value (for a max primal). **Strong duality:** the best values are equal.
- **Complementary slackness:** a limit that is not fully used has price 0.
- An unbounded primal means an infeasible dual. The reverse is not always true, as both can be infeasible.
- The dual of the dual is the primal. An *equality* in one is an *unrestricted* variable in the other.

### Dual simplex method

Use it when the z-row is already fine but some **value is negative**. No artificial variables are needed.

**Example.** Minimise 2x + 3y with x + y ≥ 4 and x + 3y ≥ 6. Multiply the limits by −1:

| Basis | x | y | s₁ | s₂ | Value |
|---|---|---|---|---|---|
| s₁ | −1 | −1 | 1 | 0 | −4 |
| s₂ | −1 | **−3** | 0 | 1 | **−6** ← leaves |
| Cost | 2 | 3 | 0 | 0 | |

1. **Leaving first:** the most negative value, s₂.
2. **Entering:** the smallest ∣cost ÷ negative entry∣: 2/1 = 2, 3/3 = 1, so y.
3. After this pivot s₁ = −2, so s₁ leaves. Then x enters (ratios 1.5 and 3).

Result: x = 3, y = 1, cost **9**.

| | Simplex | Dual simplex |
|---|---|---|
| Keeps | Feasible values | Optimal z-row |
| Works towards | Optimal z-row | Feasible values |
| Chooses first | Entering variable | Leaving variable |

### Sensitivity analysis

**Start here.** How much can the numbers change before the plan changes?

| Change | Workshop example | Result |
|---|---|---|
| Profit of a table | Best corner stays (3, 4) | while it is from **1 to 6** |
| Wood available | The same products are made | while it is from **5 to 30** |
| One more unit of wood | Shadow price | z rises by **1.8** |

**Why 1 to 6?** The slope ratio c₁/3 must stay between those of the two limits, 1/3 and 2.

### Integer programming

**Start here.** You cannot build 3.75 machines. Rounding the LP answer may break a limit or miss the best one.

**Branch and bound.** Maximise 5x + 4y with x + y ≤ 5 and 10x + 6y ≤ 45, whole numbers only.

```mermaid
flowchart TD
  A["LP: x = 3.75, y = 1.25, z = 23.75"] -->|x ≤ 3| B["x = 3, y = 2, z = 23: whole"]
  A -->|x ≥ 4| C["x = 4, y = 0.83, z = 23.33"]
  C -->|y ≤ 0| D["x = 4.5, z = 22.5: worse, stop"]
  C -->|y ≥ 1| E[Infeasible]
```

The answer is x = 3, y = 2, **z = 23**. For a maximum, the LP value is an **upper bound**. Since all profits here are whole numbers, 23.33 already shows that nothing beats 23.

**Gomory's cutting plane** adds a limit that removes the fraction but no whole-number point. **0-1 programming** is for yes/no choices. Integer programming is NP-hard.

### Transportation

**Start here.** Send goods from factories to shops at the least cost. Balanced means total supply = total demand. If not, add a **dummy** row or column with cost 0.

| | D1 | D2 | D3 | Supply |
|---|---|---|---|---|
| S1 | 4 | 6 | 8 | 20 |
| S2 | 5 | 3 | 7 | 30 |
| S3 | 6 | 5 | 4 | 25 |
| Demand | 10 | 25 | 40 | 75 |

**Step 1: a first plan**

| Method | Idea | Cost here |
|---|---|---|
| North-west corner | Fill from the top left; ignores cost | 350 |
| Least cost | Cheapest cell first | 330 |
| Vogel (VAM) | Largest penalty (second lowest − lowest) first | 330 |

The least-cost plan: S2–D2 25, S1–D1 10, S3–D3 25, S2–D3 5, S1–D3 10.

**Step 2: test it (MODI).** For used cells, uᵢ + vⱼ = cᵢⱼ. With u₁ = 0: v₁ = 4, v₃ = 8, u₂ = −1, v₂ = 4, u₃ = −4. For unused cells find cᵢⱼ − uᵢ − vⱼ:

| Cell | Value |
|---|---|
| S1–D2 | 6 − 0 − 4 = 2 |
| S2–D1 | 5 + 1 − 4 = 2 |
| S3–D1 | 6 + 4 − 4 = 6 |
| S3–D2 | 5 + 4 − 4 = 5 |

None is negative, so **330 is the best**. If one were negative, shift goods along a closed loop.

**Exam fact.** A non-degenerate plan uses **m + n − 1** cells (here 5). Fewer means *degenerate*: put a tiny ε in an empty cell.

### Assignment

**Start here.** n workers, n jobs, one each. It is a transportation problem in which every supply and demand is 1. There are n! ways, so use the **Hungarian method**.

| | J1 | J2 | J3 |
|---|---|---|---|
| W1 | 9 | 2 | 7 |
| W2 | 6 | 4 | 3 |
| W3 | 5 | 8 | 1 |

1. Subtract the smallest number of each row: (7, 0, 5), (3, 1, 0), (4, 7, 0).
2. Subtract the smallest number of each column (3, 0, 0): (4, 0, 5), (0, 1, 0), (1, 7, 0).
3. Choose one zero in each row and column: W1–J2, W2–J1, W3–J3.

Cost = 2 + 6 + 1 = **9**.

If fewer than n lines cover all zeros, subtract the smallest uncovered number from the uncovered cells, add it where two lines cross, and try again. **To maximise,** subtract every entry from the largest first.

### PERT and CPM

**Start here.** Some tasks must wait for others. The *longest* chain decides when the project ends.

| Task | After | Days |
|---|---|---|
| A | – | 3 |
| B | – | 4 |
| C | A | 5 |
| D | A, B | 2 |
| E | C | 4 |
| F | D | 3 |

```mermaid
flowchart LR
  S([Start]) --> A["A: 3"]
  S --> B["B: 4"]
  A --> C["C: 5"]
  A --> D["D: 2"]
  B --> D
  C --> E["E: 4"]
  D --> F["F: 3"]
  E --> Z([End])
  F --> Z
  style A fill:#f9d5b8
  style C fill:#f9d5b8
  style E fill:#f9d5b8
```

This is *activity on node*. In *activity on arrow*, tasks are arrows, and a dotted **dummy** arrow of 0 days shows a pure dependency.

- **Forward pass:** earliest start ES = largest EF before it; EF = ES + time.
- **Backward pass:** latest finish LF = smallest LS after it; LS = LF − time.

| Task | ES | EF | LS | LF | Total float | Free float |
|---|---|---|---|---|---|---|
| **A** | 0 | 3 | 0 | 3 | **0** | 0 |
| B | 0 | 4 | 3 | 7 | 3 | 0 |
| **C** | 3 | 8 | 3 | 8 | **0** | 0 |
| D | 4 | 6 | 7 | 9 | 3 | 0 |
| **E** | 8 | 12 | 8 | 12 | **0** | 0 |
| F | 6 | 9 | 9 | 12 | 3 | 3 |

The **critical path** is A, C, E with **12 days**. Its float is 0.

- **Total float** = LS − ES: delay without delaying the *project*.
- **Free float** = ES of the next task − EF: delay without delaying the *next task*. Free ≤ total.

| | CPM | PERT |
|---|---|---|
| Time | One known value | Three estimates |
| Suits | Construction, repeated work | Research, new work |
| Centred on | Activities, cost | Events, probability |

**PERT formulas.** Expected time = (a + 4m + b)/6. Variance = ((b − a)/6)². For a = 2, m = 5, b = 14: expected 36/6 = **6**, variance **4**. *Add variances* along the critical path, not standard deviations. Then z = (target − expected)/σ.

#### Resource levelling

Suppose C and D need the same engineer. C runs on days 4 to 8 and D on days 5 and 6, so they clash. D can wait at most 3 days without a delay, which moves it only to days 8 and 9, and day 8 still clashes. D must start on day 9, so F ends on day 13. The project now takes **13 days**.

- **Levelling:** resources are limited, so the end date *may* move.
- **Smoothing:** the end date is fixed, and only float is used.

#### Time and cost (crashing)

Direct cost rises when a task is hurried. Indirect cost (rent, supervision) falls when the project is shorter.

> Cost slope = (crash cost − normal cost) ÷ (normal time − crash time)

**Rule:** shorten the **cheapest critical** task first, and check for new critical paths after each day.

**Worked example.** The slopes per day are C ₹250 (up to 2 days), E ₹300 (1 day), A ₹400 (1 day). Indirect cost is ₹350 a day.

| Step | Extra cost | Saved | Project |
|---|---|---|---|
| C by 1 day | 250 | 350 | 11 days |
| C by 1 more | 250 | 350 | 10 days |
| E by 1 day | 300 | 350 | 9 days |
| A by 1 day | 400 | 350 | Not worth it |

The best length is **9 days**, with a net saving of ₹250. Now B, D, F is critical too, so any further cut must shorten both paths.

## Recall

**An LP has a corner solution of (2, 3) and an equally good one at (4, 1). How many best solutions are there?**

**Infinitely many**: every point on the line between them.

---

**A balanced 4 × 5 transportation plan uses 7 cells. Is it degenerate?**

**Yes**. It needs 4 + 5 − 1 = 8.

---

**For a = 4, m = 7, b = 16, find the PERT time and variance.**

**8 and 4**. (4 + 28 + 16)/6 = 8 and (12/6)² = 4.

---

**A constraint is not fully used at the best solution. What is its shadow price?**

**0**, by complementary slackness.
