# Preflight Audit — Velocity Trail Rift — Side Profile Master

**Status:** Ready for physical-base generation  
**Date:** 2026-10-13  
**Workflow:** physical base → deterministic graphics → final Master  
**Revision:** 7 — zero-brand / zero-lime generative pass

## Authoritative inputs

1. `docs/vehicle-bibles/trail-rift.md` v1.1
2. `docs/12-product-identity-system.md`
3. `docs/13-brand-application-workflow.md`
4. `docs/14-master-asset-production-pipeline.md`
5. `docs/photography/trail-rift-master-studio.md`
6. `docs/prompts/trail-rift-side-profile-master.md` Revision 8
7. `assets/brand/velocity-logo.svg`
8. `assets/brand/velocity-mark.svg`

## Why Revision 7 exists

Repeated Side Profile attempts demonstrated that full-image regeneration is too expensive and unstable when branding/model graphics are included in the generative pass.

The new production rule is:

> **Generate the physical bicycle once; apply branding and model graphics afterward.**

Therefore this preflight validates only the physical bike, camera and studio. Official branding, RIFT and Rift Fracture are intentionally absent during this phase.

## Physical identity gate — rejection critical

Required:

- premium size-M 29er carbon full-suspension Trail MTB;
- modern long/slack stance;
- low standover;
- long wheelbase;
- robust protected down tube;
- compact rear triangle;
- four-bar / Horst-link rear architecture;
- ~150 mm single-crown fork;
- black/dark ~36 mm-class stanchions;
- dark robust lowers;
- compact fully dark air shock under top tube;
- ~140 mm rear-travel visual envelope;
- wide ~780 mm riser bar;
- short stem;
- short-nose broader-rear MTB saddle;
- telescopic dropper;
- 29-inch front/rear wheels;
- wide low-profile trail rims;
- aggressive black 2.4–2.5 tires;
- substantial 4-piston Trail brakes;
- front rotor ~200 mm visual;
- rear rotor ~180 mm visual;
- wireless/electronic MTB 1x12;
- exactly one front chainring;
- no front derailleur;
- wide-range cassette;
- robust rear derailleur;
- realistic narrow neutral-metal chain;
- black low-profile flat pedals;
- integrated black down-tube and chainstay protection.

## Composition gate

- entire bicycle visible;
- drive side toward camera;
- near-orthographic Side Profile;
- both wheel centers level;
- wheels in same visual plane;
- front wheel straight;
- camera around frame height;
- minimal perspective;
- no 3/4 drift;
- no rider;
- no stand;
- no props.

## Mechanical plausibility gate — rejection critical

Reject:

- impossible linkage/pivots;
- shock/frame intersection;
- duplicated shock;
- chain through solids;
- duplicate chain;
- 2x drivetrain;
- front derailleur;
- detached pedal/crank;
- wrong wheel diameter relationship;
- wheel/fork misalignment;
- road drivetrain proportions;
- tangled cable mass;
- rear shift cable.

## Suspension / component-color gate

Required:

- black/dark stanchions;
- dark lowers;
- dark shock/linkage;
- neutral/dark functional hardware.

Reject:

- gold/bronze/Kashima stanchions;
- red/blue/green/orange/lime adjusters;
- colored anodized hardware;
- decorative chrome.

## Zero-brand / zero-graphic gate — absolute

The physical base must contain **no readable text, no logo and no model graphic anywhere on the bicycle**.

Reject any:

- VELOCITY lettering;
- RIFT lettering;
- Velocity wheel mark;
- V/chevron/symbol on rims;
- Rift Fracture;
- lime accent;
- component branding;
- tire lettering;
- fork/shock lettering;
- drivetrain/brake/rim/crank/pedal branding;
- number/model decal;
- placeholder text.

Down tube, top tube and rim areas must remain clean for the deterministic graphics pass.

## Wheels / tires gate

- 29-inch front/rear;
- same diameter;
- low-profile wide trail rims;
- black hubs/spokes;
- aggressive center blocks and side knobs;
- text-free black sidewalls;
- no generated rim marks.

## Brake gate

- hydraulic 4-piston Trail architecture;
- substantial dark calipers;
- plausible large rotors;
- correct caliper/rotor alignment;
- organized brake hose;
- no road-minimalist appearance.

## Drivetrain gate

- 1x12 only;
- one chainring;
- wide-range cassette;
- robust clutch-style rear derailleur;
- realistic narrow chain;
- black trail crank arms;
- black flat pedals;
- no front derailleur;
- no rear shift cable.

## Saddle / dropper gate

- short-nose MTB saddle;
- broader/rounder rear support than road;
- black/text-free;
- dropper mandatory;
- no rigid road-style post.

## Trail Master Studio gate

Required:

- deep charcoal-to-graphite seamless background;
- subtle abstract mineral/stone-inspired microtexture;
- dark matte/satin mineral floor;
- faint microtexture;
- grounded contact shadow;
- restrained local reflection only;
- structural side-biased lighting;
- neutral/slightly-cool graphite tone;
- readable mechanical detail.

Reject:

- wet floor;
- mirror-like/polished showroom floor;
- rocks/mountain/forest/trail scenery;
- fog/smoke/dust/mist/rain;
- colored environmental light;
- campaign staging.

## Automatic rejection

Reject immediately if any appears:

- any readable text/logo/symbol on bicycle;
- any lime accent;
- gold/bronze stanchions;
- colored shock/fork adjusters;
- wrong drivetrain architecture;
- impossible linkage;
- road-style components;
- missing dropper;
- wrong wheel size;
- 3/4 camera drift;
- wet/glossy floor;
- campaign scenery.

## Gate before invoking generation

- [x] scalable Master Asset pipeline documented;
- [x] deterministic branding policy documented;
- [x] prompt revised to physical-only Revision 8;
- [x] current Vehicle Bible consulted;
- [x] current studio direction consulted;
- [x] official brand assets remain the final branding authority;
- [x] all generative branding/model graphics disabled for this pass;
- [ ] physical-base candidate generated from scratch;
- [ ] physical base inspected;
- [ ] user approval received for physical base;
- [ ] deterministic brand/model graphics applied;
- [ ] final branded candidate inspected;
- [ ] user approval received before Master registration.
