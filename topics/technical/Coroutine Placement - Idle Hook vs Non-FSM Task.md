---
tags:
  - urtos
  - uEDP
  - coroutines
  - proto
  - scheduling
---

# Coroutine Placement: Idle Hook vs Non-FSM Task

Written for: engineers on the uEDP / urtos project who need to decide where a `proto` (`subframe`) sequence should run.

> Related: [[Event-Driven vs Co-routines]] · [[Why preemption scheduling must exists with event-driven framework]] · [[Control Must Be Higher Priority Than Handler]]

## 1. Two placements, two purposes

| Aspect | FreeRTOS co-routine (`vCoRoutineSchedule()` in idle hook) | `proto` in a non-FSM task (`Control Task`) |
| :--- | :--- | :--- |
| **Runs when** | Only when no ready task has priority above `Idle` | When the owning task is scheduled |
| **Goal** | Use leftover CPU and save RAM on very small chips | Drive short, linear, non-blocking step sequences on purpose |
| **Priority** | Lowest in the system | Same as the owning task, which is above Handler Tasks |
| **Role** | Background filler | Active orchestration of a sequence |

The idle-hook placement suits background work that can wait. The task placement suits sequences that must progress on events and keep their deadlines.

## 2. Benefits of the task placement

- **Predictable timing:** the sequence advances when its task runs, not when the system happens to go idle. A busy background task cannot starve it indefinitely.
- **Readable sequences:** a linear handshake or startup script stays in a few lines and does not need extra `FSM` states or a new RTOS task.
- **No extra stack per sequence:** the steps share the owning task's stack, as described in [[Event-Driven vs Co-routines]].

## 3. Difficulties

- **Continuation state:** stackless `proto` loses locals across a yield. Anything that must survive a yield goes into an explicit context struct. Mind the C limits on `switch` and nested loops inside the macro.
- **No internal preemption:** a step that runs long or blocks delays the whole owning task. If that task is `Control Task`, late `FCR` handling and other events are delayed too.
- **Blurred boundary with `FSM`/`TSM`:** if a linear sequence grows branches, cancellation paths, or complex error handling, it should move to `FSM`/`TSM`. Keeping it as `proto` makes the logic hard to trace.

## 4. Blind spots

1. **"Non-FSM" does not mean "stateless".** Every `proto` has hidden state: the current label/line and the saved context. Without a clear reset or exit condition, a sequence can stall mid-step.
2. **Heavy or blocking work in the wrong place.** DSP, FFT/MFCC, AI inference, or long I/O waits inside a `proto` step erode determinism and fault response. Move them to a `urtos` Handler Task.
3. **Missing timeout and abort.** When the system changes mode or raises `FCR` while a `proto` is waiting, the stale step may resume later and act on outdated conditions. Each sequence needs an explicit abort path that resets its context.
4. **Hidden coupling to event order.** Other events on the same task change the pace of the `proto`. Test both event bursts and event starvation (timeouts).

## 5. Placement rule of thumb

| Workload | Use |
| :--- | :--- |
| Background work that may wait indefinitely | FreeRTOS co-routine in idle hook (only if `croutine.c` is enabled; it is disabled in `urtos`) |
| Short, linear, non-blocking sequence with clear exit | `proto` (`subframe`) in the `Control Task` |
| Mode logic, branching, fault recovery | `FSM` / `TSM` + `FCR` + `GDP` |
| Heavy compute, blocking waits, strict preemption | `urtos` Handler Task |

Note: `croutine.c` is disabled in `urtos`, so the idle-hook option is not available in this project. The table keeps it for reference.
