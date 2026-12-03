#!/usr/bin/env python3
"""Validate usability datasets, computed metrics, SVG charts, and README links."""

from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from analyze_usability import load_metrics  # noqa: E402


def test_metrics_and_datasets() -> None:
    task_stats, sus_scores = load_metrics()
    assert len(task_stats) == 4, "Expected 4 tasks in session_logs.csv"
    assert len(sus_scores) == 6, "Expected 6 participants in sus_responses.csv"
    for s in sus_scores:
        assert 0.0 <= s["sus"] <= 100.0, f"Invalid SUS score: {s}"


def test_svg_charts_valid() -> None:
    for name in ("01-task-completion-and-time.svg", "02-sus-and-severity-breakdown.svg"):
        path = ROOT / "assets" / "svg" / name
        assert path.exists(), f"Missing SVG chart: {path}"
        tree = ET.parse(path)
        assert tree.getroot().tag.endswith("svg"), f"Invalid SVG root in {name}"


def test_readme_links_resolve() -> None:
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    links = re.findall(r"\[[^\]]+\]\(([^)#]+)\)", readme)
    for rel in links:
        if rel.startswith("http://") or rel.startswith("https://"):
            continue
        assert (ROOT / rel).exists(), f"Broken link in README.md: {rel}"


def test_quickmed_app_exists() -> None:
    app_html = ROOT / "app" / "index.html"
    app_js = ROOT / "app" / "app.js"
    assert app_html.exists() and app_js.exists(), "Missing testable QuickMed app files"
    js_text = app_js.read_text(encoding="utf-8")
    assert "v1-pdf-btn" in js_text and "v2-pdf-btn" in js_text, "Expected v1 vs v2 flows in app/app.js"


if __name__ == "__main__":
    test_metrics_and_datasets()
    test_svg_charts_valid()
    test_readme_links_resolve()
    test_quickmed_app_exists()
    print("All usability testing & analysis checks passed!")
