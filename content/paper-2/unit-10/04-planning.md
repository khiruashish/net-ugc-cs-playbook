# Planning

Choosing a series of actions to reach a goal

## Start

### The idea in one minute

To make tea you need hot water, and for that a filled kettle. You think backwards from the goal and then act forwards. That is planning.

### Words you need first

| Word | Meaning |
|---|---|
| **Goal** | what must be true at the end |
| **Precondition** | what must be true before an action |
| **Effect** | what the action changes |
| **Operator** | an action with both |
| **Plan** | actions in order |

### The whole picture

```mermaid
flowchart LR
N0["Fill the kettle"]
N1["Boil water"]
N2["Put in tea"]
N3["Pour"]
N4["Tea is ready"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Components of a planning system

Choose an action, carry it out in thought, notice success, notice dead ends, repair.

**Where it is used**

- Robots, factories, space missions

### STRIPS: the basics

Each action has three lists: precondition, add, delete.

**Example:** Pick up A: needs hand empty and A free. Add: holding A. Delete: hand empty, A on the table.

**Advantages**

- Simple and clear

**Disadvantages and limits**

- Cannot express time or uncertainty

### Goal stack planning: the basics

Put goals on a pile and solve the top one first.

**Disadvantages and limits**

- Solving one goal may destroy another

### Linear and non-linear planning

Linear: one goal after another. Non-linear: steps of several goals are mixed.

**Advantages**

- **Linear:** simple, little searching
- **Non-linear:** finds better plans

**Disadvantages and limits**

- **Linear:** may miss short plans
- **Non-linear:** much larger search

> **Common mistake:** The Sussman anomaly: three blocks that a linear planner cannot stack in the best way.

### Hierarchical planning: the basics

First the large steps, then the details.

**Picture it:** Holiday: book, travel, stay. Only later: which bus to the station?

**Advantages**

- Less searching

### Partial order planning: the basics

Fix the order only where needed.

**Example:** Left sock before left shoe, right sock before right shoe; left or right first does not matter.

**Advantages**

- Flexible; steps can run in parallel

**Disadvantages and limits**

- More complicated to manage

## Lesson

### First walk-through

**Planning** finds a list of actions that leads from the present to a goal. Search looks at whole states; planning looks at what each action needs and changes.

**STRIPS** describes an action in three parts:

- **Preconditions:** what must be true first.
- **Add list:** what becomes true.
- **Delete list:** what stops being true.

**Worked example.** Blocks world, action Stack(A, B). Preconditions: holding A, B is clear. Add: A on B, hand empty, A clear. Delete: holding A, B clear.

**Worked example.** Goal: A on B. Start: both on the table, hand empty. Plan: PickUp(A), Stack(A, B).

**Ways to plan:**

- **Forward (progression):** begin at the start and apply actions.
- **Backward (regression):** begin at the goal and ask what is needed.
- **Goal stack planning:** keep unfinished goals on a stack.
- **Partial-order (non-linear) planning:** fix the order only where necessary. Socks before shoes, but left or right first does not matter. This is the **least commitment** idea.
- **Hierarchical planning:** first the big steps, then the details.
- **Reactive planning:** decide while acting, when the world keeps changing.

**Sussman anomaly:** a blocks problem in which finishing one goal undoes the other. It shows why goals cannot always be handled one after another.

**Threat:** an action that spoils something another action needs. Fix by moving it earlier (**demotion**) or later (**promotion**).

**Frame problem:** how to state everything that does **not** change. STRIPS handles it by assuming only listed things change.

**Conditional planning** prepares for "if it rains". **Replanning** makes a new plan when something goes wrong.

**Exam tip.** STRIPS: Stanford Research Institute Problem Solver. PDDL is the common planning language.

**Quick check.** Getting dressed with socks and shoes in any left/right order suits which planning?

<details>
<summary>Show the answer</summary>

Partial-order.

</details>

### Parts of a planning system

Choose a rule → apply it → notice a solution → notice a dead end → repair an almost right plan. The hard part is that goals affect each other.

### STRIPS in the blocks world, worked

**Predicates:** On(x, y), OnTable(x), Clear(x), Holding(x), HandEmpty.

```mermaid
flowchart TD
  A["Before: on(A, table), clear(A), clear(B), handempty"] -->|"PICKUP(A)"| B["holding(A), clear(B)"]
  B -->|"STACK(A, B)"| C["on(A, B), clear(A), handempty"]
