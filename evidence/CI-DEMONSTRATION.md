# Observed GitHub CI evidence — 4 December 2026

Repository: https://github.com/abek-systems/cicd-training-nodejs

- Main baseline: https://github.com/abek-systems/cicd-training-nodejs/actions/runs/47388107792 — Node checks passed; staging explicitly skipped because hosting is not configured.
- Exercise PR: https://github.com/abek-systems/cicd-training-nodejs/pull/6
- Intentional defect commit: 0d42a8b (addition instead of multiplication).
- Failed check: https://github.com/abek-systems/cicd-training-nodejs/actions/runs/47389250088 — Node checks failed; GitHub reported mergeStateStatus BLOCKED and reviewDecision REVIEW_REQUIRED.
- Follow-up commit restores multiplication. See the PR Checks tab for its resulting run.

Protection requires Node checks and one approving review, including administrators. The PR is deliberately left for another instructor to review. A green corrected check does not count as independent approval, staging deployment or production proof.
