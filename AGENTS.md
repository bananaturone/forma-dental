# Project continuity

Read docs/design-studio/status.md and the approved direction before work. Preserve existing changes.

At each meaningful milestone and before ending a session or context compaction, update docs/design-studio/status.md with completed work, verification results, unresolved issues, and the exact next action. Do not rely on an exact context-percentage trigger.

The user authorized a public GitHub repository named forma-dental and milestone backups. Once its remote is verified, review the diff, exclude secrets and unrelated files, commit project progress and push to the current project branch at milestones. Record incomplete work honestly in checkpoint commits. Never force-push. If authentication or network access blocks a push, retain the local commit and report the blocker.

Do not claim usage limits can be bypassed or automatic resumption is configured. On resume, continue from the saved checkpoint.

The current scope is a fictional dental marketing sample. No real booking submissions or patient data. Business dashboard is a later phase.

Run node check.cjs for UI behavior changes; it currently depends on Playwright in the sibling automation-studio directory. Runtime is plain HTML/CSS/JS with no installed dependencies.
