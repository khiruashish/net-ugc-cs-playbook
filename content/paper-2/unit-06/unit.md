# Software Engineering

### Syllabus checklist

- [ ] Process models: waterfall, prototype, incremental, spiral, RAD, agile; umbrella activities
- [ ] Requirements: functional and non-functional, elicitation, SRS, DFD, ER, data dictionary, requirement management
- [ ] Design: abstraction, architecture, patterns, modularity, information hiding, cohesion, coupling, OO design, UI design
- [ ] Quality: McCall, ISO 9126, metrics, CMM, reviews, SQA, reliability
- [ ] Estimation and scheduling: LOC, FP, COCOMO, risk, team
- [ ] Testing: verification and validation, unit, integration, system, black-box, white-box, regression
- [ ] Software configuration management: versions, change control, maintenance, reengineering
- [ ] Further topics named in the official syllabus (section 2.10)

Compared with the official UGC NET syllabus PDF (code 87) on 26 December 2026.

### Concept notes

#### Software and process

Software is developed, not manufactured. It does not wear out but *deteriorates* through change. **Software engineering** applies a systematic, disciplined, quantifiable approach to development, operation and maintenance.

**Framework activities (Pressman):** communication, planning, modelling, construction, deployment. **Umbrella activities:** project tracking, risk management, quality assurance, reviews, configuration management, measurement.

| Model | Best when | Weakness |
|---|---|---|
| Waterfall | Requirements are clear and stable | Late feedback; hard to change |
| V-model | High need for testing | Rigid |
| Prototype | Requirements are unclear | Users may think the prototype is the product |
| Incremental | Early partial delivery is useful | Needs clear overall design |
| **Spiral** (Boehm) | Large, **high-risk** projects | Costly, needs risk expertise |
| RAD | Short time, modular system | Needs many skilled people |
| Agile | Changing requirements | Less documentation; needs customer involvement |

**Spiral quadrants:** set objectives, identify and resolve risks, develop and test, plan next.

**Prototype types:** throwaway, evolutionary.

#### Agile

**Manifesto (2001) values:** individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.

- **Scrum:** roles Product Owner, Scrum Master, Developers; artifacts product backlog, sprint backlog, increment; events sprint (up to a month), planning, daily scrum (15 minutes), review, retrospective.
- **XP:** pair programming, test-driven development, continuous integration, small releases, refactoring.
- **Kanban:** visual board, limit on work in progress.
- **Velocity:** story points completed in a sprint. **Burndown chart:** work remaining.

#### Requirements

| Functional | Non-functional |
|---|---|
| What the system does | How well it does it |
| "Allow a student to register" | "Respond within 2 seconds" |

**Process:** feasibility, elicitation (interview, observation, use cases, brainstorming), analysis, specification, **validation**, management.

**Good SRS (IEEE 830 style):** correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable. It says **what**, not how.

**DFD symbols:** process (circle), data flow (arrow), data store (open box), external entity (rectangle). A DFD has **no control flow** or decisions. Level 0 is the **context diagram** with a single process. *Balancing:* the inputs and outputs of a parent match those of its child diagram.

**Data dictionary:** `=` consists of, `+` and, `[a|b]` either, `{ }` repeat, `( )` optional.

**QFD** requirements: normal, expected, exciting.

#### Design

**Principles:** abstraction, modularity, information hiding, functional independence (high cohesion, low coupling), refinement, separation of concerns.

**Cohesion, best to worst:** functional, sequential, communicational, procedural, temporal, logical, coincidental.

**Coupling, best to worst:** data, stamp, control, external, common, content.

| Coupling | Meaning |
|---|---|
| Data | Passes only needed simple data |
| Stamp | Passes a whole structure, uses part |
| Control | Passes a flag that directs the other's logic |
| External | Depends on an external format or device |
| Common | Shares global data |
| Content | One changes the inside of the other |

*Fan-in* = number of modules that call it (high is good for reuse). *Fan-out* = number it calls (keep moderate).

**Architectural styles:** layered, client-server, pipe and filter, repository, MVC, microservices, event-driven.

**Design patterns (GoF: 23)**

| Creational (5) | Structural (7) | Behavioural (11), examples |
|---|---|---|
| Singleton, Factory Method, Abstract Factory, Builder, Prototype | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy | Observer, Strategy, Iterator, State, Command, Template Method |

**SOLID:** single responsibility, open-closed, Liskov substitution, interface segregation, dependency inversion.

**UML**

| Structural | Behavioural |
|---|---|
| Class, object, component, deployment, package | Use case, activity, state machine, sequence, communication, timing |

*Aggregation* (hollow diamond): the part can live alone. *Composition* (filled diamond): the part's life depends on the whole.

**UI golden rules (Mandel):** place the user in control, reduce memory load, make the interface consistent.

#### Quality

**McCall's factors:** *operation* (correctness, reliability, efficiency, integrity, usability), *revision* (maintainability, flexibility, testability), *transition* (portability, reusability, interoperability).

**ISO 9126:** functionality, reliability, usability, efficiency, maintainability, portability. It was replaced by ISO/IEC 25010.

**CMM levels**

