# #33 CI evidence

- Head `c8dd594` / run 48769598656: existing guide/spec CI PASS.
- Run 48769598623: frozen dependency install after bootstrap, Nuxt generate/stage, SSG metadata and URL assertions PASS. Browser aggregate FAIL: page crashed on same-tab full document navigation to Luna `?sample=1#tasks-title`, after history back. Exact engine not logged; six screenshot files were uploaded; cause unknown.
- Lockfile artifact 16514186508, SHA-256 of extracted YAML `046e7e6e5b8e05a7d2adad859789dc0e69367f5982798550f98328223e1b14db`. Next CI recovers that exact artifact (no new resolution), temporarily prints prefixed lockfile lines to support committing it via connector. Remove temporary recovery/logging after commit.
- Split browser test cases by engine/viewport, use independent browser instances, wait for history navigation to settle, preserve the previously failing same-tab navigation assertion, add fresh-context direct entry/reload and traces. No failure is treated as PASS; physical iOS Safari and pixel parity remain NOT_RUN.
