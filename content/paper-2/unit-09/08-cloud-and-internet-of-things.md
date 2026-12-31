# Cloud and Internet of Things

Renting computers over the internet (SaaS, PaaS, IaaS), and everyday objects that send data

## Start

### The idea in one minute

You do not build a power station at home; you use electricity and pay the bill. Cloud computing gives computers in the same way. And the bulb that tells your phone it is on is the Internet of Things.

### Words you need first

| Word | Meaning |
|---|---|
| **Cloud** | computing rented over the internet |
| **On demand** | when you ask |
| **Elastic** | grows and shrinks |
| **SLA** | the promise of the provider |
| **Sensor** | feels |
| **Actuator** | acts |

### The whole picture

```mermaid
flowchart TD
N0["SaaS: use the program"]
N1["PaaS: bring your code"]
N2["IaaS: rent the machine"]
N3["Provider's hardware"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### SaaS, PaaS, IaaS

Software: ready to use (web mail). Platform: you bring only the program. Infrastructure: you get virtual machines and storage.

**Picture it:** Eating out, a meal kit, or renting a kitchen.

**Advantages**

- **SaaS:** no work
- **PaaS:** no servers to care for
- **IaaS:** full control

**Disadvantages and limits**

- **SaaS:** little change possible
- **PaaS:** tied to the provider
- **IaaS:** you look after the system

### Public and private cloud

Public: shared with others, pay as you go. Private: only for one organisation. Hybrid: both.

**Advantages**

- **Public:** cheap start
- **Private:** control

**Disadvantages and limits**

- **Public:** trust and law questions
- **Private:** high cost

### Virtualisation and virtual server

One real machine is divided into several virtual ones, each with its own system.

```mermaid
flowchart TD
V1[Virtual server 1] --> H[Hypervisor]
V2[Virtual server 2] --> H
V3[Virtual server 3] --> H
H --> R[One real machine]
```

**Advantages**

- Better use, quick copies

**Disadvantages and limits**

- Many depend on one machine

### Cloud storage

Object storage (files with a name), block storage (like a disk), file storage (shared folders).

**Advantages**

- Reach it anywhere, several copies

**Disadvantages and limits**

- Needs internet; monthly cost

### Database storage

The provider runs the database: updates, backup, growth.

**Advantages**

- No administrator needed for routine work

**Disadvantages and limits**

- Cost and dependence on the provider

### Resource management

Sharing machines well: scheduling, load balancing, automatic growth.

**Main points**

- **Vertical:** a bigger machine
- **Horizontal:** more machines

**Advantages**

- **Vertical:** simple
- **Horizontal:** nearly without limit

**Disadvantages and limits**

- **Vertical:** has a largest size
- **Horizontal:** programs must be made for it

### Service level agreement

A contract with numbers: uptime, answer time, compensation.

**Example:** 99.9% uptime allows about 43 minutes of failure in 30 days.

**Advantages**

- Clear duties

**Disadvantages and limits**

- Compensation is often smaller than the real loss

### Basics of the Internet of Things

Things with sensors and a network connection.

**Main points**

- **MQTT:** publish and subscribe, light
- **CoAP:** like small HTTP

```mermaid
flowchart LR
N0["Sensor"]
N1["Gateway"]
N2["Cloud"]
N3["Decision"]
N4["Actuator"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

**Advantages**

- Saves energy and time
- Early warning

**Disadvantages and limits**

- Weak security, privacy, battery
- Many different standards

**Where it is used**

- Smart meters, farming, health bands, factories

## Lesson

### First walk-through

**Cloud computing** means renting computers, storage and software over the internet, and paying for what you use, as with electricity.

**Service models:**

- **IaaS** (infrastructure): rent machines and storage. You manage the OS. Example: Amazon EC2.
- **PaaS** (platform): bring only your code. Example: Google App Engine.
- **SaaS** (software): just use it. Example: Gmail.

**Worked example.** Think of pizza. IaaS is renting a kitchen. PaaS is a ready base on which you add toppings. SaaS is eating at the restaurant.

**Deployment:** **public** (shared by all), **private** (one organisation), **hybrid** (both), **community** (a group with the same needs).

**Five features (NIST):** on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.

**Virtualization** makes it possible: one real server acts as many. **Service oriented architecture (SOA)** builds systems from separate services that talk over a network. An **SLA** is the written promise, such as 99.9% uptime.

**Worked example.** 99.9% uptime in a 30-day month: 0.1% of 43,200 minutes = about 43 minutes down.

**Internet of Things (IoT):** everyday objects with sensors that send data: a smart bulb, a watch, a farm moisture meter.

- **Layers:** perception (sensors) → network → application.
- **Protocols:** **MQTT** (light, publish and subscribe through a broker), **CoAP** (light, over UDP), Zigbee, Bluetooth LE, LoRa (long range, low power).
- **Fog / edge computing:** do the work near the device, for quick answers.

**Concerns:** privacy, weak passwords, battery and different standards.

**Exam tip.** Scaling **up** (vertical) means a bigger machine. Scaling **out** (horizontal) means more machines.

**Quick check.** You upload only your code and the provider handles the servers. Which model?

<details>
<summary>Show the answer</summary>

PaaS.

</details>

### IaaS, PaaS and SaaS: who manages what

```mermaid
flowchart TD
  N0["IaaS: rent machines, you manage the OS and up"] --> N1
  N1["PaaS: rent a platform, you manage the app"] --> N2
  N2["SaaS: just use the software"]
```

| | Own server | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| App | You | You | You | Provider |
| Data | You | You | You | You use it |
| Runtime, OS | You | You | Provider | Provider |
| Machines, network | You | Provider | Provider | Provider |

### Public, private, community and hybrid cloud

| | Cost | Control | Suits |
|---|---|---|---|
| Public | Pay for use | Low | Start-ups, websites |
| Private | High | High | Banks, government |
| Community | Shared | Medium | Several hospitals |
| Hybrid | Mixed | Mixed | Private data + public crowds |

**Cloud bursting:** a private cloud uses a public one on busy days.

### Virtual servers and virtualisation types

A **virtual server** looks like a whole machine but is a slice of one. **Types:** server, storage, network, desktop and application virtualisation. **Containers** (Docker) are lighter: they share the kernel. **Kubernetes** manages many containers.

```mermaid
flowchart TD
  H["Hardware"] --> A["Type 1 hypervisor"]
  A --> V["Guest systems"]
  H --> O["Host OS"]
  O --> B["Type 2 hypervisor"]
  B --> W["Guest systems"]
```

**Worked example.** A server with 64 GB runs VMs of 8 GB each, with 8 GB kept for the hypervisor: 7 VMs.

### What makes virtual servers possible?

The **hypervisor**. A load balancer only shares requests; a firewall only filters; DNS only finds addresses.

### Service agreement and virtual machines, in order

**SLA (service level agreement):** the promise about uptime, speed and help. It is a matter of **trust** between customer and provider.

**Order:** put a hypervisor on the server → create virtual machines → give them CPU and memory → run separate work on them.

### Cloud storage and databases

| Storage | Like | Example use |
|---|---|---|
| Object | A coat check: give a key, get the item | Photos, backups (Amazon S3) |
| Block | A raw disk | Databases |
| File | A shared folder | Office documents |

**Database as a service:** the provider does backup, updates and scaling.

### Resource management and SLA

**Elasticity:** grow and shrink by itself. **Load balancer:** shares requests among servers. **Provisioning:** giving resources, fixed or on demand.

**An SLA** states uptime, speed, support time, and what you get if they fail.

| Uptime | Down per year |
|---|---|
| 99% | About 3.65 days |
| 99.9% | About 8.8 hours |
| 99.99% | About 53 minutes |

**Worked example.** Two parts in a row with 99% each: 0.99 × 0.99 = 98%. Two copies side by side: 1 − 0.01² = 99.99%.

### Cloud product names, and serverless

| Name | Kind |
|---|---|
| Amazon EC2 | Virtual machines (IaaS) |
| Amazon S3 | Storage |
| Amazon CloudFront | Delivers content from places near the user |
| Google App Engine | Platform to run your code (PaaS) |
| Microsoft Azure | Whole cloud platform: IaaS and PaaS |
| Gmail, Office on the web | SaaS |

**Serverless (function as a service, FaaS):** you upload one small function. It runs only when something calls it, and you pay only for those moments. Servers still exist, but the provider looks after them.

### IoT: layers, devices and protocols

```mermaid
flowchart LR
  S[Sensor: soil is dry] --> G[Gateway] --> C[Cloud: decide] --> A[Actuator: start the pump]
```

A **sensor** measures; an **actuator** acts. **RFID** tags identify things without contact.

| Protocol | Range | Power |
|---|---|---|
| Bluetooth LE | About 10 to 100 m | Very low |
| Zigbee | About 10 to 100 m, mesh | Very low |
| Wi-Fi | About 50 m | High |
| LoRaWAN | Kilometres | Very low |
| NB-IoT | Kilometres | Low |

**MQTT:** devices **publish** to a topic such as farm/moisture, and others **subscribe**, through a **broker**. **CoAP** is like a small HTTP over UDP.

## Examples

### Name the cloud or IoT idea

For cloud services, ask: what does the provider manage?

**1.** You rent a virtual server and install everything yourself.

<details><summary>Show the working</summary>

- The provider manages only the machines and network.
- **IaaS**

</details>

**2.** You upload your code, and the provider runs it.

<details><summary>Show the working</summary>

- You manage only the program and data.
- **PaaS**

</details>

**3.** You use email in the browser.

<details><summary>Show the working</summary>

- The provider manages everything.
- **SaaS**

</details>

**4.** Google App Engine.

<details><summary>Show the working</summary>

- It is a place to run your program.
- **PaaS**

</details>

**5.** Amazon EC2.

<details><summary>Show the working</summary>

- It gives virtual servers.
- **IaaS**

</details>

**6.** A company keeps a cloud only for itself.

<details><summary>Show the working</summary>

- One organisation uses it.
- **Private cloud**

</details>

**7.** Hospitals with the same rules share one cloud.

<details><summary>Show the working</summary>

- Several organisations with a common need.
- **Community cloud**

</details>

**8.** Secret data stays at home, and the website runs in a public cloud.

<details><summary>Show the working</summary>

- Two kinds are joined.
- **Hybrid cloud**

</details>

**9.** Servers are added by themselves at sale time and removed later.

<details><summary>Show the working</summary>

- Resources follow the need.
- **Rapid elasticity**

</details>

**10.** You pay only for the hours you used.

<details><summary>Show the working</summary>

- It is like an electricity bill.
- **Measured service**

</details>

**11.** One big machine is divided among many customers.

<details><summary>Show the working</summary>

- Customers do not see each other.
- **Resource pooling (multi-tenancy)**

</details>

**12.** You replace a server with a bigger one.

<details><summary>Show the working</summary>

- One stronger machine.
- **Vertical scaling (scale up)**

</details>

**13.** You add three more servers.

<details><summary>Show the working</summary>

- More machines share the work.
- **Horizontal scaling (scale out)**

</details>

**14.** A service promises 99.9% uptime. How much may it be down in a year of 365 days?

<details><summary>Show the working</summary>

- 365 × 24 × 0.001.
- **8.76 hours**

</details>

**15.** A promise of 99.99% uptime. How much down time in a year of 365 days?

<details><summary>Show the working</summary>

- 365 × 24 × 60 × 0.0001.
- **About 52.6 minutes**

</details>

**16.** A small function runs only when an event comes, and you see no server.

<details><summary>Show the working</summary>

- You pay for each run.
- **Serverless (function as a service)**

</details>

**17.** A device measures soil water.

<details><summary>Show the working</summary>

- It changes a real thing into data.
- **Sensor**

</details>

**18.** A device opens the water valve.

<details><summary>Show the working</summary>

- It changes data into an action.
- **Actuator**

</details>

**19.** Sensors send short messages through a broker by topic.

<details><summary>Show the working</summary>

- It is light, so it suits small devices.
- **MQTT (publish and subscribe)**

</details>

**20.** Data is worked on near the sensors, before the cloud.

<details><summary>Show the working</summary>

- The answer is quicker, and less data is sent.
- **Edge or fog computing**

</details>

## Remember

### Cloud computing

**Start here.** You do not build a power station at home. You plug in and pay for what you use. Cloud does this with computers.

**NIST's five features:** on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.

| You manage ↓ | On premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Application, data | You | You | You | Provider (your data stays yours) |
| Runtime, OS | You | You | Provider | Provider |
| Servers, storage, network | You | Provider | Provider | Provider |
| Example | Own server room | EC2 | Heroku, App Engine | Gmail |

| Deployment | For |
|---|---|
| Public | Everyone |
| Private | One organisation |
| Community | Organisations with a shared need |
| Hybrid | A mix, connected |

- **Virtualisation** makes many *virtual servers* from one machine: see [Unit 5](/content/paper-2/unit-05/09-security-and-virtual-machines.md).
- **Storage:** *block* (a disk), *file* (shared folders), *object* (S3; with keys, over HTTP). **Database storage:** managed SQL or NoSQL services.
- **Resource management:** scheduling, load balancing, autoscaling, migration. *Vertical* scaling = a bigger machine; *horizontal* = more machines.
- **SLA:** the promise about availability, speed and support, and the penalty. 99.9% allows about **8.8 hours** of failure in a year; 99.99% about 53 minutes.

### Internet of Things

Objects that sense, connect and act.

```mermaid
flowchart LR
  S["Sensors, actuators"] --> G[Gateway] --> N[Network] --> C["Cloud: store, analyse"] --> A[Application]
  A -.->|command| S
```

| Protocol | Point |
|---|---|
| **MQTT** | Publish and subscribe through a *broker*, over TCP, very light |
| CoAP | Like a small HTTP, over UDP |
| Zigbee, BLE | Short distance, low power |
| LoRaWAN, NB-IoT | Long distance, low power |
| RFID, NFC | Very short distance |

**Edge** or **fog** computing works near the device: less delay, less traffic. **Problems:** security, power, standards, privacy.

## Recall

**You rent virtual machines and install your own database. Which model is it?**

**IaaS**.
