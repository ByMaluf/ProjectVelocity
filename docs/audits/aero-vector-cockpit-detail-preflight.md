# Preflight Audit — Velocity Aero Vector — Cockpit Detail Master

**Status:** Ready for fresh generation / Revision 3  
**Date:** 2026-10-06  
**Workflow:** branded fresh-generation validation

## Authoritative inputs

1. `docs/vehicle-bibles/aero-vector.md`
2. `docs/prompts/aero-vector-cockpit-detail-master.md`
3. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png` — primary visual identity reference
4. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png` — frontal width/symmetry validation
5. `assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png` — front-frame/material/branding validation
6. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png` — identity/branding validation
7. `assets/brand/velocity-logo.svg` — official wordmark geometry authority

## Strategy gate

The user explicitly rejected a deterministic crop as the final Cockpit Detail solution and requested a new image generated from the approved documentation and Masters.

Fresh generation is therefore permitted for Revision 3, but only if the result remains the same physical Velocity Aero Vector rather than a redesign.

Rejected Cockpit Detail attempts must not become product authority.

## Purpose gate

The image must freeze:

- one-piece integrated aero cockpit architecture;
- compact road drop geometry;
- hood/lever relationship;
- fully hidden cable routing;
- head-tube/cockpit integration;
- Carbon Graphite material treatment;
- brand-neutral controls;
- the complete tonal `VELOCITY` wordmark on the down tube;
- small lime `VECTOR` on the top tube near the seat tube;
- correct Vector Line behavior where visible.

## Composition gate

Required:

- front-three-quarter technical close-up;
- cockpit clearly dominant;
- integrated center/stem section readable;
- both hoods/levers visible;
- enough of both drops visible;
- head tube/headset junction visible;
- enough top tube to show the small `VECTOR` identifier in its approved rear-half/seat-tube location;
- enough down tube to show the **complete `VELOCITY` wordmark**;
- front wheel/fork context secondary;
- neutral dark studio.

Reject if either `VECTOR` or `VELOCITY` is omitted by the crop.

## Cockpit geometry gate

Approve only if:

- bar + stem read as a true one-piece integrated component;
- no conventional clamp-style separate stem/bar architecture appears;
- road cockpit remains low and compact;
- no exaggerated gravel flare;
- no clip-on aero extensions;
- no flat-bar elements;
- both controls remain mechanically plausible;
- no duplicated levers/hoods;
- no external brake hose or shift wire appears.

## Brand-neutral control gate

Forbidden real component text includes:

- Shimano;
- SRAM;
- Campagnolo;
- Dura-Ace;
- Ultegra;
- any other real manufacturer/model label.

Cockpit and head tube also remain free of Velocity logos/marks.

## VELOCITY wordmark gate — rejection critical

The down-tube wordmark must:

- be completely visible;
- follow the approved longitudinal down-tube application;
- use the official custom Velocity geometry as closely as the image-generation system can render, validated against `assets/brand/velocity-logo.svg`;
- remain graphite gloss over Carbon Graphite matte;
- remain low contrast but legible;
- not be white, silver or lime;
- not be cropped;
- not be replaced by generic racing/italic typography.

Missing, partial or malformed `VELOCITY` is automatic rejection.

## VECTOR gate — rejection critical

- uppercase `VECTOR`;
- small;
- Velocity Lime `#D7FB04`;
- top tube near seat-tube / rear-half region;
- visible in the final composition;
- not moved toward head tube;
- not enlarged or recolored.

Missing or misplaced `VECTOR` is automatic rejection.

## Vector Line gate

Must remain:

- one extremely thin lime line;
- beginning around middle/front half of top tube;
- running forward toward head tube;
- bending tightly around front transition;
- descending only a short upper-down-tube segment;
- terminating there;
- no thick band;
- no glow;
- no line on stays;
- no long descent down down tube.

## Fork / wheel context gate

If visible:

- fork remains Carbon Graphite and aero;
- only approved small lime slash is allowed on the visible outer fork face;
- slash must remain compact;
- no new fork/head-tube logos;
- front wheel remains deep 55 mm road carbon with slick tire and dark hardware.

## Material gate

- Carbon Graphite nearly black;
- matte/satin dominant;
- restrained technical gloss;
- subtle carbon reading;
- no dominant checkerboard weave;
- no chrome/metallic redesign;
- black bar tape.

## Studio gate

- dark neutral graphite studio;
- controlled technical product lighting;
- no rider/hands;
- no props;
- no smoke/rain/motion blur;
- enough depth of field to keep cockpit, `VECTOR` and `VELOCITY` readable.

## Attempt history

### Attempt 01 — rejected

- conventional separate stem/bar appearance;
- `ULTEGRA` branding;
- cockpit geometry drift;
- altered Vector Line;
- oversized fork accent.

### Attempt 02 — rejected

- substantially closer identity;
- subtle malformed `VELOCITY` wordmark;
- camera/perspective drift.

### Crop workflow — not accepted as final solution

The deterministic crop preserved source pixels but did not satisfy the requested standalone Cockpit Detail concept.

### Latest fresh-generation candidate — incomplete

Structural consistency improved, but the image omitted:

- official `VELOCITY` wordmark;
- small `VECTOR` model identifier.

Revision 3 explicitly makes both mandatory.

## Automatic rejection

Reject if result contains:

- separate conventional stem/bar architecture;
- changed/generic cockpit identity;
- exposed cables/hoses;
- third-party branding;
- missing/malformed/cropped `VELOCITY`;
- missing/misplaced `VECTOR`;
- head-tube logo/mark;
- thick/incorrect Vector Line;
- oversized/new lime graphics;
- metallic/glossy material drift;
- impossible controls;
- product identity inconsistent with approved Masters.

## Gate before invoking Revision 3 generation

- [x] current Cockpit Detail prompt fetched;
- [x] current Cockpit Detail preflight fetched;
- [x] current Vehicle Bible branding/cockpit/Vector Line rules checked;
- [x] official Velocity wordmark SVG checked;
- [x] user override from crop workflow recorded;
- [x] latest candidate omissions recorded;
- [x] Cockpit Detail prompt upgraded to Revision 3;
- [x] `VELOCITY` and `VECTOR` made mandatory/rejection-critical;
- [ ] generated Revision 3 result visually validated before approval.