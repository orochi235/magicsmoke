# TODO

## A host can't tell which side-effect channels are working

`LayerOptions` in `src/layer.ts` (and the overlay and smoke options built on it) turns on sound,
haptics, page flash, and jolt, but nothing reports back whether each one is live: audio stays
silent until the first user gesture, `navigator.vibrate` is missing on iOS Safari, and reduced
motion turns jolt and page flash off. A graphics cue plays on regardless, so a host can't tell a
silent page from a broken one, or show its own prompt to click for sound. Needs a decision on the
shape: a queryable capability object, per-channel outcomes on each discharge, or both. The same
work should say whether `fade` and `dispose` cut a sound's tail or only stop future discharges.
(filed 2026-11-15 from automated review)

## Describe params as weasel's `ParamShape`

weasel added a plain-JSON param description (released in 2.1.0).
- `ParamShape` lives in `@weasel-js/prefs-schema`, which a runtime library can import without labkit.
- `f.params` in labkit compiles one to a config schema.

Moving over means these renames:

| Was | Now |
|---|---|
| `type` | `kind` |
| `hint` | `description` |
| `choice` | `enum` |
| `startAuto` | `auto: { on: true }` |
| keyed arrays | records |

Drop the converter in `lab/tuning/schema.ts`. magicsmoke's defaults stay apart and are passed as `f.params(shape, { defaults })`. Closes when the hand-written converter is gone.

## Arcs from the cursor, on the masthead

Decided in conversation: arcs jump **from the cursor itself to the nearest active surface** — a
plasma-ball reach rather than physics. Accuracy is welcome but not required.

- One end is the pointer carried onto the sign's depth (the hit's world point offset by the pixel
  distance times `unitsPerPx`, y flipped); the other is the nearest lit stroke, found by probing
  outward the way `pointNear` does but farther than its 16px.
- Only a lit tube draws one: no arcs while klieg reports the tube `'shorted'` or `'warming'`.
- At today's tuning an arc strikes about once every three seconds at full intensity, so this likely
  wants its own `arcs.from` and a higher `fault.arcShare`, set in the tuning lab.
- Arcs have only ever drawn in the flat overlay; they have not been seen under klieg's perspective
  camera.
- Once the masthead fault has a `to`, a blow's climax arcs too.

## Not yet looked at

- **None of the overload, hush or re-arm has been seen in a browser.** Every number is a first guess to
  tune by eye and ear; the magicsmoke tuning lab has blow and whine controls.
- **`npm run bench` is unrun since fizz moved onto blits-quarks' `rate` (2026-11-04).** Before the
  switch, one fleet node, three runs: 0.015 ms/frame at 1 fault, 0.14 to 0.15 at 100, 2.0 to 2.1 at
  1000. Each fault's driver now writes every frame, not only when it owes fizz.
- The magicsmoke portfolio entry's body text went live without the user reviewing it
  (`portfolio/src/projects/magicsmoke.ts`).
- Sparks read pale gold under klieg's bloom rather than orange.
