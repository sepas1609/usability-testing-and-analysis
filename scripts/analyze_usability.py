#!/usr/bin/env python3
"""Analyze usability session logs and SUS responses, and generate SVG charts."""

import csv
from pathlib import Path
import statistics
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
SVG_DIR = ROOT / "assets" / "svg"
FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"


def compute_sus(row: dict[str, str]) -> float:
    """Compute Brooke's System Usability Scale (0-100) for a single participant."""
    odd_sum = sum(int(row[f"q{i}"]) - 1 for i in (1, 3, 5, 7, 9))
    even_sum = sum(5 - int(row[f"q{i}"]) for i in (2, 4, 6, 8, 10))
    return 2.5 * (odd_sum + even_sum)


def load_metrics() -> tuple[list[dict], list[dict]]:
    with (DATA_DIR / "session_logs.csv").open(encoding="utf-8") as f:
        sessions = list(csv.DictReader(f))

    by_task: dict[str, list[dict]] = {}
    for row in sessions:
        by_task.setdefault(row["task_id"], []).append(row)

    task_stats = []
    for tid in sorted(by_task.keys()):
        rows = by_task[tid]
        n = len(rows)
        comp = sum(int(r["completed"]) for r in rows)
        times = [int(r["time_sec"]) for r in rows]
        errors = sum(int(r["errors"]) for r in rows)
        seqs = [int(r["seq_rating"]) for r in rows]
        task_stats.append({
            "task_id": tid,
            "task_name": rows[0]["task_name"],
            "completion_pct": round(100.0 * comp / n, 1),
            "passed": comp,
            "total": n,
            "mean_time": round(statistics.mean(times), 1),
            "total_errors": errors,
            "mean_seq": round(statistics.mean(seqs), 2),
        })

    with (DATA_DIR / "sus_responses.csv").open(encoding="utf-8") as f:
        sus_rows = list(csv.DictReader(f))

    sus_scores = [
        {"participant_id": r["participant_id"], "sus": round(compute_sus(r), 1)}
        for r in sus_rows
    ]
    return task_stats, sus_scores


def render_task_chart(task_stats: list[dict]) -> str:
    w, h = 1120, 480
    lines = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" font-family="{FONT}">',
        '  <title>Task Completion Rate and Mean Time-on-Task</title>',
        '  <rect width="1120" height="480" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>',
        '  <text x="40" y="46" font-size="20" font-weight="700" fill="#0F172A">QuickMed Usability Benchmark — Task Completion &amp; Time-on-Task (n = 6)</text>',
        '  <text x="40" y="70" font-size="13" fill="#475569">Computed directly from data/session_logs.csv (4 tasks × 6 participants = 24 trials)</text>',
        '  <text x="360" y="110" font-size="12" font-weight="700" fill="#4F46E5">COMPLETION RATE (%)</text>',
        '  <text x="760" y="110" font-size="12" font-weight="700" fill="#0F172A">MEAN TIME (SEC)</text>',
    ]
    for i, t in enumerate(task_stats):
        y = 140 + i * 78
        comp_w = int(t["completion_pct"] * 3.0)
        time_w = int(t["mean_time"] * 2.2)
        comp_color = "#059669" if t["completion_pct"] >= 80 else ("#D97706" if t["completion_pct"] >= 60 else "#DC2626")
        lines.extend([
            f'  <text x="40" y="{y + 18}" font-size="14" font-weight="700" fill="#0F172A">{escape(t["task_id"])}: {escape(t["task_name"])}</text>',
            f'  <text x="40" y="{y + 38}" font-size="12" fill="#64748B">Errors: {t["total_errors"]} • Mean SEQ: {t["mean_seq"]}/7</text>',
            f'  <rect x="360" y="{y + 4}" width="300" height="24" rx="6" fill="#F1F5F9"/>',
            f'  <rect x="360" y="{y + 4}" width="{comp_w}" height="24" rx="6" fill="{comp_color}"/>',
            f'  <text x="{360 + comp_w + 10}" y="{y + 21}" font-size="12" font-weight="700" font-family="{MONO}" fill="#0F172A">{t["completion_pct"]}% ({t["passed"]}/{t["total"]})</text>',
            f'  <rect x="760" y="{y + 4}" width="264" height="24" rx="6" fill="#F1F5F9"/>',
            f'  <rect x="760" y="{y + 4}" width="{time_w}" height="24" rx="6" fill="#4F46E5"/>',
            f'  <text x="{760 + time_w + 10}" y="{y + 21}" font-size="12" font-weight="700" font-family="{MONO}" fill="#0F172A">{t["mean_time"]}s</text>',
        ])
    lines.append("</svg>")
    return "\n".join(lines) + "\n"


