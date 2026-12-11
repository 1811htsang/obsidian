---
tags:
  - linux
  - version_control
---

# The Linux Kernel Version Control Model

The Linux kernel is one of the largest collaborative software projects in the world. To manage thousands of patches per release cycle without sacrificing stability or speed, the Linux community relies on a **distributed, hierarchical version control model** built around Git.

---

## 1. Core Architecture: Hierarchical "Lieutenant" Model

Rather than using a single centralized repository where every developer pushes directly to a main branch, Linux uses a **chain of trust** structured as a tree:

```text

                [ Linus Torvalds (Mainline) ]
                             ▲
                             │ (Pull Requests)
        ┌────────────────────┼────────────────────┐
        ▼                    ▼                    ▼
[Subsystem Maintainer] [Subsystem Maintainer] [Subsystem Maintainer]
  (e.g., Networking)      (e.g., Filesystems)     (e.g., ARM/x86)
        ▲                    ▲                    ▲
        │ (Patches via Email)│                    │
  [Developers]         [Developers]         [Developers]
```

1. **Individual Developers:** Write code, test changes locally, and submit patches via **mailing lists** (e.g., LKML — Linux Kernel Mailing List) using `git format-patch` and `git send-email`.
2. **Subsystem Maintainers ("Lieutenants"):** Review patches on the mailing list, apply accepted patches to their own Git trees, and perform initial integration and testing.
3. **Integration Trees (`linux-next`):** Before changes reach Linus, subsystem maintainers feed their branches into `linux-next`, an automated daily integration tree used to catch cross-subsystem merge conflicts and build regressions early.
4. **Mainline (`torvalds/linux.git`):** Linus Torvalds pulls vetted branches from subsystem maintainers via signed Git tags and merges them into the official mainline repository.

---

## 2. The Kernel Release Lifecycle

A standard mainline Linux kernel release cycle spans roughly **8 to 12 weeks** and alternates between two strictly defined phases: the **Merge Window** and the **Stabilization (`-rc`) Phase**.

```text
[Release vX.Y] ──► [ Merge Window (~2 wks) ] ──► [-rc1] ──► [ Stabilization (~6-10 wks: -rc2 ... -rc7/8) ] ──► [Release vX.Y+1]
```

### Phase 1: The Merge Window (~2 Weeks)

- **When it opens:** Immediately after a stable mainline version (e.g., `v6.10`) is tagged and released.
- **What happens:** Linus accepts pull requests from subsystem maintainers containing **new features, new drivers, architectural updates, and major cleanups**.
- **Prerequisite:** Code merged during this window must already be mature, reviewed on mailing lists, and tested in `linux-next`. Unreviewed or last-minute experimental code is rejected.
- **When it closes:** After roughly two weeks, Linus closes the merge window and tags **`-rc1`** (Release Candidate 1).

### Phase 2: The Stabilization Phase (`-rc1` to `-rc7`/`-rc8`, ~6–10 Weeks)

- **Rule change (Feature Freeze):** Once `-rc1` is released, **no new features are accepted**. If a feature misses the merge window, it must wait until the next release cycle.
- **Focus:** Only **bug fixes, regression fixes, and documentation/build fixes** are merged.
- **Weekly Cadence:** Linus releases a new `-rc` tag roughly every Sunday (`-rc2`, `-rc3`, up to `-rc7` or occasionally `-rc8` if major bugs persist).
- **Bisection & Testing:** Testers, CI systems (such as KernelCI and 0-Day), and developers run `-rc` kernels across diverse hardware. When a regression occurs, developers use `git bisect` to pinpoint the exact offending commit and submit a fix.
- **Final Release:** Once regression counts drop to an acceptable level (typically one week after `-rc7`), Linus tags the final stable release (e.g., `v6.11`), and the next merge window opens immediately.

---

## 3. Post-Release Maintenance: Stable & LTS Trees

Once a mainline version is released, Linus moves on to the next merge window. Maintenance of released kernels is handed off to the **Stable Team** (led by Greg Kroah-Hartman and Sasha Levin):

- **Stable Releases (`vX.Y.Z`):** Receive backported bug fixes and security patches from mainline. A rule of stable kernels is *"First in mainline"*—a fix must be merged into Linus's mainline tree before it can be backported to a stable branch.
- **Long-Term Support (LTS):** Selected kernel versions (typically one per year) are designated as LTS and maintained for several years (usually 2 to 6 years) to support enterprise distributions and embedded systems.

---

## 4. Key Git Practices in Linux Development

| Practice | Purpose in the Linux Workflow |
| :--- | :--- |
| **Patch-by-Email (`git send-email`)** | Enables inline code review, archival on public mailing lists (`lore.kernel.org`), and decentralized discussion without vendor lock-in. |
| **Signed-off-by (`-s` / DCO)** | Certifies the Developer Certificate of Origin (DCO), tracking legal provenance and chain of custody for every patch. |
| **Clean, Atomic Commits** | Each commit represents one logical change that compiles and passes tests, making `git bisect` reliable across hundreds of thousands of commits. |
| **Signed Pull-Request Tags** | Subsystem maintainers sign annotated Git tags (`git tag -s`) when sending pull requests to Linus to cryptographically verify authenticity. |
| **No Rebasing Public History** | Maintainers avoid rebasing branches once published or integrated into `linux-next` so downstream testers and Linus can merge cleanly. |

---

## 5. Summary Comparison

| Aspect | Merge Window | Stabilization (`-rc`) | Stable / LTS Trees |
| :--- | :--- | :--- | :--- |
| **Duration** | ~2 weeks | ~6–10 weeks | Months (Stable) to Years (LTS) |
| **Primary Maintainer** | Linus Torvalds | Linus Torvalds | Stable Maintainers (Greg KH, etc.) |
| **Allowed Changes** | New features, drivers, refactors | Bug & regression fixes only | Backported fixes & security patches |
| **Git Tag Format** | `vX.Y` (start) $\rightarrow$ `vX.Y+1-rc1` (end) | `vX.Y+1-rc1` $\rightarrow$ `vX.Y+1-rc7/8` | `vX.Y.1`, `vX.Y.2`, ... |
