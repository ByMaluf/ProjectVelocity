# Preflight Audit — Velocity Aero Vector — Frame Detail Master

**Status:** Corrective retry 03 required after rejected attempt 02  
**Date:** 2026-10-06

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
2. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
3. `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png`
4. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`
5. `docs/vehicle-bibles/aero-vector.md`
6. `docs/prompts/aero-vector-frame-detail-master.md`
7. `assets/brand/velocity-logo.svg`
8. latest rejected Frame Detail attempt 02 as localized edit base

## Mandatory mode

Retry 03 must be treated as a **localized corrective edit of attempt 02**, not a fresh redesign.

The four approved Masters remain authoritative whenever attempt 02 conflicts with product identity. The official wordmark SVG remains authoritative for the down-tube branding.

Preserve only what attempt 02 already improved: composition, restrained material finish, small lime `VECTOR` position and general frame-detail intent.

## Attempt 02 — improvements to preserve

- useful drive-side shallow Front 3/4 frame-detail composition;
- frame remains dominant;
- Carbon Graphite finish is more restrained than attempt 01;
- carbon weave is less dominant;
- `VECTOR` is now small, Velocity Lime and near the seat-tube/rear-half region;
- head tube remains unbranded;
- no obvious third-party branding;
- general studio family remains compatible.

## Attempt 02 — remaining rejection failures

Retry 02 is formally rejected because:

1. **Vector Line starts too far rearward**, effectively too close to the `VECTOR`/seat-tube region;
2. **Vector Line remains too long**, crossing more of the top tube than the approved Side Profile geometry;
3. **Vector Line descends too far** around the front/down-tube transition instead of terminating after a short upper-front segment;
4. **down-tube `VELOCITY` lettering still does not preserve the official `velocity-logo.svg` geometry**;
5. **the approved small lime fork slash is missing** even though the outer face of the visible fork blade is exposed;
6. **head-tube / upper-down-tube junction still reads too bulky and superbike-like** relative to the approved Front 3/4 and Front View Masters.

No other change is requested for retry 03 unless required to restore exact Master consistency.

## Geometry gate

Approve only if:

- slim near-horizontal top tube is preserved;
- head tube is short and compact as in approved Masters;
- head-tube/top-tube/down-tube junction no longer reads as a large frontal block;
- upper down tube is not enlarged to support the close-up;
- down-tube taper and monocoque transition remain consistent with the Masters;
- seat tube and dropped-seat-stay relationships remain unchanged;
- no invented facets, vents, fins, panel lines or cut-outs appear;
- no external cables appear.

## Material gate

Preserve the attempt-02 improvement:

- Carbon Graphite nearly black;
- matte/satin dominant;
- restrained graphite-gloss accents;
- carbon weave barely perceptible;
- no checkerboard or broad decorative weave pattern;
- no full-gloss/metallic redesign.

## Velocity wordmark gate — rejection critical

The wordmark must:

- use exact custom geometry from `assets/brand/velocity-logo.svg`;
- not be generic italic/racing/geometric typography;
- remain fully visible and uncropped;
- remain longitudinal on the approved central down-tube region;
- use low-contrast graphite gloss over Carbon Graphite matte;
- not become white, silver or lime;
- remain sharp enough to validate letterform geometry.

Any lookalike wordmark is an automatic rejection.

## VECTOR gate — preserve successful attempt-02 correction

- uppercase `VECTOR`;
- small;
- Velocity Lime `#D7FB04`;
- rear half of the top tube close to the seat tube;
- not moved toward the head tube;
- not enlarged, duplicated or recolored.

## Vector Line gate — localized correction

The corrected line must:

- be a single extremely thin Velocity Lime line;
- **not begin back near `VECTOR` or the seat tube**;
- begin approximately around the middle/front half of the top-tube area;
- run forward toward the head tube;
- bend tightly around the approved front transition;
- descend only a short restrained segment at the upper down-tube/head-tube junction;
- terminate there;
- never continue down the long down tube;
- never become a thick stripe or U-shaped loop;
- never appear on stays;
- have no glow or duplicated line.

## Fork accent gate

Because the outer face of the visible fork blade is exposed in attempt 02:

- one small approved Velocity Lime slash must be visible there;
- slash must remain secondary and compact;
- hidden opposite slash need not be forced into view;
- no V, wordmark or lettering on fork/head tube;
- no large lime fork panel.

## Mechanical-context gate

- brand-neutral components only;
- electronic 2x12 context remains plausible where visible;
- front derailleur remains if its location is within crop;
- no exposed cables;
- no duplicated/impossible components;
- no Shimano, SRAM, Campagnolo, Dura-Ace, Ultegra or other third-party text.

## Composition gate

Preserve attempt 02's useful composition unless a minimal adjustment is required for geometric fidelity:

- drive-side shallow Front 3/4;
- close frame-definition crop;
- frame dominant;
- wordmark completely visible;
- top-tube `VECTOR` and critical Vector Line region visible;
- wheels/drivetrain secondary;
- dark neutral studio;
- no campaign effects, rider or props.

## Automatic rejection

Reject retry 03 if any of the following occurs:

- head tube/front junction remains visibly oversized;
- top tube or down tube is redesigned;
- official wordmark remains a generated lookalike;
- wordmark is cropped or high contrast;
- `VECTOR` regresses from its attempt-02 placement/treatment;
- Vector Line still begins near `VECTOR`/seat tube;
- Vector Line is too long or thick;
- Vector Line descends far down the down tube;
- visible fork slash is absent;
- head-tube logo/mark appears;
- lime appears on stays;
- external cables appear;
- third-party branding appears;
- carbon weave becomes dominant;
- new facets/vents/fins/panels appear;
- composition becomes a different bike or generic beauty shot.

## Gate before invoking retry 03

- [x] current Frame Detail prompt fetched in this working turn;
- [x] current Frame Detail preflight fetched in this working turn;
- [x] Vehicle Bible geometry/material/branding/Vector Line rules checked in this working turn;
- [x] official Velocity logo SVG checked in this working turn;
- [x] all four approved Master files confirmed present in `main`;
- [x] attempt 02 remaining failures explicitly recorded;
- [x] official Frame Detail prompt updated to Revision 3 before generation;
- [x] task defined as localized correction rather than broad regeneration;
- [ ] retry 03 visually compared against rejection gates before any Master approval.
