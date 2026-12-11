# Dynamic navigation acceptance (#33)
User reported residual old-page appearance; do not redesign the approved site.
- 6 pages, 30 directed route pairs per engine/viewport; 2 engines × 2 widths = 120 pair cases. Click actual anchors where available; use actual router for unreachable direct pairs, log method.
- Simulated HTTP delay 150ms on Nuxt modules, 60 additional settled transitions plus 10 rapid three-intent bursts per session; 4 sessions total.
- Frame sampling checks single visible h1/main, nav identity, actual title vs scoped HTML page key, background, and no hero entry animation. Fail on unexpected third page in an ordinary pair, blank/mixed frame, full document reload, unhandled error or incomplete matrix.
- Retain per-frame JSON, timings and real browser video. Browser video is sampled, not physical display output. DOM/rAF metrics are not proof of pixel-perfect transitions; manually inspect video for compositor residue. Existing screenshot pixel regression remains mandatory. No physical iPhone Safari access here; NOT_RUN. Do not claim the user's visual problem is solved from CI alone.
- No changes to runtime, visual design or release workflow; test auto-runs under existing pnpm test in PR and release CI. New tests must actually pass before merging.
