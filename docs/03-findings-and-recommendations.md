# 03 — Findings Report & Design Improvement Recommendations

## Executive Metrics Summary (Computed from `data/`)

Run `python3 scripts/analyze_usability.py` to reproduce all exact figures below:

| Task | Completion Rate | Mean Time (s) | Total Errors | Mean SEQ (1–7) |
| :--- | :---: | :---: | :---: | :---: |
| **T1: Book General Consultation** | `83.3%` (5/6) | `57.5 s` | `8` | `5.17` |
| **T2: Filter Female Dermatologist** | `66.7%` (4/6) | `87.8 s` | `17` | `3.17` |
| **T3: Reschedule Existing Visit** | `83.3%` (5/6) | `65.0 s` | `8` | `4.50` |
| **T4: Download Visit Summary PDF** | `50.0%` (3/6) | `100.0 s` | `18` | `2.00` |

- **Overall Mean SUS Score**: **`57.1 / 100`** (Below the `68.0` industry benchmark; range `25.0` [P06] to `77.5` [P02]).

---

## Prioritized Findings & Design Refinements

### Finding 1 (Critical — Severity 4): Visit Summary PDF Buried Under Billing
- **Evidence**: `50.0%` completion rate on T4, `18` errors, lowest SEQ (`2.00 / 7`).
- **Recommendation**: Move **Download Visit Summary (PDF)** directly into **My Visits → Past Visit Card**, and keep a secondary link in Billing.

### Finding 2 (Critical — Severity 4): Unlabeled Filter Icon & Weak Search Parsing
- **Evidence**: `66.7%` completion rate on T2, `17` errors; P03 searched `"female dermatologist"` with zero results.
- **Recommendation**: Replace the unlabeled funnel icon with a visible **`Filters` pill button** + horizontal quick-filter chips (`Specialty`, `Gender`, `Video`), and enable keyword matching on specialty/gender in search.

### Finding 3 (Major — Severity 3): Silent Disabled Button in Booking Form
- **Evidence**: P03 and P04 tapped the disabled `Confirm` button repeatedly without knowing Insurance was required.
- **Recommendation**: Mark required fields with `*`, keep `Confirm` clickable, and scroll to / highlight missing fields with inline error copy (`"Please select an insurance plan"`).

### Finding 4 (Major — Severity 3): Compact Date-Picker & Small Text on Mobile
- **Evidence**: P06 (`iPhone SE`) failed all 4 tasks (`SUS = 25.0`) due to `28 px` calendar tap targets and `11 px` labels.
- **Recommendation**: Enforce `44 × 44 px` minimum touch targets on calendar dates, increase base body text to `15–16 px`, and use explicit text labels beneath navigation icons.

---

## Expected Impact of v2 Redesign (Target Benchmark)
After implementing Findings 1–4, a follow-up 6-participant validation round should target:
- **T4 Completion Rate**: `50.0%` → `≥ 90%`
- **T2 Completion Rate**: `66.7%` → `≥ 90%`
- **Mean SUS Score**: `57.1` → `≥ 80.0` (Grade A-)
