# security-scan-lab

**Intentionally vulnerable** test corpus for validating the GitHub vulnerability-management pipeline
(GAS → GitHub code/secret scanning → Notion). **Not for deployment.** All findings here are deliberate.

System mapping (test): `degiple-lab`.

Used to exercise: code scanning (open/dismissed), secret scanning (open/resolved),
close_stale (fix → rescan), and reopen (re-introduce).
