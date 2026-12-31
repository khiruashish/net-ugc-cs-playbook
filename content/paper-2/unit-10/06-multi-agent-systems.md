# Multi-agent systems

Several agents that talk, bargain and cooperate

## Start

### The idea in one minute

Ants have no manager, yet they build a city. Many simple beings that talk to each other solve big tasks. Multi-agent systems copy this idea.

### Words you need first

| Word | Meaning |
|---|---|
| **Agent** | a program that decides for itself |
| **Autonomy** | acting without orders |
| **Protocol** | rules of conversation |
| **Negotiation** | reaching an agreement |
| **Ontology** | shared meaning of words |

### The whole picture

```mermaid
flowchart LR
A[Buyer agent] -->|I need 10 chairs| B[Seller agent 1]
A -->|I need 10 chairs| C[Seller agent 2]
B -->|offer 900| A
C -->|offer 850| A
```

### Agents and objects

An object does what it is told. An agent decides whether to do it.

**Picture it:** "Objects do it for free; agents do it because they want to."

**Where it is used**

- Use objects for obedient parts, agents for partners with their own aims

### Agents and expert systems

An expert system gives advice when asked. An agent also senses, acts and talks with others.

**Where it is used**

- **Expert system:** advice on a disease
- **Agent:** watches the patient and calls for help

### Structure of a multi-agent system

Agents, environment, a way to talk, rules and roles, and a directory: who can do what?

**Advantages**

- Parallel, robust, grows easily

**Disadvantages and limits**

- Hard to predict and test
- Much talking

**Where it is used**

- Traffic, energy networks, trade, robots

### Agent communication: the basics

Messages with a purpose: ask, tell, offer, accept. Languages: KQML, FIPA-ACL.

**Advantages**

- Agents by different makers can work together

**Disadvantages and limits**

- Only if they also share the meaning of words

### Semantic Web

Web pages with meaning for machines.

**Main points**

- **RDF:** subject, predicate, object
- **OWL:** describes classes
- **SPARQL:** asks questions

```mermaid
flowchart LR
A[Tagore] -->|wrote| B[Gitanjali]
A -->|born in| C[Kolkata]
```

**Advantages**

- Machines can combine facts from many sites

**Disadvantages and limits**

- Somebody must write the descriptions

### Knowledge sharing with ontologies

Both sides use the same word for the same thing. "Price" means with or without tax?

**Advantages**

- No misunderstanding

**Disadvantages and limits**

- Agreeing on the words takes long

### Agent development tools: the basics

JADE (Java), Jason, NetLogo (simulation).

**Advantages**

- Messages and directories are ready to use

**Disadvantages and limits**

- Each tool must be learned

## Lesson

### First walk-through

A **multi-agent system** has several agents that each decide for themselves and work, or compete, in one place. Examples: delivery robots in a warehouse, or buyers and sellers in an online auction.

```mermaid
flowchart LR
  A["Agent A"] <-->|"KQML or FIPA message"| B["Agent B"]
  A --> E["Shared world"]
  B --> E
```

**An intelligent agent is:** **autonomous** (acts by itself), **reactive** (answers changes), **proactive** (follows goals) and **social** (talks to others).

**Why several?** The work is spread out, faster, and continues if one fails.

**Talking:** agents use a common language. **KQML** and **FIPA-ACL** have message types such as inform, request, propose, accept, refuse. An **ontology** gives shared meaning to the words, so both mean the same by "price".

**Working together:**

- **Contract net:** a manager announces a task, agents make offers, the best gets the work. Like calling for quotations.
- **Blackboard:** everyone writes and reads on one shared board.
- **Voting** and **coalitions.**

**Bargaining and competing:**

- **Auctions:** **English** (price rises), **Dutch** (price falls), **first-price sealed**, **Vickrey** (highest wins but pays the second price, so telling the truth is best).
- **Nash equilibrium:** nobody gains by changing alone.

**Worked example.** Vickrey auction with bids 100, 90, 70: the first bidder wins and pays 90.

**Worked example.** Prisoner's dilemma: both staying silent is better together, but each gains by confessing whatever the other does. So both confess, and that is the Nash equilibrium.

