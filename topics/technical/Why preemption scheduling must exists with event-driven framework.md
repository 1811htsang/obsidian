---
tags:
  - urtos
  - uEDP
---

# Introduction to the idea

This topic is mentioned as the first data for the second brain, as the context dives in the intersection of uEDP and RTOS (urtos) in preparation for uE-OS.

## 1. Architectural Summary

In embedded systems that require both **state/event scheduling** and **heavy computation or real-time response**, event-driven models (`Event-Driven`, such as `uEDP`) and RTOS preemptive scheduling (`Preemptive Scheduling`, such as `urtos`/FreeRTOS) address two different classes of problems:

- The **Event-Driven Framework (`uEDP`)** keeps the control flow clear through events, state machine (`FSM`), data management (`GDP`), error reporting (`FCR`), and step sequence (`subframe`).
- The **Pre-Utilizing RTOS (`urtos`)** manages multi-stacks, task priority, hardware context switching (`context switch`), resource synchronization, and executes computationally intensive blocks without halting the orchestration flow.

## 2. Limitations of the purely event-driven model when computational load increases

- **Head-of-line blocking:** If a long computational task (DSP, FFT, MFCC, AI inference, large data frame processing) runs directly within a single-threaded event loop, subsequent events will backlog until that computation step is complete.
- **Loss of response time uncertainty:** Control or troubleshooting events are prone to latency (increased latency, large jitter) when the CPU is occupied for extended periods.
- **Risks of building your own blocking + stack + preemption in the framework core:** Adding your own stack for each context, blocking queues, and preemption mechanisms to the framework is like creating a mini-RTOS—prone to register save/restore errors, FPUs, stack overflows, priority inversions, or deadlocks, and diluting the lightweight nature of the event scheduling core.

## 3. Reasons why Preemptive RTOS is mandatory for computing and resource allocation

1. **Preemption:** High-priority or heavy tasks can be scheduled separately without waiting for other tasks to release their privileges (cooperative yield).
2. **Context and Stack Isolation:** Each task has its own stack and its context register is saved/restored through a CPU architecture-specific mechanism (Cortex-M ARM, Xtensa, RISC-V, etc.) at the RTOS's port layer—something that standard C libraries or `setjmp`/`longjmp` do not provide.
3. **Controlled Resource Allocation:** RTOS provides queuing, locking/synchronization, synchronization flags (`Event Group` for infrastructure bit flag synchronization), and memory management (`heap_4` for contiguous RAM or `heap_5` when multiple non-contiguous RAM areas are combined, prioritizing fixed/initial allocation for core structures).
4. **Scaling for Multi-Core Systems:** Allows the allocation of computational or I/O tasks to appropriate tasks/cores while maintaining orderly event communication.

## 4. Principles of combining `uEDP` and `urtos` according to the A-F-P architecture

- **Application (A):** Contains business logic, `FSM`, `subframe`, `GDP`, and error handling `FCR`; it does not directly depend on the RTOS API or CPU registers.
- **Foundation (F):** Contains the `uEDP` core and open-port interface (minimal `shim`: waits for events, sends events from tasks/ISRs, short-term locks, fetches ticks).
- **Platform (P):** Contains `urtos` (RTOS kernel + architecture/compiler ports selected via the build system `CMake`/`Kconfig`), the `shim` interface layer, and hardware drivers/HALs.
- **Preserving the execution order of `uEDP`:** Place the `uEDP` scheduler in a dedicated task and specify that computationally intensive tasks or ISRs only send events (`post_event`) to the `uEDP` queue instead of directly modifying the `FSM`/`GDP` state from multiple stacks. This ensures that even if the RTOS performs multi-stack preemption, the event processing order of `uEDP` remains clearly sequential.
