# magicsmoke handoff

**For:** the next session picking up magicsmoke and the portfolio masthead. **Answers:** the decisions
made in conversation that the code does not record, and the traps. Open work is in [TODO.md](TODO.md).

Written 2026-09-15.

## On blits

- A fault's `rate` and `ramp` reach its voice but change nothing it does: the fault process steps on
  the mix clock, so a fault plays at its own pace whatever the rate.
- Fizz drivers use `carry: 'float'`, which is what guarantees the old engine's particles byte for byte.

What stays magicsmoke's, and why:

- One-shots and a fault's discharge sparks (`SparkEmitters.fire`): they fire at points, not at
  subjects.
- Spark tuning (`retune`): it rescales every kind's start values, and the driver's kit has no
  `speed`, `size` or `life` channel, so the driver leaves them alone and tuning keeps one path.

## Decisions made in conversation

- The overload splits across the libraries: klieg owns the sign's brightness, magicsmoke owns the
  sparks, sound and shudder. No page flash, for photosensitivity. Under reduced motion klieg skips
  the flare, so the masthead never blows.
- The masthead shakes only past 90% intensity (`jolt: { from: 0.9 }`), and the user asked for less
  shaking than magicsmoke's defaults.
- Sparks stay sparse: a few big ones or an occasional shower, never constant.

## Traps

- **Another session works in the same portfolio checkout** (`~/src/portfolio`, repo
  `orochi235.github.io`). Stage explicit paths; never `git add -A`
  there. Its hot-reloading edits also break timing checks against the dev server.
- **A fresh npm publish is not installable for a minute or two** (`ETARGET`). Retry with
  `--prefer-online`.
- **`| grep` hides a failing command's exit status.** Send output to a log and test the exit code.
- The npm wrapper prints `_pw_npm_token: command not found` on every call; it is noise.
