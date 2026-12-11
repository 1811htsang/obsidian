---
tags:
  - urtos
  - uEDP
  - os_task_design
---

# Control Must Be Higher Priority Than Handler

## Architectural Principle

In the **A-F-P (Application – Foundation – Platform)** integration between **uEDP** and **urtos**, the **Control Task** (which executes the `uEDP` event dispatcher, `FSM`, `subframe` sequencing, `GDP` state coordination, and `FCR` fault handling) must be assigned a **higher RTOS scheduling priority** than compute-heavy or blocking **Handler Tasks**.

---

## Why Control Takes Precedence

1. **Deterministic System Responsiveness & Fault Reaction (`FCR`)**
   - The `Control Task` is responsible for critical mode transitions, safety/fault handling (`FCR`), and system-wide orchestration.
   - If a long-running `Handler Task` (e.g., DSP, FFT/MFCC extraction, Edge AI inference, or bulk protocol framing) holds equal or higher priority, critical control or fault events queued for `uEDP` suffer unbounded latency and jitter.

2. **Short, Non-Blocking Execution Profile of `uEDP`**
   - Because `uEDP` processes events using a strict **run-to-completion** discipline without blocking I/O or heavy compute inside `FSM` handlers, the `Control Task` only holds the CPU for brief, deterministic bursts before returning to a `Blocked` state on `wait_event`.
   - Giving `Control Task` higher priority does not starve lower-priority `Handler Tasks`; instead, it preempts heavy computation only long enough to dispatch pending events, update system state, and yield the CPU immediately back to worker tasks.

3. **Ordered State Transitions & Clean Event Backpressure**
   - `Handler Tasks` and ISRs communicate results back to `uEDP` solely by posting lightweight events (referencing payloads in `GDP` / fixed pools) via the platform shim (`post_event` for tasks, `post_event_from_isr` for hardware ISRs).
   - High priority on the `Control Task` ensures incoming completion or error signals are drained promptly, preventing event queue congestion and keeping `FSM` state transitions strictly serialized.

---

## Priority & Execution Hierarchy

| Execution Context | Role in A-F-P | Relative Priority | Behavior & Constraints |
| :--- | :--- | :--- | :--- |
| **Hardware ISRs** | Hardware/DMA capture (`Platform`) | Highest (Hardware IRQ) | Minimal latency; pushes events via `post_event_from_isr` or signals driver primitives without mutating `uEDP` state directly. |
| **Control Task (`uEDP`)** | Executive dispatcher (`Foundation` + `Application`) | **High (RTOS Task)** | Event-driven `FSM`/`subframe`/`FCR` orchestration; short, non-blocking steps; spends idle intervals in `Blocked` state waiting for events. |
| **Handler Tasks (`urtos`)** | Heavy compute & blocking I/O (`Platform` / workers) | **Normal / Lower (RTOS Task)** | Runs DSP, feature extraction, inference, or blocking peripherals on dedicated stacks; preempted cleanly by `Control Task` when control/fault events arrive. |

---

## Practical Safeguards

- **Keep `Control Task` strictly non-blocking:** Never place `vTaskDelay()`, blocking peripheral waits, or heavy loops inside `uEDP` event handlers—offload them to a `Handler Task`.
- **Guard shared `GDP` / pool access carefully:** Keep critical sections (`lock`/`unlock` in the shim) brief and avoid holding shared mutexes across long `Handler Task` computations so the high-priority `Control Task` is never subjected to priority inversion.
- **Reserve exceptions only for hard real-time I/O deadlines:** Only a ultra-short, deadline-critical I/O service task (such as strict DMA buffer swapping) may sit above `Control Task`, provided its execution window is bounded and minimal.