**Agent designs:** **deliberative** (thinks with a model), **reactive** (simple rules, no model), **hybrid**. **BDI** means beliefs (what I know), desires (what I want), intentions (what I decided to do).

**Semantic web:** web data with meaning for machines, using RDF and OWL.

**Exam tip.** Agents differ from objects: an object does what it is told; an agent may refuse.

**Quick check.** In BDI, "I have decided to take the 5 pm bus" is which part?

<details>
<summary>Show the answer</summary>

Intention.

</details>

### Agents, objects and expert systems

| | Object | Expert system | Agent |
|---|---|---|---|
| Acts by itself | No | No, it waits for questions | Yes |
| May refuse | No | | Yes |
| Senses surroundings | No | Usually through a person | Yes |
| Works with others | By calls | Rarely | By messages |

A saying: "Objects do it for free; agents do it because they want to."

### Generic structure of a multi-agent system

Agents, a shared environment, links between them, and rules of the society.

| Structure | Idea |
|---|---|
| Hierarchy | A boss gives work |
| Flat | All equal |
| Team | One shared goal |
| Market | Buyers and sellers |
| Federation | Groups with a spokesman (facilitator) |

**FIPA platform:** a **directory facilitator** (yellow pages: who offers what), an **agent management system** (white pages: who exists) and a **message transport**.

### Agent communication

```text
(inform
   :sender    weather-agent
   :receiver  travel-agent
   :language  Prolog
   :ontology  weather
   :content   "rain(bengaluru, tomorrow)")
```

The first word is the **performative**: what kind of act it is. **KQML** came first; **FIPA-ACL** has a clearer meaning. **KIF** is a language for the content.

### Contract net, worked

```mermaid
sequenceDiagram
  Manager->>Agents: Deliver this parcel. Who can?
  Agent A->>Manager: 20 minutes
  Agent B->>Manager: 12 minutes
  Manager->>Agent B: You do it
  Agent B->>Manager: Done
```

### Semantic web and sharing knowledge

The web is written for people. The **semantic web** adds meaning for machines, in layers: URI → XML → **RDF** (subject, predicate, object) → RDFS → **OWL** → logic → trust. **SPARQL** asks questions.

**Worked example.** RDF triple: (Asha, teaches, Mathematics). With the rule "whoever teaches is a teacher", a machine finds that Asha is a teacher.

An **ontology** lets two agents agree: does "price" include tax?

### Agent development tools

**JADE** (Java, follows FIPA; the best known), **Jason** (BDI agents in AgentSpeak), **JACK**, **NetLogo** (simulations for learning), **Mesa** (Python). A tool gives message passing, a life cycle for agents and debugging.

### Bargaining and game theory, worked

| | B silent | B confesses |
|---|---|---|
| **A silent** | −1, −1 | −10, 0 |
| **A confesses** | 0, −10 | −5, −5 |

Whatever B does, A gains by confessing (0 > −1 and −5 > −10). The same is true for B. So (confess, confess) is the **Nash equilibrium**, although both silent would be better for both. An outcome is **Pareto optimal** if nobody can gain without someone losing.

### Agents in a multi-agent system, in exam words

They **are** autonomous, act on their own, and interact with each other and the environment. They **need not** be identical or share one goal, and are **not** controlled by one central boss.

## Examples

### Name the agent idea

Features of agents, how they talk and how they agree.

**1.** An agent works without being told each step.

<details><summary>Show the working</summary>

- It controls its own actions.
- **Autonomy**

</details>

**2.** An agent notices a change and answers in time.

<details><summary>Show the working</summary>

- It responds to its surroundings.
- **Reactivity**

</details>

**3.** An agent acts first to reach its goal.

<details><summary>Show the working</summary>

- It does not only wait.
- **Pro-activeness**

</details>

**4.** An agent talks and works with other agents.

<details><summary>Show the working</summary>

- It uses a common language.
- **Social ability**

</details>

**5.** An agent moves from one computer to another with its state.

<details><summary>Show the working</summary>

- It can save network traffic.
- **Mobile agent**

</details>

**6.** What do B, D and I stand for in a BDI agent?

<details><summary>Show the working</summary>

