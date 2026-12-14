---
tags:
  - urtos
  - uEDP
  - event-driven
  - coroutines
---

# Event-Driven vs. Co-routines: Why Co-routines Are Rejected Globally While `proto` (`subframe`) Is Accepted for Non-FSM/TSM Tasks

> See also: [[Coroutine Placement - Idle Hook vs Non-FSM Task]] (where a `proto` sequence should run, and its blind spots)

## 1. Architectural Distinction: Event-Driven vs. Co-routines

Although both paradigms avoid allocating heavy independent stacks for simple sequential steps, they represent fundamentally different control-flow models:

| Dimension | Event-Driven (`uEDP`) | Co-routines (e.g., FreeRTOS `croutine.c` / Stackful & Stackless Coroutines) |
| :--- | :--- | :--- |
| **Control Model** | Explicit **events** drive deterministic transitions across **states** (`FSM`/`TSM`) and structured data (`GDP`). | A function suspends (`yield`/`await`) mid-execution and resumes later at the saved continuation point. |
| **State Visibility** | **Explicit and inspectable:** System state is centralized in `FSM`/`TSM` state variables, `GDP`, and `FCR` fault records. | **Implicit in control flow:** Execution progress is encoded inside continuation labels, line numbers, or preserved frames. |
| **Scheduling Discipline** | Run-to-completion event steps on `Control Task`, backed by `urtos` **preemptive multi-stack tasks** when real preemption or blocking I/O is needed. | Typically **cooperative** (`yield`-based) and coupled to specific macro/compiler/stack tricks. |
| **Cleanup & Fault Handling** | Deterministic transition into error states (`FCR`) on any unexpected event or timeout. | Suspending across complex scopes makes resource lifetimes, lock ownership, and unwind paths fragile. |

---

## 2. Why Co-routines Are Rejected as a Core Execution Model

1. **Conflict with Explicit State & Fault Governance (`FSM` / `TSM` / `FCR`):**
   - `uEDP` relies on explicit state transitions so every reaction to an event or fault (`FCR`) is deterministic, auditable, and testable.
   - General-purpose co-routines hide execution state inside mid-function suspension points, blurring state boundaries and complicating fault recovery.
2. **Redundancy and Maintenance Burden in `urtos`:**
   - FreeRTOS `croutine.c` introduces cooperative scheduling complexity, shared-stack constraints, and separate APIs (`crDELAY`, `crQUEUE_SEND`) alongside standard tasks—which is why `croutine.c` is explicitly disabled in `urtos`.
   - Whenever genuine preemption, blocking I/O, or independent stack isolation is required, `urtos` already provides full preemptive **Handler Tasks**.
3. **Portability and Tooling Fragility:**
   - Stackful co-routines require architecture-specific context manipulation, while macro-based stackless co-routines impose strict C syntactic constraints (such as `switch`-statement restrictions and limits on local automatic variables across yield points).

---

## 3. Why `proto` (`subframe`) Is Accepted for Non-FSM/TSM Tasks in `uEDP`

Within `uEDP`, **`proto` (protothread-style `subframe` sequencing)** is intentionally permitted—**strictly scoped to linear, non-FSM/TSM sub-procedures**—for the following architectural reasons:

1. **Zero Extra Stack & Pure Standard C Portability:**
   - `proto` (`subframe`) operates directly inside the existing `Control Task` stack frame using pure, hardware-agnostic C constructs—requiring zero assembly, zero `setjmp`/`longjmp`, and zero additional RTOS task overhead.
2. **Ideal Fit for Linear, Transient Step Sequences (Non-FSM/TSM):**
   - Many operational routines (e.g., multi-step initialization handshakes, sequential command-acknowledge transactions, or timed startup/teardown sequences) are strictly linear pipelines rather than reactive state machines with complex branching topologies.
   - Modeling a simple 4-step linear handshake as a full `FSM`/`TSM` introduces unnecessary state-table boilerplate, whereas `proto` expresses the sequence cleanly in a few lines while remaining **100% run-to-completion and non-blocking** on every event tick.
3. **Strict Architectural Containment:**
   - **No replacement of `FSM`/`TSM`:** System modes, reactive control, and fault policies (`FCR`) remain governed by `FSM`/`TSM` and `GDP`.
   - **No replacement of `urtos` `Handler Tasks`:** Any step involving heavy computation (DSP, FFT/MFCC, AI) or true blocking hardware waits is still offloaded to a preemptive `urtos` `Handler Task`.
   - **Controlled local state:** Any variable that must survive across a `proto` yield point is explicitly stored in a dedicated `subframe` context struct rather than fragile stack locals.

---

## 4. Decision Matrix for Control-Flow Constructs in `uEDP` + `urtos`

| Workload / Pattern | Chosen Mechanism | Layer | Rationale |
| :--- | :--- | :--- | :--- |
| **System modes, reactive branching, fault recovery** | `FSM` / `TSM` + `FCR` + `GDP` | `Application` / `Foundation` (`uEDP`) | Explicit states, deterministic transitions, full observability. |
| **Short, linear, non-blocking step sequences** | `proto` (`subframe`) | `Application` / `Foundation` (`uEDP`) | Lightweight sequential clarity without task/stack overhead or RTOS coupling. |
| **Heavy compute, blocking I/O, strict preemption** | Preemptive `Handler Task` | `Platform` (`urtos`) | True hardware context switching, stack isolation, priority preemption. |
| **General-purpose cooperative co-routines (`croutine.c`)** | **Rejected** | N/A | Redundant with `urtos` tasks, obscures `FSM` state, degrades portability. |