```

| Action | Needs | Adds | Removes |
|---|---|---|---|
| PickUp(x) | Clear(x), OnTable(x), HandEmpty | Holding(x) | OnTable(x), HandEmpty, Clear(x) |
| PutDown(x) | Holding(x) | OnTable(x), HandEmpty, Clear(x) | Holding(x) |
| Stack(x, y) | Holding(x), Clear(y) | On(x, y), HandEmpty, Clear(x) | Holding(x), Clear(y) |
| Unstack(x, y) | On(x, y), Clear(x), HandEmpty | Holding(x), Clear(y) | On(x, y), HandEmpty, Clear(x) |

**Worked example.** Start: B on A, A on the table. Goal: A on B. Plan: Unstack(B, A), PutDown(B), PickUp(A), Stack(A, B): 4 steps.

### Goal stack planning

Put the goal on a stack. If the top is a goal that is not true, replace it with an action that gives it, and push that action's needs. If the top is an action whose needs are met, do it. It is simple, but it finishes one goal before the next, so it is a **linear** planner.

### Linear and non-linear planning: the Sussman anomaly

Start: C is on A; A and B are on the table. Goal: A on B **and** B on C.

- Do "A on B" first: move C away, put A on B. For "B on C" you must take A off again.
- Do "B on C" first: B sits on C, which sits on A. For "A on B" you must undo it.

**Best plan mixes them:** Unstack(C, A), PutDown(C), PickUp(B), Stack(B, C), PickUp(A), Stack(A, B).

A **non-linear** planner works on several goals together.

### Partial order planning

Keep only the necessary order.

```mermaid
flowchart LR
  S[Start] --> L1[Left sock] --> L2[Left shoe] --> F[Finish]
  S --> R1[Right sock] --> R2[Right shoe] --> F
```

One partial plan stands for **6** full orders. A **causal link** says "this action gives what that one needs". An action that could break it is a **threat** and must move before or after.

### Hierarchical planning

```mermaid
flowchart TD
  A["Travel to Delhi"] --> B["Book a ticket"]
  A --> C["Go to the station"]
  A --> D["Take the train"]
  B --> E["Choose a train"]
  B --> F["Pay"]
```

Plan the big steps first: "go to Delhi" → buy a ticket, reach the station, travel. Then open each step. **HTN** (hierarchical task network) planners do this. **ABSTRIPS** ranked the needs by importance and handled the critical ones first.

### Planning graphs

A **planning graph** is made of levels by turns: facts (S₀), actions (A₀), facts (S₁), actions (A₁), and so on.

```mermaid
flowchart LR
  S0["S0: have cake"] --> A0["A0: eat"] --> S1["S1: eaten, not have cake"]
  S0 -->|no action| S1b["S1: have cake"]