| Level | Name (CMM / CMMI) | Focus |
|---|---|---|
| 1 | Initial | Ad hoc |
| 2 | Repeatable / Managed | Project management |
| 3 | Defined | Organisation-wide process |
| 4 | Managed / Quantitatively managed | Measurement |
| 5 | Optimizing | Continuous improvement |

**Quality assurance** prevents defects (process); **quality control** finds them (product). **Six Sigma:** DMAIC; 3.4 defects per million opportunities.

**Reviews:** walkthrough (informal, led by the author) and inspection (formal, with roles, checklist and moderator).

#### Metrics

**Cyclomatic complexity V(G)** = E − N + 2P = number of predicate (binary) nodes + 1 = number of regions. It gives an upper bound on the number of tests needed for branch coverage and the number of independent paths.

**Halstead:** n₁, n₂ distinct operators and operands; N₁, N₂ totals. Vocabulary n = n₁ + n₂; length N = N₁ + N₂; volume V = N log₂ n; difficulty D = (n₁/2)(N₂/n₂); effort E = DV.

**Function points:** FP = UFP × [0.65 + 0.01 ΣFᵢ], 14 factors each 0 to 5.

| Count | Simple | Average | Complex |
|---|---|---|---|
| External inputs | 3 | 4 | 6 |
| External outputs | 4 | 5 | 7 |
| External inquiries | 3 | 4 | 6 |
| Internal logical files | 7 | 10 | 15 |
| External interface files | 5 | 7 | 10 |

FP is independent of programming language; LOC is not.

**CK metrics for OO:** WMC, DIT, NOC, CBO, RFC, LCOM.

#### Estimation, risk, reliability

**Basic COCOMO:** E = a(KLOC)ᵇ person-months; D = c(E)ᵈ months.

| Mode | a | b | c | d |
|---|---|---|---|---|
| Organic (small, familiar) | 2.4 | 1.05 | 2.5 | 0.38 |
| Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 |
| Embedded (tight constraints) | 3.6 | 1.20 | 2.5 | 0.32 |

*Intermediate* COCOMO multiplies by 15 cost drivers; *detailed* applies them by phase. **COCOMO II:** application composition, early design, post-architecture.

**Brooks's law:** adding people to a late project makes it later.

**Risk exposure** RE = probability × loss. Risk types: project, technical, business. Strategy: *reactive* or *proactive*; **RMMM** plan: mitigation, monitoring, management.

**Earned value:** SV = EV − PV; CV = EV − AC; SPI = EV/PV; CPI = EV/AC. A value above 1 is good.

**Reliability:** MTBF = MTTF + MTTR. Availability = MTTF/(MTTF + MTTR).

#### Testing

- **Verification:** "Are we building the product right?" **Validation:** "Are we building the right product?"
- **Error** (human mistake) causes a **fault/defect** in code, which may cause a **failure** when run.

**Levels**

| Level | Checks |
|---|---|
| Unit | One module. *Driver* calls it; *stub* replaces modules it calls |
| Integration | Interfaces. Top-down needs stubs, bottom-up needs drivers, sandwich needs both |
| System | Whole system: performance, stress, security, recovery |
| Acceptance | **Alpha:** at developer's site; **beta:** at users' sites |

| Black-box | White-box |
|---|---|
| Based on specification | Based on code |
| Equivalence partitioning, boundary value analysis, decision table, cause-effect graph | Statement, branch, condition, path, loop, data-flow testing |

- **BVA** for n variables: **4n + 1** tests; robust: **6n + 1**; worst case: 5ⁿ.
- Coverage strength: path ⟹ branch ⟹ statement.
- **Regression:** re-test after a change. **Smoke:** quick test of a build. **Mutation:** introduce small faults to measure the tests. Mutation score = killed/(total − equivalent).

Testing can show the presence of errors, not their absence (Dijkstra).

#### Configuration management and maintenance

**SCM tasks:** identification, version control, change control, configuration audit, status reporting. A **baseline** is a formally approved item, changed only by formal procedure. *Version* vs *variant* vs *release* (given to customers).

| Maintenance | Reason |
|---|---|
| Corrective | Fix faults |
| Adaptive | New environment |
| **Perfective** | New or improved features; usually the largest share |
| Preventive | Prevent future problems |

**Reengineering:** inventory analysis, document restructuring, **reverse engineering** (code to design), code restructuring, data restructuring, **forward engineering**. **Refactoring** changes structure without changing behaviour.

#### Further topics named in the official syllabus

**Generic process terms:** a *framework activity* contains actions; each action has a **task set** (work tasks, products, quality points, milestones). A **process pattern** describes a proven solution to a process problem (stage, task or phase pattern).

**Specialised models**

| Model | Idea |
|---|---|
| **Component-based development** | Build by selecting, adapting and joining existing components |
| **Aspect-oriented** | Put *cross-cutting concerns* (logging, security) in separate aspects, joined by *weaving* |
| **Formal methods** | Mathematical specification and proof (Z, VDM); for safety-critical systems |
| **Unified process** | Use-case driven, architecture-centric, iterative; inception, elaboration, construction, transition |

