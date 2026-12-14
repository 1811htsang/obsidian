# Second Brain Vault

Personal knowledge base, cross-repository learning hub, long-term operational datasets (`CSV`), and Markdown note templates managed in **Obsidian** with **Git** version control.

---

## Purpose & Orientation

This repository serves as a **Second Brain** designed to connect continuous learning across courses, technical topics, and multiple code/project repositories without duplicating source code or fragmenting notes:

- **Courses & Multi-Topic Notes:** Structured study notes, concept breakdowns, and linked references across academic subjects and engineering topics.
- **Long-Term Datasets (`CSV`):** SSOT data files for planned work sessions (`data/events.csv`, read and written by Kalenthe) and gantrack archives. Kept as clean `.csv` files for easy inspection and reuse.
- **Daily Time Logs (`time-log/`):** Actual time per completed liflo card, one file per day. Each entry is a single line: `- [CODE] Name - 42 min (completed 14:30)`.
- **Markdown Templates:** Reusable note templates inserted into Markdown files to keep structure consistent across study sessions, technical logs, and reviews.
- **Cross-Repo Knowledge Hub:** Captures transferable insights, architecture/workflow notes, and links to active repositories while letting each code repository remain the home for implementation details.

---

## Suggested Vault Layout

> Adjust folder names to match your exact setup while keeping knowledge, datasets, and templates separated.

```text
.
├── courses/          # Course notes, syllabi, lectures, and study summaries
├── topics/           # Cross-cutting technical and domain notes
├── data/             # SSOT data files (events.csv for Kalenthe) and gantrack CSV archives
├── time-log/         # Daily actual-time logs, one YYYY-MM-DD.md per day
├── templates/        # Markdown templates for template inserter workflows
└── README.md         # Vault overview and usage conventions
```

---

## Workflow Across Tools & Repositories

Capture & Structure (Obsidian + Templates): Create or update Markdown notes using templates, linking related concepts and referencing relevant external repositories when needed.

Plan & Log Time: Add planned work sessions to `data/events.csv` in Kalenthe. Append completed liflo cards to `time-log/YYYY-MM-DD.md` before completing the card. Do not edit a planned session to match actual time.

Maintain Long-Term Data (CSV): Update `data/events.csv` and gantrack archives deliberately, and commit them with the note changes.

Active Recall (Google NotebookLM): Use curated notes and study materials to generate practice questions and review weak areas, then feed refinements back into the vault.

Version & Sync (Git): Commit meaningful note, template, and .csv updates with clear commit messages to preserve full history.

---

## Conventions

Plain Text First: Prefer standard Markdown (.md) and .csv files so diffs in Git stay readable and portable across editors.

Link Instead of Copy: Link across notes and reference external repositories by name, path, or module rather than pasting large code blocks into knowledge notes.

Keep Templates Lean: Store only repeatable structure and placeholders in templates; move static instructions into documentation.

Single Source of Truth: This vault is the SSOT for notes, project documentation, checklists, the planned-session file `data/events.csv`, and actual time logs. Work items, their `Urgency`, and open/done status live in gantrack, not here. Do not copy gantrack status into notes; link the item by its `Name`.

Identifiers: Reference work items by `Name` or ticket ID, never by gantrack HEX ID. HEX IDs are regenerated on import.
