# Preflight Audit — Velocity Trail Rift — Side Profile Master

**Status:** Ready for fourth-generation candidate  
**Date:** 2026-10-07  
**Workflow:** first visual freeze / drive-side side profile  
**Revision:** 4 — candidate 03 graphic/branding correction

## Authoritative inputs

1. `docs/vehicle-bibles/trail-rift.md` v1.1
2. `docs/12-product-identity-system.md`
3. `docs/prompts/trail-rift-side-profile-master.md` Revision 4
4. `assets/brand/velocity-logo.svg`
5. `assets/brand/velocity-mark.svg`
6. `docs/04-brand-guidelines.md`
7. `docs/08-asset-strategy.md`
8. `docs/09-vehicle-bible-process.md`

## Candidate history

### Candidate 01 — rejected

- product/component identity not distinct enough;
- saddle/drivetrain/brakes insufficiently trail-specific;
- generic lime drift;
- malformed VELOCITY.

### Candidate 02 — rejected

- stronger Trail stance/components;
- but introduced third-party tire/fork branding;
- gold/bronze stanchions;
- extra lime on fork/chainstay/components;
- random component text/numbers.

### Candidate 03 — rejected

Positive improvements:

- black/dark suspension treatment;
- cleaner brand-neutral component direction;
- stronger wide-range 1x12 read;
- trail brake scale and full-suspension silhouette remained convincing.

Remaining Master-critical failures:

- lime fork accent still appeared despite prohibition;
- Rift Fracture became two tall/parallel stripe-like marks instead of two short offset fault shards;
- wheel marks rendered as generic all-lime V symbols instead of the official white+lime Velocity Mark;
- small colored component/adjuster accents remained;
- VELOCITY wordmark still read as a generic reconstruction rather than the exact custom official geometry.

Candidate 03 is not authoritative and must not be used as source pixels.

## Physical identity gate

- [x] size-M 29er Trail architecture frozen;
- [x] full-suspension 150/140 concept frozen;
- [x] wide/short cockpit frozen;
- [x] short-nose broader-rear MTB saddle frozen;
- [x] dropper mandatory;
- [x] wide-range 1x12 trail drivetrain frozen;
- [x] trail-specific large brake hardware frozen;
- [x] text-free trail tires/rims defined;
- [x] black frame protection defined.

## Composition gate

- entire bike visible;
- drive-side near-orthographic profile;
- same visual wheel plane;
- front wheel straight;
- no 3/4 drift;
- no rider/stand/props;
- dark technical studio only.

## Suspension / component-color gate — rejection critical

- single-crown ~150 mm fork;
- black/dark ~36 mm-class stanchions;
- no gold/bronze/Kashima-style treatment;
- no colored fork knobs/decals;
- black/dark air shock under top tube;
- no red/blue/green adjustment accents;
- four-bar / Horst-link plausible;
- no floating/duplicated hardware;
- all pivots/hardware black, dark graphite or neutral metal.

## Wheels / tires gate

- 29" front/rear;
- same diameter;
- wide low-profile carbon trail rims;
- black hubs/spokes;
- text-free aggressive black 2.4–2.5 tires;
- center blocks + side knobs visible;
- no tire brand/model/size/pressure text;
- exactly one official Velocity Mark per wheel at ~6 o'clock.

## Official wheel-mark gate — rejection critical

Each wheel mark must reproduce the brand logic of `assets/brand/velocity-mark.svg`:

- dominant light/white V body;
- Velocity Lime angular accent attached to it;
- small/discreet;
- identical official geometry front/rear;
- no generic all-lime V;
- no extra rim marks;
- no rim wordmark.

## Brake gate

- four-piston trail calipers;
- front ~200 mm rotor;
- rear ~180 mm rotor;
- broad functional braking tracks/cutouts;
- black/dark calipers;
- no text/logos/numbers;
- no road-minimalist hardware.

## Drivetrain gate

- wireless/electronic 1x12;
- exactly one chainring;
- no front derailleur;
- wide-range MTB cassette;
- robust clutch-style rear derailleur;
- realistic narrow 12-speed chain;
- black flat pedals;
- no text/logos/model numbers;
- no rear shift cable.

## Saddle / dropper gate

- short-nose MTB saddle;
- compact length;
- broader/rounder rear support;
- subtle trail padding/volume;
- black/text-free;
- dropper present;
- no road-saddle silhouette.

## Cable/routing gate

- only necessary brake/dropper hoses;
- short controlled arcs;
- front brake hose allowed;
- no tangled loops around head tube;
- no rear shift cable.

## VELOCITY branding gate — rejection critical

- use exact custom official geometry from `assets/brand/velocity-logo.svg`;
- approved Aero Vector images may be consulted only for brand geometry/treatment, not product components;
- wordmark on down tube, longitudinal;
- graphite gloss over matte Carbon Graphite;
- no generic bold sans-serif replacement;
- no malformed O/C region;
- no broken/misspelled/melted letters;
- no head-tube logo.

If exact geometry cannot be rendered faithfully, a clean blank down-tube region is preferable for the candidate to a visibly fake wordmark. Blank branding area still requires later correction before Master approval.

## RIFT gate

- exactly one small uppercase `RIFT`;
- Velocity Lime;
- top tube near seat tube;
- no duplicate label.

## Rift Fracture v1.1 gate — rejection critical

Exactly two short geological-fault shards:

- one visually ~35–45 mm long;
- second visually ~20–30 mm long;
- diagonal around 30–40° relative to tube axis;
- slightly different angle/length;
- clearly laterally offset;
- gap roughly 12–20 mm;
- not vertical/tall;
- not parallel racing stripes;
- not continuous;
- no glow/arrows;
- upper/front down tube near head tube.

## Lime-use gate — absolute

Permitted lime only:

1. `RIFT`;
2. Rift Fracture;
3. lime part of official wheel marks.

No lime on fork, head tube, stays, shock, linkage, crank, derailleur, brakes, pedals, cockpit, saddle, hubs, spokes or cables.

## Zero component-text gate — absolute

Only readable text allowed anywhere:

- official `VELOCITY`;
- `RIFT`.

Reject any other readable word, number, logo, model code or decorative serial.

## Studio gate

- dark charcoal/graphite technical studio;
- structural/volumetric Trail light;
- controlled rim light;
- soft grounded shadow;
- no red editorial light;
- no colored fog;
- no outdoor scenery;
- no distracting wet-floor spectacle.

## Automatic rejection

Reject immediately if any appears:

- lime fork accent;
- all-lime generic wheel V;
- tall/parallel Rift Fracture stripes;
- colored shock/fork adjusters;
- gold/bronze stanchions;
- any component text/branding;
- malformed VELOCITY;
- road saddle/pedals/brakes;
- 2x drivetrain/front derailleur;
- wrong wheel size;
- impossible linkage;
- missing dropper;
- 3/4 drift;
- campaign scenery.

## Gate before invoking generation

- [x] candidate 03 inspected and rejected;
- [x] prompt revised to Revision 4 before retry;
- [x] wheel-mark geometry failure documented;
- [x] Rift Fracture failure documented;
- [x] extra lime failure documented;
- [x] colored component accent failure documented;
- [x] wordmark fallback rule documented;
- [ ] candidate 04 generated from scratch;
- [ ] candidate 04 inspected against all gates;
- [ ] user approval received before Master registration.
