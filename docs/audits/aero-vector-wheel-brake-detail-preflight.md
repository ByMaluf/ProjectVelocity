# Preflight Audit — Velocity Aero Vector — Wheel / Brake Detail Master

**Status:** Ready for generation / Revision 1  
**Date:** 2026-10-06  
**Workflow:** front-wheel / hydraulic-disc technical detail

## Authoritative inputs

1. `docs/vehicle-bibles/aero-vector.md`
2. `docs/prompts/aero-vector-wheel-brake-detail-master.md`
3. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
4. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
5. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`
6. `assets/bikes/aero/vector/master/aero-vector-cockpit-detail-master.png`
7. `assets/brand/velocity-mark.svg`

## Purpose gate

This Master must freeze the front wheel/brake system as part of the existing Aero Vector:

- 700c road proportion;
- 55 mm deep carbon aero rim;
- black slick ~28 mm tire;
- black hub/spokes;
- hydraulic road disc rotor and caliper;
- Carbon Graphite aero fork;
- small approved lime fork slash;
- exactly one official Velocity Mark at approximately 6 o'clock;
- brand-neutral mechanics.

## Composition gate

Required:

- front wheel dominant;
- shallow front / non-drive-side three-quarter view;
- camera approximately hub height;
- rotor and caliper clearly readable;
- lower rim / 6 o'clock region visible;
- lower fork visible;
- frame context secondary;
- no full-bike campaign framing.

Reject extreme macro distortion, dramatic hero angle or crop that removes the wheel-mark region.

## Wheel gate

Approve only if:

- road `700c` visual proportion is credible;
- carbon rim reads as **55 mm deep**;
- rim remains matte black / carbon;
- hub is black;
- spokes are black;
- no decorative rim stripe appears;
- no tri-spoke / solid-disc / track-wheel drift;
- no duplicate wheel graphics.

## Tire gate

- black slick road tire;
- approximately 28 mm visual width;
- no gravel/MTB tread;
- no tan/colored sidewall;
- no tire manufacturer/model lettering.

## Wheel branding gate — rejection critical

Vehicle Bible + Side Profile Master define the wheel branding authority.

Required:

- exactly one Velocity Mark on the visible front rim;
- lower rim at approximately 6 o'clock;
- small/discreet scale;
- exact visual authority: `assets/brand/velocity-mark.svg`;
- light/white V form with Velocity Lime accent;
- no second mark;
- no all-lime generic V replacement;
- no `VELOCITY` rim wordmark;
- no other rim/tire text.

Any lookalike or duplicated mark is automatic rejection.

## Brake gate

- hydraulic road disc architecture;
- technically plausible rotor;
- realistic road-scale rotor, not oversized MTB hardware;
- dark brand-neutral caliper;
- caliper/rotor alignment physically plausible;
- no rim brake;
- no duplicated rotor/caliper;
- no third-party branding;
- no exposed cable loop.

## Fork gate

- Carbon Graphite aero fork;
- proportions compatible with approved Masters;
- small Velocity Lime slash on visible outer face;
- no oversized lime panel;
- no fork/head-tube Velocity logo/mark;
- no exposed routing.

## Material gate

- matte/satin Carbon Graphite dominant;
- matte carbon/black rim;
- dark hardware;
- rotor reads as functional metal rather than decorative chrome;
- no loud carbon weave;
- no metallic-paint redesign.

## Studio gate

- dark neutral graphite studio;
- controlled technical lighting;
- sufficient depth of field for rim depth, rotor, caliper, hub and fork;
- no rider/hands;
- no props;
- no outdoor environment;
- no smoke/rain/motion effects.

## Automatic rejection

Reject if result contains:

- non-55-mm rim proportion;
- gravel/MTB tire;
- rim brake;
- oversized MTB rotor/caliper;
- third-party text/logos;
- tire lettering;
- wrong wheel-mark geometry;
- all-lime generic wheel V;
- multiple wheel marks;
- VELOCITY rim wordmark;
- large lime fork graphic;
- fork/head-tube logo;
- exposed cable loop;
- impossible brake mounting;
- whole-bike campaign composition.

## Gate before invoking generation

- [x] current Vehicle Bible wheel/brake/fork rules checked;
- [x] Cockpit Detail formally registered as the sixth Master;
- [x] Side Profile wheel-branding hierarchy explicitly retained;
- [x] official `velocity-mark.svg` designated as wheel-mark authority;
- [x] Wheel / Brake Detail prompt created before generation;
- [ ] current Wheel / Brake prompt fetched in the generation turn;
- [ ] current Wheel / Brake preflight fetched in the generation turn;
- [ ] official Velocity Mark fetched in the generation turn;
- [ ] relevant approved Master references confirmed;
- [ ] generated result visually validated before approval.