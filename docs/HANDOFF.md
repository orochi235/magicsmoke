# magicsmoke handoff

**For:** the next session picking up magicsmoke and the portfolio masthead. **Answers:** where the
work stands, what is next, and the decisions made in conversation that the code does not record.

Written 2026-09-15. Check it against `git log` before trusting it.

## On blits

- A fault's `rate` and `ramp` reach its voice but change nothing it does: the fault process steps on
  the mix clock, so a fault plays at its own pace whatever the rate.
- Fizz drivers use `carry: 'float'`, which is what guarantees the old engine's particles byte for byte.
- **`npm run bench` is unrun since fizz moved onto blits-quarks' `rate` (2026-11-04).** Before the
  switch, one fleet node, three runs: 0.015 ms/frame at 1 fault, 0.14 to 0.15 at 100, 2.0 to 2.1 at
  1000. Each fault's driver now writes every frame, not only when it owes fizz.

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

## Next: arcs from the cursor

Decided in conversation: on the masthead, arcs jump **from the cursor itself to the nearest active
surface** — a plasma-ball reach rather than physics. Accuracy is welcome but not required.

- One end is the pointer carried onto the sign's depth (the hit's world point offset by the pixel
  distance times `unitsPerPx`, y flipped); the other is the nearest lit stroke, found by probing
  outward the way `pointNear` does but farther than its 16px.
- Only a lit tube draws one: no arcs while klieg reports the tube `'shorted'` or `'warming'`.
- At today's tuning an arc strikes about once every three seconds at full intensity, so this likely
  wants its own `arcs.from` and a higher `fault.arcShare`, set in the tuning lab.
- Arcs have only ever drawn in the flat overlay; they have not been seen under klieg's perspective
  camera.
- Once the masthead fault has a `to`, a blow's climax arcs too.

## Still open

- **None of the overload, hush or re-arm has been seen in a browser.** Every number is a first guess to
  tune by eye and ear; the magicsmoke tuning lab has blow and whine controls.
- The magicsmoke portfolio entry's body text went live without the user reviewing it
  (`portfolio/src/projects/magicsmoke.ts`).
- Sparks read pale gold under klieg's bloom rather than orange.

## Traps

- **Another session works in the same portfolio checkout** (`~/src/portfolio`, repo
  `orochi235.github.io`). Stage explicit paths; never `git add -A`
  there. Its hot-reloading edits also break timing checks against the dev server.
- **A fresh npm publish is not installable for a minute or two** (`ETARGET`). Retry with
  `--prefer-online`.
- **`| grep` hides a failing command's exit status.** Send output to a log and test the exit code.
- The npm wrapper prints `_pw_npm_token: command not found` on every call; it is noise.
