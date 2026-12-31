# Operating system basics

The manager between you and the hardware: structure, services, system calls, booting

## Start

### The idea in one minute

A hotel manager gives rooms, orders food, keeps guests apart and solves quarrels. The guests never see the kitchen. An operating system is the manager and programs are the guests.

### Words you need first

| Word | Meaning |
|---|---|
| **Kernel** | the core that is always in memory |
| **User mode** | limited rights |
| **Kernel mode** | full rights |
| **System call** | a request to the kernel |
| **Boot** | start the computer |
| **Shell** | the program that takes your commands |

### The whole picture

```mermaid
flowchart TD
N0["You"]
N1["Application"]
N2["System call"]
N3["Kernel"]
N4["Hardware"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### What an operating system does

It manages the hardware and gives programs a simple, safe way to use it.

**Advantages**

- Easy use
- Fair sharing
- Protection

**Disadvantages and limits**

- Uses memory and time itself

**Where it is used**

- Windows, Linux, macOS, Android

### Operations and services

Running programs, input-output, files, communication, error finding, accounts, protection.

**Main points**

- **Multiprogramming:** keep the CPU busy with another job
- **Time sharing:** quick turns, so that everyone feels served
- **Real-time:** answer before a deadline

**Where it is used**

- Everything a program cannot or must not do itself

### System calls

The only official door from a program to the kernel: fork, read, write, open, exit.

**Picture it:** A bank counter: you fill in a form, and staff open the vault.

**Advantages**

- Safe

**Disadvantages and limits**

- Crossing the border takes time

### Operating-system structure

How the inside is arranged.

**Main points**

- **Monolithic:** everything together; fast, but one fault may stop all
- **Layered:** easy to test, slower
- **Microkernel:** tiny core, others outside; safe, more messages
- **Modules:** parts are added while running (Linux)

```mermaid
flowchart TD
N0["Applications"]
N1["System calls"]
N2["Kernel: processes, memory, files"]
N3["Drivers"]
N4["Hardware"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

**Where it is used**

- MINIX (microkernel), Linux (modules), old UNIX (monolithic)

### Design and implementation

Policy says what, mechanism says how. Keep them apart.

**Example:** Mechanism: a timer. Policy: how many milliseconds each process gets.

**Advantages**

- Written in a high-level language such as C, the system can move to other machines

**Disadvantages and limits**

- Some small parts must still be in assembly

### System boot: the basics

Power on → firmware checks the parts → boot loader → kernel → first process → login.

```mermaid
flowchart LR
N0["Power"]
N1["Firmware check"]
N2["Boot loader"]
N3["Kernel"]
N4["First process"]
N5["Login"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

**Where it is used**

- Knowing the steps helps to find why a computer does not start

## Lesson

### First walk-through

The **operating system (OS)** is the manager between you and the hardware. It decides which program runs, how memory is shared, and how files are saved. Windows, Linux and Android are examples.

```mermaid
flowchart TD
  N0["User"] --> N1
  N1["Applications"] --> N2
  N2["Operating system"] --> N3
  N3["Hardware"]
```

**Types:**

- **Batch:** jobs run in groups without a user.
- **Multiprogramming:** several programs in memory; when one waits, another runs.
- **Time-sharing (multitasking):** each gets a small turn, so all seem to run together.
- **Real-time:** must answer in time. **Hard** (airbag) can never be late; **soft** (video) may slip a little.
- **Distributed** and **multiprocessor** systems.

**Two modes:** **user mode** for ordinary programs, **kernel mode** for the OS. This stops a faulty app from damaging the system. The **mode bit** shows which: 0 for kernel, 1 for user.

A **system call** is how a program asks the OS for a service, such as opening a file. In Linux, **fork** makes a new process.

**Structures:** **monolithic** (everything in one kernel, fast), **layered**, **microkernel** (a tiny kernel, the rest outside; safer but slower), **modular** and **hybrid**.

**Booting:** power on → firmware (BIOS or UEFI) checks the hardware → the **bootstrap loader** loads the kernel → the kernel starts the services.

**Worked example.** How many processes exist after calling fork() 3 times in a row? Each call doubles them: 2³ = 8 in total, so 7 are new.

**Exam tip.** Privileged instructions (I/O, changing the timer, disabling interrupts) run only in kernel mode.

**Quick check.** Which OS type suits a pacemaker?

<details>
<summary>Show the answer</summary>

Hard real-time.

</details>

### What the operating system does for you

**For users:** runs programs, input and output, files, communication, finding errors. **For the system:** sharing resources, accounting, protection.

You reach it through a **command line**, a **graphical screen** or, for programs, **system calls**.

### Structures compared

```mermaid
flowchart LR
  R["OS structures"] --> N0["Monolithic: all in one kernel"]
  R --> N1["Layered: one layer on another"]
  R --> N2["Microkernel: small kernel, services outside"]
  R --> N3["Modular: load parts when needed"]
```

| Structure | Good | Bad | Example |
|---|---|---|---|
| Simple | Small | No protection | MS-DOS |
| Monolithic | Fast | One bug may crash all | Traditional UNIX |
| Layered | Easy to test | Slow, hard to divide | THE |
| Microkernel | Safe, easy to extend | Many messages | Mach, QNX |
| Modular | Flexible | More complex | Linux, Solaris |

### Policy and mechanism

**Mechanism** is how; **policy** is what. A timer is a mechanism. "Each program gets 10 ms" is a policy. Keeping them apart lets you change the rule without rewriting the machine.

### System calls, step by step

```mermaid
sequenceDiagram
  Program->>Library: printf("Hi")
  Library->>Kernel: write() - trap, switch to kernel mode
  Kernel->>Screen: show the text
  Kernel->>Program: return, back to user mode
```

| Group | Linux examples |
|---|---|
| Processes | fork, exec, wait, exit |
| Files | open, read, write, close |
| Devices | ioctl |
| Information | getpid, time |
| Communication | pipe, socket |
| Protection | chmod |

### Passing values to a system call, and layers

**Three ways:** in **registers** (few values); in a **block in memory**, giving its address; on the **stack**. The last two allow any number of values.

**Starting a computer:** power on → self-test → BIOS or UEFI finds the disk → boot loader → kernel → first process → login.

**Microkernel:** keeps only messages, basic scheduling and memory in the kernel. It lets **client** programs talk to **services** that run as ordinary programs.

### System boot

1. Power on; firmware in ROM starts.
2. **POST** (power-on self-test) checks memory and devices.
3. The firmware finds the boot disk and reads the first small program.
4. The **boot loader** (GRUB in Linux) loads the kernel.
5. The kernel starts the drivers and the first process, which starts everything else.

Dual-mode, a **timer** that stops endless loops, and memory limits protect the system from then on.

### Memory-mapped I/O and protection

With special I/O instructions, the OS makes them **privileged**. With memory-mapped I/O there is no special instruction, so the OS keeps the device addresses **out of the user's address space**, and the memory hardware enforces it.

| System | Users | Tasks |
|---|---|---|
| MS-DOS | One | One |
| OS/2 | One | Many |
| XENIX, UNIX, Linux | Many | Many |

### Real-time operating systems

An **RTOS** must answer within a fixed time. It has several tasks with **priorities**, quick interrupts that the programmer can define, pre-emptive scheduling by priority or deadline, small size and predictable delays. Good ones go on with less service after a fault (**graceful degradation**).

**I/O protection:** user programs cannot touch devices directly; a try causes a **trap** to the OS.

**Library call or system call?** strlen works in user mode only. read enters the kernel. printf is a library function that calls write inside.

## Examples

### Name the OS idea

Kinds of systems, kernels, modes and calls.

**1.** Jobs of the same kind are run together without a user.

<details><summary>Show the working</summary>

- The user is not there while it runs.
- **Batch system**

</details>

**2.** Another job runs while one job waits for the disk.

<details><summary>Show the working</summary>

- It keeps the CPU busy.
- **Multiprogramming**

</details>

**3.** Many users each get a small slice of time in turn.

<details><summary>Show the working</summary>

- The aim is quick response.
- **Time-sharing (multitasking)**

</details>

**4.** An airbag must open within a fixed time.

<details><summary>Show the working</summary>

- A late answer is a failure.
- **Hard real-time system**

</details>

**5.** A video loses a frame but goes on.

<details><summary>Show the working</summary>

- A late answer only lowers the quality.
- **Soft real-time system**

</details>

**6.** Two CPUs share one memory and one clock.

<details><summary>Show the working</summary>

- They work inside one computer.
- **Multiprocessor (tightly coupled) system**

</details>

**7.** All parts of the OS run together in kernel mode.

<details><summary>Show the working</summary>

- Quick, but one fault can stop all. Linux has this form, with modules.
- **Monolithic kernel**

</details>

**8.** Only the basic parts are in the kernel, and the rest are user programs.

<details><summary>Show the working</summary>

- Safer, but with more message passing. Mach is an example.
- **Microkernel**

</details>

**9.** The OS is built in levels, and each uses only the level below.

<details><summary>Show the working</summary>

- It is easy to test, one level at a time.
- **Layered structure**

</details>

**10.** A program asks the OS to open a file.

<details><summary>Show the working</summary>

- The mode changes from user to kernel.
- **System call**

</details>

**11.** Mode bit 0 in the usual textbook.

<details><summary>Show the working</summary>

- Mode bit 1 is user mode.
- **Kernel mode**

</details>

**12.** A program divides by zero.

<details><summary>Show the working</summary>

- It comes from the running program itself.
- **Trap (exception)**

</details>

**13.** A key is pressed on the keyboard.

<details><summary>Show the working</summary>

- It comes from a device.
- **Hardware interrupt**

</details>

**14.** The table that holds the addresses of the interrupt programs.

<details><summary>Show the working</summary>

- The interrupt number picks the row.
- **Interrupt vector**

</details>

**15.** The first program when the power comes on.

<details><summary>Show the working</summary>

- It is kept in ROM or flash, and it loads the kernel.
- **Bootstrap program**

</details>

**16.** Which of these may run only in kernel mode: add, read the clock, turn off interrupts?

<details><summary>Show the working</summary>

- It is a privileged instruction.
- **Turn off interrupts**

</details>

**17.** "Give each process 10 ms": is it policy or mechanism?

<details><summary>Show the working</summary>

- It says what to do.
- **Policy**

</details>

**18.** "A timer that can stop a process": is it policy or mechanism?

<details><summary>Show the working</summary>

- It says how it can be done.
- **Mechanism**

</details>

**19.** The part of the OS that reads your typed commands.

<details><summary>Show the working</summary>

- bash is an example.
- **Shell (command interpreter)**

</details>

**20.** Print jobs wait on the disk while the printer is busy.

<details><summary>Show the working</summary>

- The disk works as a large buffer.
- **Spooling**

</details>

## Remember

### What is an operating system?

**Start here.** An OS is like a hotel manager. It gives rooms (memory), shares the lift (CPU), keeps guests apart (protection) and gives one simple desk for all requests (system calls).

| Type | Aim |
|---|---|
| Batch | Run jobs one after another |
| Multiprogramming | Keep the CPU **busy** |
| Time sharing | Quick **response** |
| Real-time | Meet **deadlines**: *hard* (airbag) or *soft* (video) |
| Distributed | Many machines act as one |

**CPU use.** If each process waits for I/O a fraction p of the time, n processes keep the CPU busy 1 − pⁿ. For p = 0.8 and n = 4: 1 − 0.41 = **59%**.

### Two modes and system calls

A mode bit protects the machine: *user mode* cannot run privileged instructions (I/O, changing the timer, turning off interrupts).

```mermaid
sequenceDiagram
  participant U as User program
  participant L as Library
  participant K as Kernel
  U->>L: read(file)
  L->>K: trap, call number
  Note over K: kernel mode: check, do the work
  K->>L: result
  L->>U: data
```

| Event | Cause |
|---|---|
| Interrupt | Outside hardware, any time |
| Trap | The program itself: a system call |
| Exception | An error, such as division by zero |

| Group | Unix calls |
|---|---|
| Process | fork, exec, wait, exit |
| File | open, read, write, close |
| Communication | pipe, shmget, socket |
| Protection | chmod, chown |

### Structures

| Kernel | Idea | For | Against |
|---|---|---|---|
| Monolithic | All services in one kernel (Linux) | Fast | A fault can stop everything |
| Layered | Each layer uses only the one below | Clear | Slow; layers are hard to define |
| **Microkernel** | Small kernel; services are user processes (Mach, QNX) | Reliable, easy to extend | Message cost |
| Modular | Parts loaded when needed | Flexible | – |
| Hybrid | A mix (Windows, macOS) | Practical | – |

**Design rule:** separate **policy** (what: "the quantum is 10 ms") from **mechanism** (how: the timer).

### System boot

```mermaid
flowchart LR
  P[Power on] --> F["Firmware: BIOS or UEFI, self test"] --> B["Boot loader: GRUB"] --> K[Kernel] --> I["First process: init or systemd"] --> L[Login]
```

## Recall

**With 50% I/O wait, how many processes keep the CPU at least 90% busy?**

**4**. 1 − 0.5⁴ = 93.75%.

---

**Is a system call an interrupt from hardware?**

**No**. It is a trap made by the program.
