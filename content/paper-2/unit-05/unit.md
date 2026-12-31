# System Software and Operating System

### Syllabus checklist

- [ ] System software: machine, assembly and high-level languages, compilers, interpreters, assemblers, loading, linking, relocation, macros, debuggers
- [ ] OS basics: structure, operations, system calls, design, boot
- [ ] Process management: scheduling, operations, IPC, critical section, semaphores, monitors
- [ ] Threads; CPU scheduling; deadlocks
- [ ] Memory management: allocation, paging, segmentation, demand paging, replacement, thrashing
- [ ] Storage: disk scheduling, RAID; file and input-output systems: directories, allocation, free space
- [ ] Security: threats, access matrix, access control, programs and network threats, cryptography
- [ ] Virtual machines; Linux; Windows; distributed systems
- [ ] Further topics named in the official syllabus (section 2.15)

Compared with the official UGC NET syllabus PDF (code 87) on 26 December 2026.

### Concept notes

#### System software

| Program | Input to output |
|---|---|
| Preprocessor | Source with macros to pure source |
| Compiler | High-level to assembly/object |
| Assembler | Assembly to object code |
| Linker | Several object files to one executable; resolves external references |
| Loader | Places the executable in memory |

- **Two-pass assembler:** pass 1 makes the symbol table and assigns addresses; pass 2 generates code. This solves forward references.
- **Loader tasks:** allocation, linking, relocation, loading. An *absolute loader* only loads. A *relocating loader* adjusts addresses.
- **Static linking:** library copied into the executable. **Dynamic linking:** shared library joined at load or run time.
- **Macro:** expanded inline before translation; no call overhead but larger code. A **subroutine** has one copy and a call overhead.
- **Debugger:** breakpoints, single step, inspecting variables.

#### OS basics

**User mode vs kernel mode:** a mode bit protects the system. A **system call** moves from user to kernel through a trap.

**Structures:** monolithic (Linux; fast), layered, **microkernel** (Mach, QNX; small kernel, services in user space, message passing), modular, hybrid (Windows).

| Type | Feature |
|---|---|
| Batch | Jobs grouped, no interaction |
| Multiprogramming | Several jobs in memory; aims at CPU utilisation |
| Time sharing | Quick switching; aims at response time |
| Real time | Hard (deadline must be met) or soft |
| Distributed | Several machines appear as one system |

**Boot:** power on, firmware (BIOS/UEFI), boot loader, kernel, first process.

#### Processes and threads

```mermaid
stateDiagram-v2
  New --> Ready
  Ready --> Running: dispatch
  Running --> Ready: interrupt
  Running --> Waiting: I/O or event
  Waiting --> Ready: completed
  Running --> Terminated
```

**PCB** holds state, program counter, registers, scheduling and memory information. A **context switch** saves one PCB and loads another; it is pure overhead.

**Schedulers:** long-term (admits jobs, controls the degree of multiprogramming), short-term (chooses the next for the CPU), medium-term (swapping).

`fork()` returns 0 in the child and the child's PID in the parent. n successive unconditional forks give **2ⁿ** processes in total, that is 2ⁿ − 1 children. **Zombie:** finished but not yet waited for. **Orphan:** its parent has ended.

**Threads share** code, data, heap and open files; each has its **own** stack, registers and program counter.

| User-level threads | Kernel-level threads |
|---|---|
| Fast to switch; kernel does not know them | Slower; kernel schedules them |
| One blocking system call may block all | Others can continue |

Models: many-to-one, one-to-one, many-to-many.

#### CPU scheduling

- Turnaround = completion − arrival. Waiting = turnaround − burst. Response = first run − arrival.

| Algorithm | Point |
|---|---|
| FCFS | Simple; **convoy effect** |
| SJF | Minimum average waiting time among non-preemptive methods when all are available; starvation possible |
| SRTF | Preemptive SJF; optimal average waiting time |
| Priority | Starvation; cured by **aging** |
| Round robin | Time quantum; good response. Very large quantum becomes FCFS; very small gives overhead |
| Multilevel queue | Fixed queues |
| Multilevel feedback queue | Processes move among queues |
| HRRN | Response ratio = (waiting + service)/service; no starvation |

#### Synchronisation

**Critical section requirements:** mutual exclusion, progress, bounded waiting.

