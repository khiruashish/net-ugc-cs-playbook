# Software process models

The steps of building software: waterfall, prototype, spiral, evolutionary, agile, web engineering

## Start

### The idea in one minute

Building a kennel needs no plan. Building a hospital does. Software projects also grow, and a process model says who does what, and when.

### Words you need first

| Word | Meaning |
|---|---|
| **Process** | ordered activities to make software |
| **Stakeholder** | anyone affected |
| **Iteration** | doing the cycle again |
| **Increment** | a new usable part |
| **Sprint** | a short fixed period of work |

### The whole picture

```mermaid
flowchart LR
N0["Communication"]
N1["Planning"]
N2["Modelling"]
N3["Construction"]
N4["Deployment"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Software process and framework activities

Five general activities are in all models. Around them are umbrella activities: quality, risk, configuration, measuring.

**Main points**

- **Task set:** the real work for one activity
- **Process pattern:** a proven answer to a common process problem

**Advantages**

- Everyone knows the next step

**Disadvantages and limits**

- Too much process slows small teams

### Life cycle and prescriptive models

A prescriptive model gives a clear order of phases.

**Main points**

- **Waterfall:** one phase after another
- **V-model:** a test for each phase
- **Incremental:** parts
- **Prototype:** a trial version
- **Spiral:** risk in every round
- **RAD:** quick with components

**Advantages**

- Order and clear results

**Disadvantages and limits**

- Real projects seldom follow the plan exactly

### Waterfall model

Requirements, design, coding, testing, maintenance, in this order.

```mermaid
flowchart LR
N0["Requirements"]
N1["Design"]
N2["Coding"]
N3["Testing"]
N4["Maintenance"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

**Advantages**

- Simple
- Clear papers and dates

**Disadvantages and limits**

- Changes are costly
- The customer sees it late

**Where it is used**

- Small, well-known projects

### Prototype model

Build a quick trial, show it, improve it.

```mermaid
flowchart TD
N0["Ask"]
N1["Quick design"]
N2["Build trial"]
N3["Customer tries it"]
N4["Improve"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N0
```

**Advantages**

- Clears up unclear wishes

**Disadvantages and limits**

- The customer may think that the trial is the finished product

### Spiral model

Each round has goals, risk analysis, building and planning.

```mermaid
flowchart TD
N0["Set goals"]
N1["Study risks"]
N2["Build and test"]
N3["Plan next round"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N0
```

**Advantages**

- Best for large, risky work

**Disadvantages and limits**

- Costly
- Needs risk experts

### Project management: the basics

The four P: people, product, process, project.

**Where it is used**

- Keeping cost, time and quality in balance

### Component-based development

Build from ready parts.

**Advantages**

- Fast; parts are already tested

**Disadvantages and limits**

- Parts may not fit exactly

### Aspect-oriented development

Things needed everywhere, like logging and security, are written once and woven in.

**Advantages**

- No repeated code

**Disadvantages and limits**

- The flow is harder to follow

### Formal methods

Describe and prove the software with mathematics.

**Advantages**

- Very few errors

**Disadvantages and limits**

- Slow, costly, needs experts

**Where it is used**

- Aircraft, railways, medical devices

### Agile process models

Short cycles, working software early, welcome to change.

**Advantages**

- Early value, constant feedback

**Disadvantages and limits**

- Less documentation
- The customer must have time
- Hard with very large teams

### Extreme Programming

Pair programming, tests first, small releases, simple design, refactoring.

**Advantages**

- High quality code

**Disadvantages and limits**

- Two people at one keyboard is not for everyone

### Scrum: the basics

Work in sprints of up to a month. Roles: product owner, Scrum master, developers. Daily short meeting.

```mermaid
flowchart LR
N0["Product backlog"]
N1["Sprint backlog"]
N2["Sprint with daily meeting"]
N3["Working increment"]
N4["Review and look back"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

**Advantages**

- Progress is seen in every sprint

**Disadvantages and limits**

- Weak if the product owner has no time or the team is not stable

**Where it is used**

- Products whose wishes change often

### Web engineering: the basics

Web applications change often, serve unknown users and must be quick, safe and easy.

**Disadvantages and limits**

- Must work on many browsers and devices

**Where it is used**

- Shops, portals, online courses

### Adaptive Software Development

For work full of surprises. Three phases repeat: speculate (plan, knowing it may be wrong), collaborate (work closely together), learn (review and correct).

**Advantages**

- Welcomes change

**Disadvantages and limits**

- Needs trusting, experienced teams

### Dynamic Systems Development Method

Time and cost are fixed, and the amount of functions may change. About 80% of the benefit is said to come from 20% of the effort. Wishes are sorted: must, should, could, won't have now (MoSCoW).

**Advantages**

- Always on time

**Disadvantages and limits**

- Less important wishes may be left out

**Where it is used**

- Business systems with a fixed date

### Feature Driven Development

Work is a list of small features that the customer understands, each finished within two weeks. Steps: overall model, list, plan, design, build.

**Example:** "Calculate the total of a sale" is a feature.

**Advantages**

- Progress is easy to count; suits larger teams

**Disadvantages and limits**

- Depends on strong chief programmers

### Crystal

A family of methods named by colours: Clear for small teams, then Yellow, Orange, Red for larger ones. The more people and danger, the more rules.

**Advantages**

- Fits the method to the team

**Disadvantages and limits**

- Clear works best when the team sits together

## Lesson

### First walk-through

**Software engineering** is building software in a planned way, as an engineer builds a bridge. A **process model** is the order of the steps: understand, design, code, test, deliver, maintain.

- **Waterfall:** one step after another, no going back. Good when the needs are clear and fixed.
- **V-model:** waterfall with a matching test for every stage.
- **Prototype:** make a quick sample, show it, improve it. Good when the user is unsure.
- **Incremental:** deliver in useful pieces.
- **Spiral (Boehm):** repeat loops of plan, study the risks, build, review. Good for large, risky projects.
- **RAD:** very fast building using ready parts.

**Agile** works in short rounds, welcomes change and talks to the user often. The Agile Manifesto values people, working software, customer cooperation and responding to change.

- **Scrum:** a **sprint** of 1 to 4 weeks. Roles: **product owner** (what to build), **scrum master** (removes obstacles), **developers**. The **product backlog** is the to-do list. A **daily scrum** is a 15-minute talk.
- **Extreme programming (XP):** pair programming, tests first, small releases.

**Web engineering** applies the same care to websites, which change often and serve many kinds of users.

**Worked example.** A hospital wants new software but cannot explain what it needs. Choose prototyping: show screens early and let them react.

**Exam tip.** Spiral = risk. Waterfall = fixed needs. Prototype = unclear needs. Match the keyword in the question.

**Quick check.** Which model puts risk analysis in every loop?

<details>
<summary>Show the answer</summary>

Spiral.

</details>

### The generic process and umbrella activities

Every model uses the same five **framework activities**: **communication** (talk to the customer), **planning**, **modelling** (analysis and design), **construction** (code and test), **deployment** (deliver and get feedback). They differ only in the order and repetition.

```mermaid
flowchart TD
  N0["Communication"] --> N1
  N1["Planning"] --> N2
  N2["Modelling"] --> N3
  N3["Construction"] --> N4
  N4["Deployment"]
```

**Umbrella activities** run all the time: tracking, risk, quality, reviews, measurement, configuration management.

A **task set** is the real list of small jobs for one project. A **process pattern** is a proven solution to a common process problem.

### Prescriptive models compared

| Model | Choose when | Weak point |
|---|---|---|
| Waterfall | Needs are clear and fixed | Late surprises |
| V-model | Testing is critical | Not flexible |
| Incremental | Core parts are needed early | Needs a good overall plan |
| RAD | 60 to 90 days, enough people, clear modules | Not for high technical risk |
| Prototype | Needs are unclear | User may think the sample is final |
| Spiral | Large and risky | Needs risk experts |
| Concurrent | Many parts progress at once | Hard to track |

### More process models by key phrase

| Model | Key phrase |
|---|---|
| RAD | Very short cycle, built from parts, several teams at once |
| Incremental | First delivery is the **core product** |
| V-model | Each design step has a matching test |
| Concurrent | Activities change **state** when events trigger them |
| Reuse-oriented | Find parts → change the needs → design with reuse → join |
| Fourth generation (4GT) | Describe **what** you want; a tool makes the code |
| Cleanroom | Prove it correct, test with statistics |

**Prototype, in order:** quick talk about needs → quick design → build → customer tries it → improve.

### Cleanroom, spiral anchor points and why software declines

**Cleanroom:** formal specification, incremental work, **static** checking by proof, and statistical testing. There is no unit testing by the author.

**Spiral, anchor point milestones** (Boehm's WINWIN version): **LCO** life-cycle objectives, **LCA** life-cycle architecture, **IOC** initial operational capability.

**Software does not wear out; it deteriorates** because of repeated changes, each of which may add faults.

### Component-based, aspect-oriented and formal methods

**Component-based development:** build by joining ready parts, as with LEGO. Steps: find the parts, check them, adapt them, join, test.

**Aspect-oriented development:** some needs, such as logging and security, are spread through all modules. They are called **crosscutting concerns**. An **aspect** writes them once and joins them in at chosen places.

**Formal methods:** describe the software with mathematics (Z notation, VDM) and prove it right. Costly; used where lives depend on it. **Cleanroom** engineering aims to prevent faults by proof and statistical testing.

### Agile values and principles

The manifesto prefers individuals and interactions over processes and tools; working software over heavy documents; customer cooperation over contract bargaining; and responding to change over following a plan. The things on the right still have value, but less.

```mermaid
flowchart TD
  N0["Product backlog"] --> N1
  N1["Sprint planning"] --> N2
  N2["Sprint: 1 to 4 weeks"] --> N3
  N3["Review"] --> N4
  N4["Retrospective"] --> N0
```

### Agile methods compared

| Method | Special idea |
|---|---|
| XP | Pair programming, test first, refactoring, user stories |
| Scrum | Sprints, backlog, daily meeting |
| ASD (adaptive) | Speculate, collaborate, learn |
| DSDM | Time is fixed; features may be dropped. The 80–20 idea |
| FDD | Plan and build by small features, two weeks or less |
| Crystal | A family; choose by team size and danger |
| Kanban | A board with limits on work in progress |

**Scrum flow:**

```mermaid
flowchart LR
  P[Product backlog] --> S[Sprint planning] --> B[Sprint backlog] --> W[Sprint, daily scrum] --> I[Working increment] --> R[Review and retrospective] --> P
```

**Worked example.** A team finishes 30, 34 and 32 story points in three sprints. Its **velocity** is 32. A backlog of 160 points needs about 5 sprints.

### Test-driven development, CI and FDD steps

```mermaid
flowchart TD
  N0["Red: write a failing test"] --> N1
  N1["Green: write just enough code"] --> N2
  N2["Refactor: clean it"] --> N0
```

- **Test-driven development (TDD):** write a failing test → write code to pass it → clean up. Repeat.
- **Continuous integration (CI):** everyone joins their work to the main branch often, and tests run by themselves.
- **DevOps:** development and operation work as one, with automatic delivery.

**FDD, five steps in order:** overall model → feature list → plan by feature → design by feature → build by feature.

| Model | Key phrase |
|---|---|
| Waterfall | Clear, fixed needs |
| Prototype | Needs not well understood |
| Evolutionary | Large problem, delivered in growing versions |
| Spiral | Risk analysis |

**Software product line:** a family of related products built from shared parts, such as phone models with one common base.

### Project management: the four Ps

**People** (the most important), **product** (what to build), **process** (how), **project** (the work itself). Team styles: **democratic** (equal, good for hard new problems), **chief programmer** (one leader, good for clear, quick work), and mixed.

**Worked example.** Paths of communication in a team of n: n(n − 1)/2. For 5 people 10; for 10 people 45. This is why large teams slow down.

### Web engineering

Web apps are **network-intensive**, serve unknown users, change all the time and must be safe and quick. Steps: formulate the goal, plan, analyse (content, interaction, function, configuration), design (interface, look, content, navigation, architecture), build, test. Test on many browsers, screens and load levels.

### ERP and e-commerce models

Older papers have a few questions on business systems.

**ERP** (enterprise resource planning) joins finance, stock, staff, buying and sales in one system with shared data. It works across departments in real time but costs much to introduce.

| Model | Between | Example |
|---|---|---|
| B2C | Business and customer | Online shop |
| B2B | Businesses | Wholesale portal |
| C2C | Customers | Second-hand site |
| C2B | Customer offers, business buys | Freelancer sites |
| G2C | Government and citizen | Tax portal |

**Affiliate:** partners earn for links. **Viral:** people tell people. **Group purchase:** join to get a discount. **Barter:** exchange goods. **EDI:** standard electronic business documents. **SCM:** supply chain management. **CRM:** customer relationship management.

## Examples

### Which process model fits?

Look for the key sign: fixed needs, risk, quick parts, or changing needs.

**1.** All needs are clear and will not change.

<details><summary>Show the working</summary>

- Each stage is finished before the next.
- **Waterfall model**

</details>

**2.** The customer cannot say what is wanted.

<details><summary>Show the working</summary>

- A quick model helps to find the needs.
- **Prototyping**

</details>

**3.** A large project with high risk.

<details><summary>Show the working</summary>

- Each round includes risk analysis. Boehm proposed it.
- **Spiral model**

</details>

**4.** Basic parts are given first, and more parts come later.

<details><summary>Show the working</summary>

- Each part works by itself.
- **Incremental model**

</details>

**5.** The work must finish in 60 to 90 days with ready-made parts and several teams.

<details><summary>Show the working</summary>

- Rapid application development.
- **RAD model**

</details>

**6.** Each stage of building has its own test stage.

<details><summary>Show the working</summary>

- Unit test goes with detailed design.
- **V-model**

</details>

**7.** In the V-model, which test matches the requirements?

<details><summary>Show the working</summary>

- The customer’s needs are checked at the end.
- **Acceptance testing**

</details>

**8.** In the V-model, which test matches the architecture design?

<details><summary>Show the working</summary>

- It checks how the parts work together.
- **Integration testing**

</details>

**9.** Working software every 2 to 4 weeks, with a daily short meeting.

<details><summary>Show the working</summary>

- One round is a sprint.
- **Scrum**

</details>

**10.** Two people write code together at one computer.

<details><summary>Show the working</summary>

- This is pair programming.
- **Extreme programming (XP)**

</details>

**11.** The list of all wanted work in Scrum.

<details><summary>Show the working</summary>

- The product owner puts it in order.
- **Product backlog**

</details>

**12.** Who removes problems for the Scrum team?

<details><summary>Show the working</summary>

- The Scrum master is not the boss of the team.
- **Scrum master**

</details>

**13.** Tests are written before the code.

<details><summary>Show the working</summary>

- It is common in XP.
- **Test-driven development**

</details>

**14.** Ready-made parts are searched for and joined.

<details><summary>Show the working</summary>

- Reuse saves time.
- **Component-based development**

</details>

**15.** Mathematics is used to prove that the program is right.

<details><summary>Show the working</summary>

- They are used where life is at risk.
- **Formal methods**

</details>

**16.** Inception, elaboration, construction, transition.

<details><summary>Show the working</summary>

- These are its four phases.
- **Unified Process**

</details>

**17.** Which model gives the customer working software only at the end?

<details><summary>Show the working</summary>

- This is its main weak point.
- **Waterfall model**

</details>

**18.** Which agile idea limits the work in progress on a board?

<details><summary>Show the working</summary>

- Cards move from left to right.
- **Kanban**

</details>

**19.** Risk management, quality checks and reviews go on through the whole project.

<details><summary>Show the working</summary>

- They cover all stages.
- **Umbrella activities**

</details>

**20.** A team follows a repeated, measured process with numbers for quality. Which CMM level?

<details><summary>Show the working</summary>

- Level 5 (optimising) also keeps improving.
- **Level 4, managed**

</details>

## Remember

### Software and process

**Start here.** Writing a small program is like cooking for yourself. Building a banking system is like running a kitchen for 500 guests: you need roles, an order of steps and checks. That order is the *process*.

Software does not wear out as machines do. It *deteriorates*, because each change can bring new faults.

**Pressman's layers**, from the base up: quality focus → **process** → methods → tools.

### The generic model

```mermaid
flowchart LR
  C[Communication] --> P[Planning] --> M[Modelling] --> K[Construction] --> D[Deployment]
  D -.->|feedback| C
```

| Term | Meaning |
|---|---|
| Framework activity | One of the five above, in every project |
| **Umbrella activity** | Runs all the time: tracking, risk, quality, configuration, reviews, measurement, reuse |
| Task set | The real tasks, work products and checks for one activity |
| Process pattern | A proven answer to a common process problem: *stage*, *task* or *phase* pattern |

**Process flow:** linear, iterative, evolutionary (circular), parallel.

**CMMI levels:** 1 Initial, 2 Managed, 3 Defined, 4 Quantitatively managed, 5 Optimising.

### Prescriptive models

| Model | Idea | Use when | Weakness |
|---|---|---|---|
| **Waterfall** | Phases in sequence | Requirements are clear and fixed | Working software comes late; change is costly |
| **V-model** | Waterfall with a test level for each phase | Safety matters | As rigid as waterfall |
| **Incremental** | Deliver in useful pieces | Core needed early | Needs a good overall design |
| **RAD** | Short, parallel, with components (60 to 90 days) | Can be split; many people | Not for high technical risk |
| **Prototyping** | Quick model for feedback | Requirements are unclear | The quick model may be kept as the product |
| **Spiral** (Boehm) | Loops, each with **risk analysis** | Large, risky | Needs risk experts |
| Concurrent | Activities in different states at once | Client-server | Hard to track |
| Unified Process | Use-case driven, architecture-centred, iterative | Object-oriented | Heavy for small work |

```mermaid
flowchart TD
  R[Requirements] --- A[Acceptance test]
  R --> S[System design] --> D[Detailed design] --> C[Code]
  S --- I[System and integration test]
  D --- U[Unit test]
  C --> U --> I --> A
```

**Unified Process phases:** inception, elaboration, construction, transition.

**Evolutionary** models are prototyping and spiral: each round gives a more complete version.

**Trap.** Prototyping asks *what does the user want?* Spiral asks *what can go wrong?* Incremental asks *what can we deliver first?*

### Special models

- **Component-based:** build from ready parts. Steps: find, qualify, adapt, compose, update.
- **Aspect-oriented:** some concerns, such as logging and security, cut across all modules. Put each in an *aspect*. **Spring AOP** does this: *join point* (where), *pointcut* (which ones), *advice* (what to do), *weaving* (joining).
- **Formal methods:** describe the system in mathematics (Z, VDM, B) and *prove* properties. Used in railways and aircraft. Costly and hard to read. **Cleanroom** adds statistical testing.

### Agile

**Start here.** Requirements will change, so make change cheap: short rounds, working software, constant contact with the user.

**The manifesto values** individuals and interactions, working software, customer collaboration, and responding to change *over* processes and tools, documents, contracts and plans. The right side still has value.

| Method | Remember |
|---|---|
| **XP** | Pair programming, test first, refactoring, spikes, small releases, user stories |
| **Scrum** | Sprints, backlog, three roles |
| **ASD** | Speculate → collaborate → learn |
| **DSDM** | 80% of the value in 20% of the time; time is fixed, features vary (MoSCoW) |
| **FDD** | Five steps; features of at most two weeks: "calculate the total of a sale" |
| **Crystal** | A family (Clear, Yellow, Orange, Red) by team size and risk |
| Kanban | Visual board, limit work in progress |

#### Scrum

```mermaid
flowchart LR
  PB[Product backlog] --> SP[Sprint planning] --> SB[Sprint backlog] --> S["Sprint: 1 to 4 weeks, daily scrum of 15 minutes"]
  S --> I[Increment] --> R[Review] --> T[Retrospective] --> SP
```

| Role | Decides |
|---|---|
| Product owner | **What**, and in which order |
| Developers | **How** |
| Scrum master | Helps the process, removes obstacles; not a boss |

*Review* looks at the **product**. *Retrospective* looks at the **way of working**. **Velocity** = points finished per sprint. With 120 points left and a velocity of 30: 4 sprints.

### Project management

**The four Ps:** people, product, process, project. Factors in choosing a team structure: difficulty, size, time, modularity, quality, delivery date, communication.

n people have n(n − 1)/2 lines of contact: 5 people 10, 10 people **45**. **Brooks's law:** adding people to a late project makes it later.

### Web engineering

Web applications are used by many unknown users, change all the time and depend on content. So: agile, incremental, with much attention to *security, performance, navigation and appearance*. Models: content, interaction, functional, navigation, configuration. **WebApp design pyramid:** interface, aesthetic, content, navigation, architecture, component.

## Recall

**Which model puts risk first?**

**Spiral**.

---

**The customer is not sure what the screens should do. Which model fits?**

**Prototyping**.

---

**How many lines of contact are there in a team of 8?**

**28**.

---

**Is configuration management a framework or an umbrella activity?**

**Umbrella**.