- What it knows, what it wants, and what it has decided to do.
- **Belief, desire and intention**

</details>

**7.** "The road is blocked", inside a BDI agent.

<details><summary>Show the working</summary>

- It is information about the world.
- **Belief**

</details>

**8.** "I will take the bridge", chosen by a BDI agent.

<details><summary>Show the working</summary>

- It has decided on this plan.
- **Intention**

</details>

**9.** A manager agent announces a task, others bid, and the best one gets it.

<details><summary>Show the working</summary>

- Announce, bid, award.
- **Contract net protocol**

</details>

**10.** Price starts low, and the highest bid wins.

<details><summary>Show the working</summary>

- Everybody hears the bids.
- **English auction**

</details>

**11.** Price starts high and falls until someone says yes.

<details><summary>Show the working</summary>

- It is quick.
- **Dutch auction**

</details>

**12.** Bids are secret, and the winner pays the second highest bid.

<details><summary>Show the working</summary>

- Telling your true value is the best plan.
- **Vickrey auction**

</details>

**13.** In a Vickrey auction the bids are 50, 70 and 65. Who wins, and at what price?

<details><summary>Show the working</summary>

- The price is the second highest bid.
- **The bidder of 70, who pays 65**

</details>

**14.** In a first-price sealed auction the bids are 50, 70 and 65. What is the price?

<details><summary>Show the working</summary>

- The winner pays the winning bid.
- **70**

</details>

**15.** What does an agent write in the performative of an FIPA ACL message?

<details><summary>Show the working</summary>

- It says what the message is for.
- **The kind of act, such as inform or request**

</details>

**16.** "inform", "request" and "propose".

<details><summary>Show the working</summary>

- Each is a kind of speech act.
- **Performatives**

</details>

**17.** A shared description of words and their meaning for all agents.

<details><summary>Show the working</summary>

- Both sides then mean the same thing.
- **Ontology**

</details>

**18.** Agents write partial answers on a common board.

<details><summary>Show the working</summary>

- They talk through shared data.
- **Blackboard system**

</details>

**19.** Agents share a goal and help each other.

<details><summary>Show the working</summary>

- Their aims are the same.
- **Cooperation**

</details>

**20.** Agents have different aims and look for an agreement.

<details><summary>Show the working</summary>

- Each gives up something.
- **Negotiation**

</details>

## Remember

### Multi-agent systems

**Agent properties** (Wooldridge and Jennings): **autonomy, reactivity, pro-activeness, social ability**.

| | Object | Agent | Expert system |
|---|---|---|---|
| Control | Must run when called | Decides itself: may refuse | Answers when asked |
| Environment | – | Senses and acts | Usually only the user |
| Social | Method calls | Messages, negotiation | No |

*"Objects do it for free; agents do it because they want to."*

**Architectures:** deliberative (plans with symbols), reactive (Brooks's subsumption), hybrid, **BDI**: *beliefs* (what I know), *desires* (what I would like), *intentions* (what I have decided).

**Why many agents?** The knowledge or control is spread out, the work is parallel, failures can be tolerated.

**Cooperation: contract net.** Announce a task → bids → award → result. It is like a tender. Others: auction (*Vickrey*: the highest bidder pays the second price), voting, negotiation, blackboard.

#### Communication

Messages are **speech acts**: inform, request, promise.

| Language | Verbs |
|---|---|
| **KQML** | ask-one, tell, achieve |
| **FIPA-ACL** | inform, request, cfp, propose: 22 acts |

KIF is a language for the *content*. Both sides must share an **ontology**, or "price" may include tax for one and not for the other.

**Semantic web:** pages with meaning for machines.

| Layer, bottom to top | Job |
|---|---|
| URI, Unicode | Names |
| XML | Syntax |
| **RDF** | Triples: subject, predicate, object |
| RDF Schema, **OWL** | Classes and relations |
| SPARQL | Queries |
| Logic, proof, trust | Reasoning |

**Tools:** JADE (Java, follows FIPA), JACK, Jason, NetLogo, Repast.

## Recall

**Which acts does the contract net begin and end with?**

Task **announcement**; **result** (after the award).

---

**What does BDI stand for?**

**Belief, desire, intention**.