```

**Mutex** links join things that cannot be true or done together. Facts only grow from level to level, so the graph stops changing at some point (**levels off**). **GRAPHPLAN** takes a plan out of it. The level where a goal first appears never overestimates the work, so it is a good **heuristic**.

**Ignore delete lists:** another heuristic. Pretend that actions never undo anything; the easier problem gives a guess.

### Planning when you cannot see everything

| Planning | When |
|---|---|
| Classical | Everything is known and certain |
| **Conformant** (sensorless) | No observations at all: a plan that always works |
| **Contingency** | Observe, then branch: if door shut, open it |
| **Replanning / online** | Watch while acting and plan again if needed |
| Hierarchical | Big steps first, then small ones |

**A classical problem has:** initial state, actions, goal.

## Examples

### Plans in the blocks world

Pickup takes a block from the table, and Unstack takes it from another block. Each plan is a shortest one, found by searching all states. Another plan of the same length may also be correct.

**1.** Start: B on the table; A on C on the table. Goal: A on the table; C on B on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, C), then Putdown(A)
- Pickup(C), then Stack(C, B)
- **4 actions**, that is 2 moves

</details>

**2.** Start: C on A on B on the table. Goal: B on A on the table; C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(C, A), then Putdown(C)
- Unstack(A, B), then Putdown(A)
- Pickup(B), then Stack(B, A)
- **6 actions**, that is 3 moves

</details>

**3.** Start: A on the table; C on the table; B on D on the table. Goal: C on D on A on the table; B on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(B, D), then Putdown(B)
- Pickup(D), then Stack(D, A)
- Pickup(C), then Stack(C, D)
- **6 actions**, that is 3 moves

</details>

**4.** Start: C on A on the table; B on the table; D on the table. Goal: B on A on the table; C on the table; D on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(C, A), then Putdown(C)
- Pickup(B), then Stack(B, A)
- **4 actions**, that is 2 moves

</details>

**5.** Start: A on B on C on the table. Goal: A on the table; B on the table; C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, B), then Putdown(A)
- Unstack(B, C), then Putdown(B)
- **4 actions**, that is 2 moves

</details>

**6.** Start: A on B on C on the table. Goal: B on C on A on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, B), then Putdown(A)
- Unstack(B, C), then Putdown(B)
- Pickup(C), then Stack(C, A)
- Pickup(B), then Stack(B, C)
- **8 actions**, that is 4 moves

</details>

**7.** Start: B on the table; A on C on the table. Goal: C on A on B on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, C), then Stack(A, B)
- Pickup(C), then Stack(C, A)
- **4 actions**, that is 2 moves

</details>

**8.** Start: A on C on B on the table. Goal: B on A on the table; C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, C), then Putdown(A)
- Unstack(C, B), then Putdown(C)
- Pickup(B), then Stack(B, A)
- **6 actions**, that is 3 moves

</details>

**9.** Start: B on A on the table; C on the table; D on the table. Goal: A on B on the table; C on the table; D on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(B, A), then Putdown(B)
- Pickup(A), then Stack(A, B)
- **4 actions**, that is 2 moves

</details>

**10.** Start: B on the table; A on C on the table. Goal: C on A on the table; B on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, C), then Putdown(A)
- Pickup(C), then Stack(C, A)
- **4 actions**, that is 2 moves

</details>

**11.** Start: B on the table; A on C on the table; D on the table. Goal: B on the table; A on C on D on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, C), then Putdown(A)
- Pickup(C), then Stack(C, D)
- Pickup(A), then Stack(A, C)
- **6 actions**, that is 3 moves

</details>

**12.** Start: D on A on B on the table; C on the table. Goal: A on the table; B on D on C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(D, A), then Stack(D, C)
- Unstack(A, B), then Putdown(A)
- Pickup(B), then Stack(B, D)
- **6 actions**, that is 3 moves

</details>

**13.** Start: B on A on the table; C on the table; D on the table. Goal: D on A on the table; B on C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(B, A), then Stack(B, C)
- Pickup(D), then Stack(D, A)
- **4 actions**, that is 2 moves

</details>

**14.** Start: A on C on B on the table. Goal: A on B on the table; C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, C), then Putdown(A)
- Unstack(C, B), then Putdown(C)
- Pickup(A), then Stack(A, B)
- **6 actions**, that is 3 moves

</details>

**15.** Start: A on C on B on the table. Goal: A on B on C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, C), then Putdown(A)
- Unstack(C, B), then Putdown(C)
- Pickup(B), then Stack(B, C)
- Pickup(A), then Stack(A, B)
- **8 actions**, that is 4 moves

</details>

**16.** Start: A on B on C on the table. Goal: C on A on the table; B on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, B), then Putdown(A)
- Unstack(B, C), then Putdown(B)
- Pickup(C), then Stack(C, A)
- **6 actions**, that is 3 moves

</details>

**17.** Start: C on A on the table; B on the table. Goal: A on B on the table; C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(C, A), then Putdown(C)
- Pickup(A), then Stack(A, B)
- **4 actions**, that is 2 moves

</details>

**18.** Start: B on A on the table; C on the table. Goal: B on C on A on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(B, A), then Putdown(B)
- Pickup(C), then Stack(C, A)
- Pickup(B), then Stack(B, C)
- **6 actions**, that is 3 moves

</details>

**19.** Start: B on the table; C on the table; A on D on the table. Goal: C on the table; A on B on D on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(A, D), then Putdown(A)
- Pickup(B), then Stack(B, D)
- Pickup(A), then Stack(A, B)
- **6 actions**, that is 3 moves

</details>

**20.** Start: B on C on A on the table. Goal: A on the table; B on C on the table. Find a shortest plan.

<details><summary>Show the working</summary>

- One arm moves one clear block at a time.
- Unstack(B, C), then Putdown(B)
- Unstack(C, A), then Putdown(C)
- Pickup(B), then Stack(B, C)
- **6 actions**, that is 3 moves

</details>

## Remember

### Planning

**Start here.** To make tea you must boil water before you pour it, but it does not matter whether you take the cup or the sugar first. A planner finds the needed actions and only the needed order.

**Components:** choose a rule, apply it, detect a solution, detect a dead end, repair an almost correct plan.

#### STRIPS

An action has three lists. For the blocks world:

| Action | Preconditions | Add | Delete |
|---|---|---|---|
| STACK(x, y) | HOLDING(x), CLEAR(y) | ON(x, y), HANDEMPTY, CLEAR(x) | HOLDING(x), CLEAR(y) |
| UNSTACK(x, y) | ON(x, y), CLEAR(x), HANDEMPTY | HOLDING(x), CLEAR(y) | ON(x, y), HANDEMPTY, CLEAR(x) |
| PICKUP(x) | ONTABLE(x), CLEAR(x), HANDEMPTY | HOLDING(x) | ONTABLE(x), HANDEMPTY, CLEAR(x) |
| PUTDOWN(x) | HOLDING(x) | ONTABLE(x), HANDEMPTY, CLEAR(x) | HOLDING(x) |

All that is not mentioned stays the same. This is how STRIPS answers the **frame problem**. PDDL is the modern language.

**Worked example.** Start: B on A, both blocks alone. Goal: A on B.

UNSTACK(B, A) → PUTDOWN(B) → PICKUP(A) → STACK(A, B): **4** actions.

#### Kinds of planning

| | Idea |
|---|---|
| **Goal stack** (linear) | Finish one goal, then the next |
| **Non-linear** | Mix the steps of several goals |
| **Partial order** | Fix an order only where needed (*least commitment*) |
| Hierarchical | First the big steps, then the details (ABSTRIPS, HTN) |
| Reactive | No plan: respond to the situation |

**Sussman anomaly.** C is on A; B is on the table. Goal: A on B *and* B on C. If you finish either goal first, you must destroy it for the other. The right plan mixes them: UNSTACK C from A, put C down, B on C, A on B. So *linear planning is not enough*.

**Partial order plan:** actions, order constraints, *causal links* (A gives p to B), open preconditions. A **threat** is an action that deletes p between A and B; move it before A (*demotion*) or after B (*promotion*).

```mermaid
flowchart LR
  S[Start] --> LS[Left sock] --> LH[Left shoe] --> F[Finish]
  S --> RS[Right sock] --> RH[Right shoe] --> F
```

This one plan stands for **6** total orders.

## Recall

**Which problem shows that linear planning is not enough?**

The **Sussman anomaly**.
