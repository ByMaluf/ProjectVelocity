# Preflight Audit — Velocity Aero Vector — Wheel / Brake Detail Master

**Status:** Ready for corrective generation / Revision 2  
**Date:** 2026-10-06  
**Workflow:** front-wheel / hydraulic-disc technical detail with wheel-plane correction

## Authoritative inputs

1. `docs/vehicle-bibles/aero-vector.md`
2. `docs/prompts/aero-vector-wheel-brake-detail-master.md`
3. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
4. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
5. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`
6. `assets/bikes/aero/vector/master/aero-vector-cockpit-detail-master.png`
7. `assets/brand/velocity-mark.svg`

## Purpose gate

This Master freezes the front wheel/brake system:

- 700c road proportion;
- 55 mm deep carbon aero rim;
- black slick ~28 mm tire;
- black hub/spokes;
- hydraulic road disc rotor and caliper;
- Carbon Graphite aero fork;
- small approved lime fork slash;
- exactly one official Velocity Mark at approximately 6 o'clock;
- brand-neutral hardware.

## Composition gate

- front wheel dominant;
- shallow front / non-drive-side three-quarter view;
- camera approximately hub height;
- rotor/caliper clearly readable;
- lower rim / 6 o'clock region visible;
- lower fork visible;
- frame context secondary;
- no full-bike campaign framing.

## Wheel-plane gate — rejection critical

The wheel must be mechanically true:

- rim/tire form one smooth rigid plane;
- perspective projection is a single uniform ellipse;
- no local waviness, twist, kink or buckling;
- hub is exactly centered relative to rim;
- spokes converge consistently to hub;
- rotor is concentric with hub/axle;
- rotor plane is coherent with wheel plane;
- axle sits correctly between fork dropouts;
- fork blades align plausibly around wheel.

The previous candidate was rejected because the wheel visually appeared slightly warped. Any recurrence is automatic rejection.

## Wheel / tire gate

- road `700c` visual proportion;
- 55 mm deep matte-carbon rim;
- black hub and spokes;
- black slick ~28 mm tire;
- no tread blocks;
- no tan/colored sidewall;
- no tire lettering;
- no decorative rim stripe;
- no tri-spoke / solid-disc drift.

## Wheel branding gate

Required:

- exactly one Velocity Mark on visible front rim;
- at approximately 6 o'clock;
- geometry follows `assets/brand/velocity-mark.svg`;
- light/white V with Velocity Lime accent;
- no all-lime generic replacement;
- no second mark;
- no `VELOCITY` rim wordmark;
- no other rim/tire text.

## Brake gate

- road hydraulic disc architecture;
- realistic road-scale rotor;
- rotor concentric with hub;
- dark brand-neutral caliper;
- plausible caliper/rotor alignment;
- no rim brake;
- no oversized MTB hardware;
- no duplicate rotor/caliper;
- no third-party text;
- no exposed hose loop.

## Fork gate

- Carbon Graphite aero fork;
- approved proportions;
- small Velocity Lime slash on visible outer face;
- no large lime panel;
- no fork/head-tube logo;
- no exposed routing;
- correct axle/dropout relationship.

## Pedal context gate

If crank/pedal enters the crop:

- black road clipless pedal must remain mechanically connected to crank;
- no platform pedal;
- no missing pedal;
- no duplicate pedal.

## Material / studio gate

- Carbon Graphite matte/satin dominant;
- restrained gloss;
- subtle carbon weave;
- rotor functional metal, not decorative chrome;
- dark neutral graphite studio;
- controlled technical lighting;
- no rider/hands/props/smoke/rain/motion effects.

## Retry history

### Retry 01 — rejected

- overall concept promising;
- front wheel appeared slightly warped / twisted;
- rim/tire/hub/rotor planes did not read as fully coherent;
- correction must preserve the successful composition while fixing only the wheel assembly geometry.

## Automatic rejection

Reject if result contains:

- any visible wheel warp or buckling;
- off-center hub;
- non-concentric rotor;
- inconsistent spoke convergence;
- impossible axle/fork relationship;
- non-55-mm rim proportion;
- gravel/MTB tire;
- rim brake;
- third-party branding;
- wrong or duplicated wheel mark;
- large lime fork graphic;
- missing/replaced road clipless pedal when visible;
- exposed cable loop;
- whole-bike campaign composition.

## Gate before corrective generation

- [x] current Vehicle Bible wheel/brake/fork rules checked;
- [x] Wheel / Brake prompt Revision 1 fetched;
- [x] Wheel / Brake preflight Revision 1 fetched;
- [x] official Velocity Mark fetched;
- [x] relevant approved Master files confirmed;
- [x] wheel-warp defect explicitly identified by user and assistant;
- [x] prompt upgraded to Revision 2 before corrective generation;
- [x] wheel-plane / hub / rotor coplanarity made rejection-critical;
- [ ] corrected result visually validated before approval.