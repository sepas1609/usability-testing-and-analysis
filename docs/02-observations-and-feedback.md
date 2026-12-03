# 02 — Session Observations & Qualitative Feedback

## Per-Participant Summary

### P01 (Undergraduate Student, High Tech Comfort)
- **T1–T3**: Navigated quickly, though hesitated on T2 due to the unlabeled top-right funnel icon.
- **T4**: *"Why would my medical visit summary PDF be inside Billing? I looked in Past Visits for 40 seconds."*

### P02 (Software Engineer, High Tech Comfort)
- **T1–T3**: Fastest overall (`31s` on T1). Misclicked `Sort` once before finding `Filter` on T2.
- **T4**: Found the PDF under `Billing > Invoices`, noting the information architecture mismatch.

### P03 (Marketing Analyst, Medium Tech Comfort)
- **T1**: Tapped the disabled `Confirm` button twice because the required Insurance dropdown lacked a `*` indicator.
- **T2 (Failed)**: Typed `"female dermatologist"` into the doctor name search bar, received 0 results, and gave up at `120s`.
- **T4 (Failed)**: Checked Notifications and Profile; never thought to check Billing.

### P04 (High School Teacher, Medium Tech Comfort)
- **T2**: Needed a subtle moderator prompt (`"Look near the search bar"`) to notice the filter icon.
- **T4**: Found the PDF after `96s` of trial-and-error across 3 tabs.

### P05 (Nursing Student, Unmoderated)
- **T1–T3**: Completed with minor hesitation on timezone labels (`IST` vs local time).
- **T4 (Failed)**: Abandoned at `120s` and left feedback: *"Download summary button seems missing or broken."*

### P06 (Retired Accountant, Low Tech Comfort, iPhone SE)
- **T1–T4 (0 / 4 Completed)**: Struggled with small (`11 px`) date-picker text on a smaller screen (`375 px` width), accidentally dismissed the booking modal twice, and could not distinguish unlabeled icons (`Filter` vs `Sort`).

---

## Affinity Clustering of Pain Points

1. **Information Architecture Mismatch (T4)**: 6/6 participants expected Visit Summary PDFs inside **My Visits → Past Visits**, not **Billing**.
2. **Low Discoverability of Unlabeled Icons (T2)**: 5/6 participants struggled to find gender/specialty filters hidden behind a `16 × 16 px` unlabeled funnel icon.
3. **Silent Form Validation (T1)**: Disabled `Confirm` button gave no feedback when the Insurance field was left unselected.
4. **Small Touch Targets & Contrast (P06)**: Date-picker cells (`28 × 28 px`) and `11 px` grey text failed accessibility ergonomics for older users on compact phones.