- **Peterson's solution:** software, two processes; satisfies all three (under sequentially consistent memory).
- **Hardware:** test-and-set, compare-and-swap.
- **Semaphore:** wait/P decreases, signal/V increases, both atomic. *Binary* or *counting*. With blocking semaphores, a negative value's magnitude is the number of waiting processes.
- **Monitor:** language construct; only one process active inside; condition variables with wait and signal.

**Classical problems:** producer-consumer (mutex, empty = n, full = 0), readers-writers, dining philosophers.

Producer: `wait(empty); wait(mutex); insert; signal(mutex); signal(full);` Reversing the first two waits can cause deadlock.

**IPC:** shared memory (fast) or message passing (easier across machines). Also pipes, sockets, signals.

#### Deadlock

**Four necessary conditions (Coffman):** mutual exclusion, hold and wait, no preemption, circular wait.

| Approach | Idea |
|---|---|
| Prevention | Break one condition (for example, order resources to stop circular wait) |
| Avoidance | Stay in a **safe state** (Banker's algorithm) |
| Detection and recovery | Find it, then kill or preempt |
| Ignore | Ostrich approach |

- Resource graph: no cycle, no deadlock. Cycle with **single** instances: deadlock. Cycle with several instances: *possible* deadlock.
- An unsafe state is not necessarily a deadlock.
- m identical resources, n processes each needing at most k: no deadlock if **m ≥ n(k − 1) + 1**.

#### Main memory

**Contiguous allocation:** first fit, best fit (smallest sufficient hole), worst fit (largest hole). *External* fragmentation: free memory is scattered; cured by compaction. *Internal*: unused space inside an allocated block.

| Paging | Segmentation |
|---|---|
| Fixed-size pages | Variable logical units |
| Internal fragmentation (last page) | External fragmentation |
| Invisible to the programmer | Visible |
| Address: page, offset | Address: segment, offset (checked with limit) |

- Page table entries = 2^(virtual bits − offset bits).
- **TLB** caches translations. **Multilevel** page tables save space for sparse address spaces. An **inverted** page table has one entry for each *frame*.

#### Virtual memory

**Demand paging** loads a page only when used. A **page fault** traps to the OS, which finds a frame, reads the page, updates the table and restarts the instruction.

| Replacement | Rule | Belady's anomaly |
|---|---|---|
| FIFO | Oldest loaded | **Yes** |
| Optimal | Not used for the longest time in future | No |
| LRU | Not used for the longest time in the past | No |
| Clock / second chance | FIFO + reference bit | Possible |
| LFU, MFU | Counts | |

**Belady's anomaly:** more frames give *more* faults. *Stack* algorithms (LRU, optimal) never show it.

**Thrashing:** the system spends more time paging than executing, since processes lack enough frames for their locality. **Remedy:** reduce the degree of multiprogramming; working-set model; page-fault frequency.

**Copy-on-write:** parent and child share pages until one writes.

#### Disk

| Algorithm | Rule |
|---|---|
| FCFS | In order of arrival |
| SSTF | Nearest first; may starve |
| SCAN (elevator) | To the disk's end, then reverse |
| C-SCAN | To the end, jump to the start, same direction |
| LOOK / C-LOOK | As above but only up to the last request |

**RAID**

| Level | Technique | Failure tolerated |
|---|---|---|
| 0 | Striping | 0 |
| 1 | Mirroring | 1 in each pair |
| 4 | Block striping, dedicated parity | 1 |
| 5 | Distributed parity | 1 |
| 6 | Double distributed parity | 2 |
| 10 | Mirrors, then stripes | 1 in each pair |

#### Files

| Allocation | Random access | Problem |
|---|---|---|
| Contiguous | Excellent | External fragmentation, growth |
| Linked | Poor | Pointers, reliability (FAT improves it) |
| Indexed | Good | Index block overhead |

**UNIX inode:** attributes and block addresses (direct, single, double, triple indirect); it does **not** store the file name. Directory entries hold names.

**Free space:** bit vector, linked list, grouping, counting. **Directories:** single-level, two-level, tree, acyclic graph, general graph.

**Hard link:** another name for the same inode. **Symbolic link:** a file containing a path; can cross file systems.

#### Protection and security

**Access matrix:** rows = domains (subjects), columns = objects. Stored by *column* it is an **access control list**; by *row* it is a **capability list**.

Principle of **least privilege**. Threats: Trojan horse, trap door, logic bomb, stack/buffer overflow, virus, worm, denial of service. See Unit 9 for cryptography.

#### Virtual machines

**Type 1 hypervisor:** runs on hardware (Xen, ESXi, Hyper-V). **Type 2:** runs on a host OS (VirtualBox). **Containers** share the host's kernel and are lighter.

**Paravirtualisation:** the guest is modified to cooperate with the hypervisor.

#### Linux and Windows

**Linux:** monolithic with loadable modules. Permissions `rwx` for user, group, others: 754 = rwxr-xr--. Commands: `ls`, `chmod`, `grep`, `ps`, `kill`. Everything is treated as a file; virtual file system layer; `clone()` creates processes and threads.

**Windows:** hybrid kernel, HAL, registry, NTFS (master file table, journaling, ACLs), priority-based preemptive scheduling with 32 levels.

#### Distributed systems

Goals: resource sharing, transparency, scalability, fault tolerance.

- **Lamport's logical clock:** if a → b then C(a) < C(b); the converse is not true. **Vector clocks** can detect concurrency.
- **Mutual exclusion messages for each entry:** centralised 3; Lamport 3(N − 1); **Ricart-Agrawala 2(N − 1)**; token ring variable.
- **Election:** bully, ring.
- **RPC** uses stubs to hide communication. **DFS:** NFS, AFS.
- **Byzantine agreement** (oral messages): at least **3m + 1** processes to tolerate m traitors.

#### Further topics named in the official syllabus

**Threads in practice**

- **Multicore programming:** *data* parallelism (same task, different data) and *task* parallelism. Concurrency is making progress on several tasks; parallelism is running at the same instant.
- **Thread libraries:** Pthreads, Windows threads, Java threads.
- **Implicit threading:** the compiler or run-time system creates threads: thread pools, OpenMP, Grand Central Dispatch.
- **Issues:** meaning of fork() in a threaded program, signal delivery, cancellation (*asynchronous* or *deferred*), thread-local storage.

**Thread scheduling:** *process contention scope* (user threads compete within a process) and *system contention scope* (kernel threads compete across the system).

**Multiprocessor scheduling:** asymmetric (one processor schedules) or **symmetric** (each schedules itself). *Processor affinity* keeps a process on its CPU to reuse the cache; *load balancing* moves work by push or pull migration. The two goals conflict.

**Real-time scheduling**

| Rate monotonic | Earliest deadline first |
|---|---|
| Static priority: shorter period, higher priority | Dynamic priority: nearer deadline, higher priority |
| Guaranteed if utilisation ≤ n(2^(1/n) − 1); about 69% for large n | Feasible up to 100% on one processor (independent, preemptive, deadline = period) |

*Example.* Tasks (cost, period): (20, 50), (35, 100). U = 0.4 + 0.35 = **0.75** ≤ 0.828 for n = 2, so rate monotonic works.

**Priority inversion:** a high-priority task waits for a low-priority one that holds a lock, while a medium one runs. Cure: **priority inheritance**.

**Deadlock recovery:** abort all or one at a time, or preempt resources (choose a victim, roll back, prevent starvation of the same victim).

**Memory:** *swapping* moves whole processes to disk. **Allocation of frames:** equal or proportional (process size/total size × frames); *global* replacement takes frames from any process, *local* only from its own. **Memory-mapped files** let ordinary memory access read and write a file, and allow sharing.

**Files:** access methods are sequential, direct, indexed. **Mounting** attaches a file system at a directory (mount point). **Sharing** uses owner and group identities; remote sharing uses NFS or SMB. *Consistency semantics:* UNIX (writes visible at once), session (visible after close). **Recovery:** consistency check, *journaling* (log metadata changes first), backup.

**I/O subsystem:** *controller* and its registers, polling, interrupts, DMA. Application interface: block and character devices, blocking and non-blocking calls. Kernel services: scheduling, buffering, caching, **spooling** (queue for a device such as a printer), error handling. The path of a read: system call, check the cache, device driver, controller, interrupt, copy to the process.

**Security additions:** *revocation* of access rights is simple with access lists (delete the entry) and hard with capabilities (they are scattered). **Authentication** factors: something you know, have, are. Store passwords as **salted hashes**. *Defence in depth:* firewall, intrusion detection, updates, auditing.

**Virtual machines:** *trap-and-emulate*, binary translation, hardware assistance (VT-x, AMD-V), nested page tables. **Live migration** moves a running guest. JVM is a *programming-environment* virtual machine.

**Linux details:** kernel modules load at run time; the default scheduler for ordinary tasks has been CFS (fair share by virtual run time), replaced by EEVDF in recent kernels; the buddy system allocates page frames and the slab allocator kernel objects; ext4 is a common file system.

**Windows details:** HAL, kernel, executive, subsystems; **terminal services** (Remote Desktop) and **fast user switching** let several users keep sessions open.

**Distributed systems:** a *network* OS (users know the machines) and a *distributed* OS (users see one system). **Robustness:** detect failure with heartbeat messages and time-outs, reconfigure, recover. **DFS:** *location transparency* (name does not show the place) and *location independence* (name stays the same if the file moves); *stateful* or *stateless* servers.

### Comparison to remember

| Process | Thread |
|---|---|
| Own address space | Shares the process's address space |
| Costly to create and switch | Cheap |
| Strong isolation | A fault may affect all |

### Formulas

| Quantity | Formula |
|---|---|
| CPU utilisation (n jobs, I/O fraction p) | 1 − pⁿ |
| EAT with TLB (single-level table) | h(t + m) + (1 − h)(t + 2m) |
| EAT with page faults | (1 − p) × memory + p × fault service time |
| Physical address | frame × page size + offset |
| Best page size (overhead) | √(2se), s process size, e entry size |

### Solved examples

**1. SRTF.** P1 (arrival 0, burst 8), P2 (1, 4), P3 (2, 9), P4 (3, 5).
P1 0-1, P2 1-5, P4 5-10, P1 10-17, P3 17-26. Waiting: P1 9, P2 0, P3 15, P4 2. Average 26/4 = **6.5**.

**2. Round robin, q = 4.** Bursts 24, 3, 3, all at time 0. P1 0-4, P2 4-7, P3 7-10, P1 10-30. Waiting: 6, 4, 7. Average 17/3 = **5.67**.

**3. Page replacement.** String 1 2 3 4 1 2 5 1 2 3 4 5.
FIFO with 3 frames: **9** faults; with 4 frames: **10**. This is Belady's anomaly. LRU with 3 frames: 10; with 4: 8. Optimal with 3: 7.

**4. Banker's.** 12 units; P0 max 10 holds 5; P1 max 4 holds 2; P2 max 9 holds 2. Free 3. P1 needs 2, finishes, free 5. P0 needs 5, finishes, free 10. P2 needs 7. Safe sequence **P1, P0, P2**.

**5. Deadlock-free resources.** 5 processes, each needs at most 3: 5 × 2 + 1 = **11** units.

**6. TLB.** Hit ratio 0.9, TLB 10 ns, memory 100 ns: 0.9 × 110 + 0.1 × 210 = **120 ns**.

**7. Disk.** Head 53, requests 98 183 37 122 14 124 65 67. SSTF: 53, 65, 67, 37, 14, 98, 122, 124, 183 = **236** cylinders. FCFS = **640**.

**8. Page table.** 32-bit address, 4 KB pages, 4-byte entries: 2²⁰ entries, **4 MB** per process.

**9. Inode.** Block 4 KB, pointer 4 B: 1024 pointers per block. 12 direct + single indirect = 1036 blocks = **4144 KB**.

**10. Semaphore.** Value 7, then 20 P and 15 V operations: 7 − 20 + 15 = **2**.

### Common traps

- SJF is optimal for average *waiting* time, not for response time.
- Paging has no external fragmentation, but it has internal.
- SCAN goes to the end of the disk; LOOK does not.
- A safe state guarantees no deadlock; an unsafe state only allows it.
- Zombie and orphan are opposite: one's child is done and waiting to be collected, the other lost its parent.
- Threads do not share stacks.

### Memory aids

- Deadlock: **M-H-N-C** (Mutual, Hold, No preemption, Circular).
- **C**-list = **C**apability = ro**w** of a subject; ACL = per object.

### Quick revision

- Pass 1: symbol table; pass 2: code.
- n forks: 2ⁿ processes.
- FIFO: Belady's anomaly. LRU, OPT: never.
- RAID 5: one failure; RAID 6: two.
- Inode does not hold the name.
- Ricart-Agrawala: 2(N − 1) messages.
- Thrashing: reduce multiprogramming.
