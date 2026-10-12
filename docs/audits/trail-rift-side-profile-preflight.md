# Preflight Audit — Velocity Trail Rift — Side Profile Master

**Status:** Ready for next base candidate  
**Date:** 2026-10-12  
**Workflow:** Side Profile physical freeze → deterministic brand application  
**Revision:** 6 — official branding removed from generative pass

## Authoritative inputs

1. `docs/vehicle-bibles/trail-rift.md` v1.1
2. `docs/12-product-identity-system.md`
3. `docs/13-brand-application-workflow.md`
4. `docs/photography/trail-rift-master-studio.md`
5. `docs/prompts/trail-rift-side-profile-master.md` Revision 7
6. `assets/brand/velocity-logo.svg`
7. `assets/brand/velocity-mark.svg`

## Why this revision exists

Repeated candidates reached a good physical Trail direction but failed on exact brand reproduction. The remaining instability came from generative reconstruction of:

- the custom VELOCITY wordmark;
- the Velocity wheel marks;
- extra lime and malformed graphic details.

The new workflow separates **product generation** from **brand application**.

The base image must now be physically correct and leave clean branding surfaces. Official SVG assets are applied afterward without allowing the generator to redraw them.

## Physical identity gate

- [x] 29er full-suspension Trail architecture frozen;
- [x] 150/140 mm direction frozen;
- [x] four-bar / Horst-link direction frozen;
- [x] wide/short MTB cockpit frozen;
- [x] short-nose MTB saddle + dropper frozen;
- [x] 1x12 wide-range drivetrain frozen;
- [x] large Trail brake hardware frozen;
- [x] aggressive text-free tires frozen;
- [x] black/dark component palette frozen.

## Composition gate

Required:

- complete bicycle visible;
- drive side;
- near-orthographic profile;
- wheel centers level;
- wheels in same visual plane;
- front wheel straight;
- camera around frame height;
- no 3/4 drift;
- no rider/stand/props.

## Suspension / color gate — rejection critical

Required:

- single-crown ~150 mm fork;
- black/dark ~36 mm-class stanchions;
- dark lowers;
- compact dark air shock;
- dark linkage/pivots;
- no gold/bronze/Kashima treatment;
- no red/blue/green/lime adjusters;
- no lime fork accent;
- no colored anodized hardware.

## Wheels / tires gate

- 29-inch front/rear;
- same diameter;
- wide low-profile trail rims;
- black hubs/spokes;
- aggressive black 2.4–2.5 tires;
- sidewalls completely text-free;
- **no generated Velocity Mark in the base image**;
- rim area near 6 o'clock clean on both wheels.

## Brake gate

- hydraulic 4-piston Trail architecture;
- front rotor ~200 mm visual;
- rear rotor ~180 mm visual;
- substantial dark calipers;
- mechanically plausible alignment;
- no component logos/text.

## Drivetrain gate

- wireless/electronic MTB 1x12;
- exactly one front chainring;
- no front derailleur;
- robust dark crank arms;
- wide-range MTB cassette;
- robust clutch-style rear derailleur;
- realistic narrow silver/neutral chain;
- black flat pedals;
- no drivetrain text/logos;
- no rear shift cable.

## Saddle / dropper gate

- short-nose MTB saddle;
- broader/rounder rear support than road;
- black/text-free;
- telescopic dropper mandatory;
- no rigid road-style seatpost.

## Branding base-image gate — rejection critical

### Down tube

The base image must contain:

- **no generated VELOCITY wordmark**;
- no fake lettering;
- no partial letters;
- no placeholder text;
- clean, uninterrupted branding surface.

The final wordmark will be applied from `assets/brand/velocity-logo.svg` after base approval.

### Wheels

The base image must contain:

- **no generated wheel V or mark**;
- no chevron placeholder;
- no all-lime symbol;
- clean rim surface near 6 o'clock on both wheels.

The final wheel marks will be applied from `assets/brand/velocity-mark.svg` after base approval.

## RIFT gate

- exactly one small uppercase lime `RIFT` on top tube near seat tube;
- if malformed, blank is preferable;
- no duplicate model text.

## Rift Fracture gate — rejection critical

Exactly two short broken lime shards:

- unequal lengths;
- diagonal orientation;
- clear lateral offset;
- visible gap;
- compact footprint;
- not tall;
- not vertical;
- not parallel racing stripes;
- not continuous;
- no arrow/glow.

During base generation, lime is permitted only in:

1. `RIFT`;
2. Rift Fracture.

No lime elsewhere.

## Studio gate

Required:

- deep charcoal/graphite seamless background;
- subtle abstract mineral microtexture;
- matte/satin mineral floor;
- grounded contact shadow;
- restrained reflection only;
- structural side-biased light;
- neutral/slightly-cool tone.

Reject:

- wet/mirror floor;
- literal rocks/mountain/forest/trail;
- fog/smoke/dust/mist;
- colored environmental light;
- polished road-showroom feel.

## Zero component-text gate

No readable third-party or fake component text anywhere.

Reject tire, fork, shock, rim, brake, drivetrain, crank, pedal or derailleur branding/numbers.

## Automatic rejection

Reject the base immediately if any appears:

- generated VELOCITY lettering;
- generated wheel mark/V/chevron;
- lime fork accent;
- extra lime on components;
- tall/parallel Rift Fracture stripes;
- colored shock/fork adjusters;
- gold/bronze stanchions;
- component text/branding;
- 2x drivetrain/front derailleur;
- road saddle/pedals/brakes;
- wrong wheel size;
- impossible linkage;
- missing dropper;
- 3/4 drift;
- wet/glossy floor;
- campaign scenery.

## Gate before invoking generation

- [x] deterministic brand-application workflow documented;
- [x] prompt revised before generation;
- [x] current Vehicle Bible consulted;
- [x] current studio direction consulted;
- [x] official logo and mark fetched from GitHub;
- [x] generated branding explicitly prohibited in base pass;
- [ ] new base candidate generated from scratch;
- [ ] base inspected against all physical/studio gates;
- [ ] official SVG branding applied deterministically;
- [ ] final branded candidate inspected;
- [ ] user approval received before Master registration.
