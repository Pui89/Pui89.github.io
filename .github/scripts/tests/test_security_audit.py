"""Regression tests for GitHub Actions reference parsing in the PUI89 security audit."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from pui89_security_audit import workflow_action_refs


class WorkflowActionReferenceTests(unittest.TestCase):
    def test_detects_list_style_step_uses(self):
        source = "jobs:\n  test:\n    steps:\n      - uses: actions/checkout@v4\n"
        self.assertEqual(workflow_action_refs(source), [(4, "actions/checkout@v4")])

    def test_detects_mapping_style_uses(self):
        source = "steps:\n  uses: actions/setup-python@v5\n"
        self.assertEqual(workflow_action_refs(source), [(2, "actions/setup-python@v5")])

    def test_accepts_full_commit_sha_pin(self):
        pin = "actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1"
        refs = workflow_action_refs(f"steps:\n  - uses: {pin}\n")
        self.assertEqual(refs, [(2, pin)])
        self.assertRegex(refs[0][1].split("@", 1)[1], r"^[0-9a-fA-F]{40}$")

    def test_ignores_comments(self):
        source = "# - uses: actions/checkout@v4\nsteps:\n  - name: ordinary step\n"
        self.assertEqual(workflow_action_refs(source), [])


if __name__ == "__main__":
    unittest.main()
