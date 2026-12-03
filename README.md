# QuickMed — Usability Testing & Analysis

A structured, reproducible **Usability Testing & Analysis** study evaluating **QuickMed** (a mobile telehealth & clinic appointment booking app) across **6 pilot participants** (`P01`–`P06`) and **4 core task scenarios** (`24 trials`).

## 1. Task Completion & Time-on-Task

![Task Completion and Mean Time](assets/svg/01-task-completion-and-time.svg)

## 2. System Usability Scale (SUS) & Issue Severity

![SUS Score Distribution and Severity Breakdown](assets/svg/02-sus-and-severity-breakdown.svg)

## Key Findings & Recommendations

| Task | Completion | Mean Time | Errors | Mean SEQ | Primary Usability Issue |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **T1: Book General Consultation** | `83.3%` | `57.5 s` | `8` | `5.17` | Silent disabled `Confirm` button on required Insurance field |
| **T2: Filter Female Dermatologist** | `66.7%` | `87.8 s` | `17` | `3.17` | Unlabeled filter icon & weak search keyword parsing |
| **T3: Reschedule Existing Visit** | `83.3%` | `65.0 s` | `8` | `4.50` | `My Visits` entry point hidden on Home for older users |
| **T4: Download Visit Summary PDF** | `50.0%` | `100.0 s` | `18` | `2.00` | PDF buried under `Billing` instead of `Past Visits` |

- **Mean SUS Score**: **`57.1 / 100`** (below the `68.0` industry benchmark), driven primarily by T4's information architecture mismatch and small touch targets (`28 px`) on compact phones (`P06`).

## Repository Structure

```text
usability-testing-and-analysis/
├── app/
│   ├── index.html          # Testable QuickMed app (v1 Baseline vs. v2 Fixed)
│   ├── styles.css
│   └── app.js
├── assets/
│   └── svg/
│       ├── 01-task-completion-and-time.svg
│       └── 02-sus-and-severity-breakdown.svg
├── data/
│   ├── participants.csv
│   ├── session_logs.csv
│   └── sus_responses.csv
├── docs/
│   ├── 01-usability-test-plan.md
│   ├── 02-observations-and-feedback.md
│   └── 03-findings-and-recommendations.md
├── scripts/
│   └── analyze_usability.py
└── tests/
    └── validate_analysis.py
```

## Documentation

- [01 — Usability Test Plan & Scenarios](docs/01-usability-test-plan.md)
- [02 — Session Observations & Qualitative Feedback](docs/02-observations-and-feedback.md)
- [03 — Findings Report & Design Improvement Recommendations](docs/03-findings-and-recommendations.md)

## Reproducing the Product & Analysis

Open [app/index.html](app/index.html) in any browser (or serve locally) to test **QuickMed v1 (Baseline)** with the exact usability issues vs. **QuickMed v2 (Redesigned)**:

```bash
python3 -m http.server 8000
# Open http://localhost:8000/app/
```

Recompute all task metrics, SUS scores, and SVG charts directly from the raw CSVs:

```bash
python3 scripts/analyze_usability.py
python3 tests/validate_analysis.py
```
