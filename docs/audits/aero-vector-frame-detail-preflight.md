# Preflight Audit — Velocity Aero Vector — Frame Detail Master

**Status:** Corrective retry required after rejected attempt 01  
**Date:** 2026-10-06

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
2. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
3. `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png`
4. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`
5. `docs/vehicle-bibles/aero-vector.md`
6. `docs/prompts/aero-vector-frame-detail-master.md`
7. `assets/brand/velocity-logo.svg`
8. `assets/brand/velocity-mark.svg`

## Mandatory generation mode

The Frame Detail Master must be treated as a **detail photograph of the approved Aero Vector**, not as permission to redesign the product.

The approved Masters remain the authoritative visual identity sources. The official Velocity wordmark SVG remains authoritative for the down-tube branding.

Text-only reinterpretation is not sufficient for Master approval.

## Asset purpose gate

This asset exists to freeze:

- frame surface/material treatment;
- tube cross-sections and transitions;
- down-tube wordmark application;
- `VECTOR` model-name position;
- Vector Line geometry at close range;
- Carbon Graphite matte/satin versus graphite-gloss behavior;
- monocoque construction and hidden cable routing.

It is not a general beauty shot and not a campaign image.

## Composition gate

Required composition:

- drive-side shallow Front 3/4 frame-detail view;
- approximately `15–25°` away from pure side profile;
- frame occupies roughly `75–85%` of image area;
- complete head-tube region visible;
- top tube visible through seat-tube junction;
- major down-tube length visible;
- complete Velocity wordmark visible and uncropped;
- `VECTOR` visible in its approved rear-half/top-tube location;
- critical Vector Line path visible and uncropped;
- enough seat-tube/dropped-seat-stay context to confirm frame architecture;
- wheels and drivetrain remain secondary context only;
- no ultra-wide or macro distortion.

## Geometry gate

Validate against the approved Masters:

- slim near-horizontal top tube;
- compact head tube;
- deep but correctly proportioned aero down tube;
- aero seat tube;
- dropped seat stays;
- correct head-tube/down-tube transition;
- monocoque surface continuity;
- no vents, openings or decorative cut-outs;
- no external cables;
- no changed tube thickness merely for dramatic close-up effect;
- no invented hard facets, aero fins, stepped panels or superbike-style frontal block.

## Material gate

- Carbon Graphite nearly black;
- matte/satin dominant;
- restrained graphite-gloss highlights;
- carbon weave barely perceptible;
- no loud checkerboard weave;
- no broad diagonal carbon patterning;
- no piano-black full-gloss frame;
- no metallic-flake paint;
- no chrome or colored anodizing.

## Branding gate

### Velocity wordmark

- exact geometry from `assets/brand/velocity-logo.svg`;
- longitudinal on down tube;
- approved scale and position preserved;
- graphite gloss over Carbon Graphite matte;
- low contrast but readable under controlled light;
- not lime, white, silver or generic typed text;
- not approximated with ordinary racing/geometric typography;
- not cropped.

### VECTOR

- small uppercase model identifier;
- Velocity Lime `#D7FB04`;
- top tube near seat-tube/rear-half region;
- not near the head tube;
- not gray, graphite or white;
- not enlarged, duplicated or centered.

### Head tube

- plain Carbon Graphite;
- no Velocity Mark;
- no `V`;
- no wordmark;
- no lettering.

### Third-party branding

No real component/manufacturer text may appear.

## Vector Line gate

The line must:

- be extremely thin;
- use Velocity Lime `#D7FB04`;
- begin around the middle/front half of the top tube;
- run forward toward the head tube;
- wrap the approved front transition;
- descend only a short restrained distance near the upper down-tube/head-tube transition;
- terminate there;
- never become a thick stripe;
- never form a large U-shaped/sweeping band around the head tube;
- never continue along the long lower down tube;
- never appear on seat stays or chain stays;
- have no glow, arrows or duplicated stripes.

## Fork accent gate

Vehicle Bible v1.2 defines bilateral/symmetrical physical fork slashes.

For this shallow drive-side detail:

- show only what is physically visible from the chosen crop;
- do not force both fork slashes into frame;
- do not add new accents;
- do not add a Velocity Mark to fork or head tube.

## Mechanical-context gate

Any visible mechanics must remain consistent with the approved bicycle:

- one-piece cockpit if visible;
- hydraulic disc architecture if visible;
- electronic 2x12 drivetrain context if visible;
- front derailleur present if crop includes its location;
- road pedal mechanically attached if visible;
- hardware dark and brand-neutral;
- no duplicated or impossible components.

## Rejected attempt 01 — recorded failures

The first Frame Detail generation is formally rejected for these reasons:

- frame geometry was reinterpreted into a thicker, more angular generic aero-bike design;
- `VECTOR` was rendered gray/graphite, enlarged and too close to the head tube;
- Vector Line became too thick and descended too far around the front frame/down-tube transition;
- down-tube `VELOCITY` lettering did not preserve the official SVG geometry;
- carbon weave was visually exaggerated and became part of the styling rather than a subtle material cue;
- the result read more like a generic premium beauty shot than a controlled documentation view of the approved frame.

The retry must specifically correct all six failures.

## Studio gate

- dark neutral graphite studio;
- controlled product lighting;
- enough edge/key light to reveal tube forms and tonal wordmark;
- no environmental colored light;
- no rider;
- no props;
- no smoke/rain/motion blur;
- depth of field must keep wordmark, Vector Line and `VECTOR` sufficiently sharp for validation.

## Automatic rejection

Reject if the result contains:

- different frame geometry;
- thicker/more angular frame interpretation than the approved Masters;
- invented facets, panels, fins, vents or openings;
- distorted tube proportions;
- generic or incorrect Velocity lettering;
- cropped Velocity wordmark;
- high-contrast white/lime/silver down-tube logo;
- gray/graphite/white `VECTOR`;
- `VECTOR` near the head tube or otherwise moved/enlarged/duplicated;
- thick or overly long Vector Line;
- U-shaped/sweeping lime treatment around the head tube;
- lime on stays;
- head-tube logo/mark;
- external cables;
- exaggerated carbon weave;
- full-gloss or metallic frame redesign;
- third-party branding;
- duplicated/impossible component geometry;
- composition dominated by wheels or drivetrain;
- appearance of a new frame rather than a close-up of the approved Aero Vector.

## Gate before invoking image generation

- [x] GitHub Frame Detail prompt fetched in the current working turn;
- [x] Vehicle Bible branding/material/Vector Line sections checked in the current working turn;
- [x] official Velocity logo SVG checked in the current working turn;
- [x] rejected attempt 01 failure modes recorded;
- [x] corrective prompt updated before retry;
- [ ] resulting retry compared against all relevant Masters before approval.
