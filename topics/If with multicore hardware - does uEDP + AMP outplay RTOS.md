---
tags:
  - urtos
  - uEDP
  - amp
---

# In general

This section is an extension of LINK [[Why preemption scheduling must exists with event-driven framework]].

There is a reduction in the need for clearly "role-isolated" cores, but it does NOT disappear entirely—especially in cores that still handle multiple concurrent threads, have tight deadlines, or require synchronization/IPC/shared resource management between cores in an AMP (Asymmetric Multiprocessing) architecture.

In AMP, each core runs a separate role or software image (e.g., one core for event scheduling/uEDP, one core for heavy computation like DSP/AI, or one core running Linux/RTOS controlling peripherals). Completely separating the heavy load to another core reduces CPU contention pressure on the event scheduling core, but the need for an RTOS on each core directly depends on the complexity of the internal load within that core.

## When does uEDP + AMP outperform RTOS?

- **A core dedicated to a purely event-driven/FSM role (like the core running `uEDP`):** When computationally intensive tasks (DSP, FFT/MFCC, AI, heavy protocols, etc.) are pushed to other cores in the AMP cluster, the event scheduling core is no longer "bottlenecked" by long computation blocks. If this core only runs a lightweight event scheduling loop + `FSM` + `subframe`, the need for multi-stack preemption on that core alone is significantly reduced.
- **Satellite/co-processor cores performing specialized tasks:** A core that only receives DMA/interrupt data frames, runs a fixed pipeline, or returns events via IPC/mailbox can run efficiently with a minimalist event loop without needing a full suite of heavy multi-tasking scheduling services.

## Why RTOS is still necessary in some cases

- **Within a single core, there are still multiple threads with different priorities:** AMP divides the process among cores and does not automatically resolve issues within a single core when there are multiple threads (for example, one core handling interrupts/communication, running background tasks, and needing a preemption for an urgent thread).
- **Inter-core communication (IPC), software interrupts (IPI), and shared memory:** In AMP, cores exchange events/data via shared memory, mailboxes, ring buffers, or inter-processor interrupts (IPIs). The RTOS (or accompanying infrastructure layer) helps manage queues, synchronization, cache coherence/safe memory, and coordinate message sending/receiving tasks between cores.
- **Resource Management & System Reliability:** When a core expands by adding more modules (protocols, storage, diagnostics, watchdog, heap management via `heap_4`/`heap_5`), having an RTOS helps decouple the stack, control stack overflows, handle timeouts, and maintain better determinism compared to manually adding synchronization mechanisms to the event loop.
- **Consistency of the `A-F-P` (`uEDP` + `urtos`) architecture:** If each target/core arbitrarily chooses a different execution method, testing and maintenance costs increase. Keeping `uEDP` as the standard orchestration layer (`Foundation`) and using `urtos` as the execution layer (`Platform`) on cores requiring multitasking/preemption helps create a consistent architecture.