def render_sus_chart(sus_scores: list[dict]) -> str:
    w, h = 1120, 440
    mean_sus = round(statistics.mean(s["sus"] for s in sus_scores), 1)
    lines = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" font-family="{FONT}">',
        '  <title>SUS Score Distribution vs Industry Benchmark</title>',
        '  <rect width="1120" height="440" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>',
        '  <text x="40" y="46" font-size="20" font-weight="700" fill="#0F172A">System Usability Scale (SUS) Scores by Participant</text>',
        f'  <text x="40" y="70" font-size="13" fill="#475569">Overall Mean SUS: {mean_sus} / 100 (Industry Benchmark = 68.0)</text>',
    ]
    # Benchmark line at 68
    bench_y = 360 - int(68 * 2.4)
    lines.append(f'  <line x1="60" y1="{bench_y}" x2="660" y2="{bench_y}" stroke="#DC2626" stroke-width="2" stroke-dasharray="6 4"/>')
    lines.append(f'  <text x="668" y="{bench_y + 4}" font-size="11" font-weight="700" fill="#DC2626">Benchmark (68.0)</text>')

    for i, s in enumerate(sus_scores):
        bx = 80 + i * 92
        bh = int(s["sus"] * 2.4)
        by = 360 - bh
        color = "#059669" if s["sus"] >= 68 else "#D97706" if s["sus"] >= 50 else "#DC2626"
        lines.extend([
            f'  <rect x="{bx}" y="{by}" width="54" height="{bh}" rx="6" fill="{color}"/>',
            f'  <text x="{bx + 27}" y="{by - 8}" text-anchor="middle" font-size="12" font-weight="700" font-family="{MONO}" fill="#0F172A">{s["sus"]}</text>',
            f'  <text x="{bx + 27}" y="384" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">{escape(s["participant_id"])}</text>',
        ])

    # Right-side Issue Severity Summary
    lines.extend([
        '  <rect x="780" y="106" width="300" height="274" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>',
        '  <text x="804" y="140" font-size="15" font-weight="700" fill="#0F172A">Key Findings Summary</text>',
        '  <rect x="804" y="162" width="252" height="48" rx="8" fill="#FEF2F2" stroke="#FECACA"/>',
        '  <text x="820" y="184" font-size="12" font-weight="700" fill="#991B1B">Critical (Sev 4): 2 Issues</text>',
        '  <text x="820" y="200" font-size="11" fill="#7F1D1D">PDF in Billing • Unlabeled Filter</text>',
        '  <rect x="804" y="224" width="252" height="48" rx="8" fill="#FFFBEB" stroke="#FDE68A"/>',
        '  <text x="820" y="246" font-size="12" font-weight="700" fill="#B45309">Major (Sev 3): 2 Issues</text>',
        '  <text x="820" y="262" font-size="11" fill="#92400E">Silent Confirm • 28px Date Targets</text>',
        '  <rect x="804" y="286" width="252" height="68" rx="8" fill="#EEF2FF" stroke="#C7D2FE"/>',
        '  <text x="820" y="310" font-size="12" font-weight="700" fill="#4F46E5">v2 Re-Test Target</text>',
        f'  <text x="820" y="330" font-size="12" fill="#312E81">Mean SUS: {mean_sus} → 80.0+ (Grade A-)</text>',
        "</svg>",
    ])
    return "\n".join(lines) + "\n"


def main() -> None:
    task_stats, sus_scores = load_metrics()
    mean_sus = round(statistics.mean(s["sus"] for s in sus_scores), 1)
    SVG_DIR.mkdir(parents=True, exist_ok=True)
    (SVG_DIR / "01-task-completion-and-time.svg").write_text(render_task_chart(task_stats), encoding="utf-8")
    (SVG_DIR / "02-sus-and-severity-breakdown.svg").write_text(render_sus_chart(sus_scores), encoding="utf-8")
    print(f"Mean SUS: {mean_sus}")
    for t in task_stats:
        print(f"{t['task_id']}: completion={t['completion_pct']}%, mean_time={t['mean_time']}s, errors={t['total_errors']}, seq={t['mean_seq']}")


if __name__ == "__main__":
    main()