**Agile family**

| Method | Remember |
|---|---|
| XP | Planning, design, coding, testing; pair programming |
| **Adaptive Software Development** (Highsmith) | Speculate, collaborate, learn |
| **DSDM** | Time-boxed; 80% of the value in 20% of the time; MoSCoW priorities (must, should, could, won't) |
| **Feature Driven Development** | Develop overall model, build feature list, plan by feature, design by feature, build by feature |
| **Crystal** (Cockburn) | A family chosen by team size and criticality; people and communication first |
| Scrum | Sprints, backlog |

**Web engineering:** web applications are network-intensive, content-driven, change continuously and need fast delivery and security. Activities: formulation, planning, analysis, design (interface, content, navigation), testing (content, compatibility, load, security).

**Project management, the four Ps:** people, product, process, project.

**Use case:** actor, goal, preconditions, main flow, alternative flows. `include` = always used part; `extend` = optional or exceptional part.

**Component-level and data design:** decide data structures, interfaces and algorithms for each component. Tools: flowchart, decision table, pseudocode.

**Sizing and scheduling**

- LOC estimate from three values: (S_opt + 4S_likely + S_pess)/6.
- **Work breakdown structure**, task network, then **timeline (Gantt) chart:** bars on a calendar, with diamonds for milestones. It shows overlaps clearly but dependencies less clearly.
- **PNR (Putnam) view:** compressing the schedule increases effort sharply.

*Example.* Optimistic 4000, likely 6000, pessimistic 14000 LOC: (4000 + 24000 + 14000)/6 = **7000 LOC**.

**Control structure testing:** *condition* testing, *data-flow* testing (definition-use pairs) and *loop* testing. For a simple loop with maximum n passes, test 0, 1, 2, a typical m < n, and n − 1, n, n + 1 passes.

**Basis path steps:** draw the flow graph, compute V(G), find that many independent paths, write a test for each.

**Performance** testing measures speed under expected load; **stress** testing goes beyond the limits; **recovery** testing forces failure.

**Reuse:** library, framework, component, design pattern, product line. Benefits: speed and tested quality. Costs: finding, understanding, adapting. **Version control:** centralised (Subversion) or distributed (Git); check-out, check-in, branch, merge. **Change control:** request, evaluation, decision by the change control board, change, audit, release.

### Comparison to remember

| Verification | Validation |
|---|---|
| Checks against the specification | Checks against the user's need |
| Reviews, inspections, static | Usually by running the software |

### Formulas

- V(G) = E − N + 2; density = defects/KLOC
- **DRE** = E/(E + D), E errors found before delivery, D defects after
- Productivity = KLOC or FP / person-month
- Average staff = E/D

### Solved examples

**1. Cyclomatic complexity.** 11 edges, 9 nodes, connected: 11 − 9 + 2 = **4**, so there are 3 binary decisions.

**2. Function points.** UFP 200, ΣF = 42 (all 14 factors at 3): 200 × 1.07 = **214 FP**.

**3. COCOMO organic, 32 KLOC.** 32^1.05 = 38.05; E = 2.4 × 38.05 = **91.3 PM**; D = 2.5 × 91.3^0.38 = **13.9 months**; staff ≈ 6.6.

**4. BVA.** 3 variables: 4×3 + 1 = **13**; robust 19.

**5. Risk.** Probability 0.3, loss ₹5,00,000: exposure **₹1,50,000**.

**6. DRE.** 90 found before release, 10 after: **0.9**.

**7. Earned value.** PV 100, EV 80, AC 90: SV −20, CV −10, SPI 0.8, CPI 0.89. **Late and over budget**.

**8. Availability.** MTTF 980 h, MTTR 20 h: **98%**.

**9. Halstead.** n₁ = 10, n₂ = 6, N₁ = 40, N₂ = 24: n = 16, N = 64, V = 64 × 4 = **256**; D = 5 × 4 = 20; E = **5120**.

**10. Equivalence classes.** Valid age 18 to 60. One valid class, two invalid (< 18, > 60): **3**. Boundary tests: 17, 18, 19, 59, 60, 61.

### Common traps

- Stubs are for lower modules (top-down), drivers for higher (bottom-up).
- Prototyping handles unclear *requirements*; spiral handles *risk*.
- DFD has no loops, conditions or timing.
- CMM level 4 is "Managed" in CMM but level 2 is "Managed" in CMMI.
- 100% statement coverage does not guarantee branch coverage.
- V(G) counts each condition separately when a compound condition is split.

### Memory aids

- Cohesion: **F**unny **S**tudents **C**an **P**erform **T**ricks **L**ike **C**lowns.
- Coupling: **D**o **S**ome **C**oding **E**very **C**ool **C**lass.
- Top-down: s**T**ubs.

### Quick revision

- High cohesion, low coupling.
- Spiral = risk. Waterfall = stable requirements.
- SRS states what, not how.
- V(G) = predicates + 1.
- FP: 14 factors; COCOMO: organic 2.4 and 1.05.
- Alpha: developer's site. Beta: user's site.
- Perfective maintenance is usually the largest.
- 23 GoF patterns: 5, 7, 11.
