# Preflight Audit — Velocity Aero Vector — Drivetrain Detail Master

**Status:** Ready for generation / Revision 1  
**Date:** 2026-10-06  
**Workflow:** drive-side drivetrain technical close-up

## Authoritative inputs

1. `docs/vehicle-bibles/aero-vector.md`
2. `docs/prompts/aero-vector-drivetrain-detail-master.md`
3. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
4. `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png`
5. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
6. `assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png`
7. `assets/bikes/aero/vector/master/aero-vector-wheel-brake-detail-master.png`

## Purpose gate

The eighth Master must freeze the Aero Vector drive-side drivetrain:

- electronic road `2x12` identity;
- two front chainrings;
- front derailleur present;
- single continuous chain;
- dense road cassette;
- compact electronic rear derailleur;
- two jockey wheels;
- black road clipless pedal attached to the drive-side crank;
- dark brand-neutral hardware;
- no exposed wiring/cables.

## Composition gate

Required:

- drive-side close-up;
- shallow rear-three-quarter / side angle;
- camera around crank-to-rear-hub height;
- complete crankset visible;
- both chainrings visible/readable;
- pedal visible and attached;
- front derailleur visible;
- chain path readable;
- cassette visible;
- complete rear derailleur visible;
- enough rear wheel / chainstay / seat-tube context to validate physical placement;
- no full-bike campaign framing.

Reject crops that hide pedal, front derailleur, cassette or derailleur cage.

## Crankset gate — rejection critical

- exactly two front chainrings;
- dark premium road crankset;
- one drive-side crank arm correctly attached to spindle;
- no duplicated crank arm;
- no third chainring;
- no 1x conversion;
- no chain guard;
- no real brand/model text.

## Pedal gate — rejection critical

The Side Profile Master freezes the drive-side pedal as part of the product identity.

Required:

- black road clipless pedal;
- physically attached to outer end of drive-side crank arm;
- mechanically plausible orientation;
- no platform pedal;
- no floating pedal;
- no missing pedal;
- no duplicate pedal.

## Front derailleur gate — rejection critical

- compact electronic road front derailleur present;
- mounted plausibly at seat-tube / chainring region;
- aligned with two chainrings;
- no exposed cable/wire;
- no duplicate component;
- no third-party branding.

Missing front derailleur is automatic rejection.

## Chain-path gate — mechanical plausibility critical

Approve only if one continuous chain:

- sits on front chainring teeth;
- runs rearward to one cassette sprocket;
- follows plausible chainline;
- enters rear derailleur cage correctly;
- routes over/around both jockey wheels;
- returns forward on lower run;
- remains tensioned and continuous.

Reject:

- floating chain;
- chain through solids/frame;
- chain branching/duplicating;
- missing segment;
- chain bypassing pulleys;
- impossible crossed chain path.

## Cassette gate

- dense road multi-sprocket stack compatible with 12-speed identity;
- approximately 12 sprockets when visually readable;
- concentric with rear hub;
- no huge MTB bailout cog;
- no single-speed drift;
- no duplicate cassette;
- no third-party text.

## Rear derailleur gate — rejection critical

- compact electronic road architecture;
- body attached to rear hanger/dropout;
- dark finish;
- cage below cassette;
- exactly two plausible jockey wheels;
- chain routed through both;
- no exposed shift cable;
- no dangling wire;
- no oversized MTB cage;
- no duplicated derailleur bodies;
- no real-brand text.

Explicitly forbidden: `Shimano`, `SRAM`, `Campagnolo`, `Dura-Ace`, `Ultegra`, `105`, `Red`, `Force`, `Rival` and other real model/manufacturer labels.

## Rear wheel / frame gate

- rear wheel remains road 700c;
- 55 mm deep matte-carbon rim identity;
- black slick ~28 mm tire;
- Carbon Graphite rear triangle;
- compact chainstays;
- aero seat-tube / rear-wheel relationship;
- dropped seat stays where visible;
- no lime on seat stays or chain stays;
- no external cables;
- no invented frame geometry.

## Branding gate

Drivetrain hardware remains completely brand-neutral.

- no logos/text on crank, chainring, cassette or derailleurs;
- no lime drivetrain graphics;
- no moved `VECTOR` or Vector Line;
- if down-tube branding appears, it must be correct and tonal; otherwise compose it out rather than creating a malformed partial wordmark.

## Material / studio gate

- Carbon Graphite matte/satin frame;
- black/dark graphite drivetrain components;
- restrained functional metal on chain/cassette;
- no decorative chrome;
- no colored anodizing;
- dark neutral graphite studio;
- controlled technical lighting;
- moderate depth of field preserving complete mechanical readability;
- no rider/hands/tools/stand/smoke/rain/motion effects.

## Known generative failure modes

Reject immediately if any appears:

- 1x instead of 2x;
- missing front derailleur;
- missing/floating/platform pedal;
- three chainrings;
- duplicated crank arm;
- multiple chains;
- malformed chain route;
- cassette fused into an impossible object;
- rear derailleur disconnected from hanger;
- wrong number/placement of jockey wheels;
- real component branding;
- external cable loop;
- MTB drivetrain proportions;
- lime added to stays.

## Gate before invoking generation

- [x] Wheel / Brake Detail official source verified in repository;
- [x] Wheel / Brake Detail formally documented as seventh Master;
- [x] Vehicle Bible drivetrain rules checked in this working turn;
- [x] Side Profile Master drivetrain role checked in this working turn;
- [x] Rear 3/4 Master cassette/derailleur role checked in this working turn;
- [x] Drivetrain prompt created before generation;
- [x] current Drivetrain prompt fetched in generation turn;
- [x] current Drivetrain preflight fetched in generation turn;
- [x] relevant references reconfirmed;
- [ ] generated result visually validated before approval.
