# 01 — Usability Test Plan: QuickMed Mobile App

## 1. Study Objectives
Evaluate the baseline usability of **QuickMed** (a mobile telehealth & clinic appointment booking application) across core patient workflows to identify navigation bottlenecks, form friction, and accessibility barriers prior to the v2 redesign.

> **Study Scope Note**: This repository models a **6-participant pilot usability benchmark** (`5 moderated + 1 unmoderated`, `24 task trials` total) using structured session logs (`data/session_logs.csv`) and System Usability Scale responses (`data/sus_responses.csv`).

---

## 2. Participant Recruitment & Screening

Target mix of 6 representative users spanning diverse ages and digital comfort levels:

| ID | Age Group | Profile | Tech Comfort | Device | Session Mode |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **P01** | 18–24 | Undergraduate Student | High | iPhone 14 (iOS 18) | Moderated (Think-Aloud) |
| **P02** | 25–34 | Software Engineer | High | Pixel 8 (Android 15) | Moderated (Think-Aloud) |
| **P03** | 25–34 | Marketing Analyst | Medium | iPhone 13 (iOS 17) | Moderated (Think-Aloud) |
| **P04** | 35–44 | High School Teacher | Medium | Samsung A54 (Android 14) | Moderated (Think-Aloud) |
| **P05** | 18–24 | Nursing Student | Medium | OnePlus 11 (Android 14) | Unmoderated |
| **P06** | 55–64 | Retired Accountant | Low | iPhone SE (iOS 17) | Moderated (Think-Aloud) |

---

## 3. Task Scenarios & Success Criteria

| Task | Scenario Prompt Given to Participant | Success Criteria | Time Cap |
| :---: | :--- | :--- | :---: |
| **T1** | *"You have a mild fever and want to book a General Consultation for tomorrow morning."* | Reaches booking confirmation screen with date, slot, and insurance selected | `120 s` |
| **T2** | *"Find an available female dermatologist for an online video consult."* | Applies both `Dermatology` specialty and `Female` gender filter | `120 s` |
| **T3** | *"Your schedule changed. Move your upcoming Friday appointment to Monday afternoon."* | Locates existing visit and confirms new slot | `120 s` |
| **T4** | *"You need your last visit summary PDF for university/employer reimbursement."* | Locates and triggers the Visit Summary PDF download | `120 s` |

---

## 4. Quantitative & Qualitative Metrics

1. **Task Completion Rate (%)**: Binary pass/fail per trial (`1 = completed independently within time cap`, `0 = failed or abandoned`).
2. **Time-on-Task (seconds)**: Elapsed time from reading the prompt to reaching the target confirmation state.
3. **Error / Misclick Count**: Number of wrong-path taps, unexpected dead-ends, or validation errors per task.
4. **SEQ (Single Ease Question)**: Post-task rating from `1` (*Very Difficult*) to `7` (*Very Easy*).
5. **SUS (System Usability Scale)**: Standard 10-item post-session questionnaire (`0–100` composite score, benchmark = `68`).
