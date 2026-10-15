# Velocity Trail Rift — 3D Product Master Spec

## Status

**Pilot specification — ready for base-model acquisition/adaptation.**

This document translates `docs/vehicle-bibles/trail-rift.md` into a practical Blender build/adaptation checklist.

## Objective

Create one reusable Blender Product Master for the Velocity Trail Rift. The same bicycle must generate all structural Master views without rebuilding the product between renders.

## Required product identity

The final 3D scene must read as a premium modern Trail MTB before any logo is visible.

Mandatory high-level characteristics:

- size-M visual proportion;
- carbon 29er full-suspension;
- modern long/slack stance;
- low standover;
- approximately 150 mm single-crown front suspension;
- approximately 140 mm rear-travel visual envelope;
- four-bar / Horst-link rear architecture;
- compact air shock under the top tube;
- wide/short MTB cockpit;
- dropper post;
- short-nose MTB saddle with broader rear support;
- aggressive 2.4–2.5-inch tires;
- low-profile carbon trail rims;
- large trail disc brakes;
- robust 1x12 wide-range drivetrain;
- black flat pedals;
- functional downtube/chainstay protection.

## Base-model strategy

Do **not** begin by modeling every bolt from zero.

Preferred approach:

1. acquire a legally usable full-suspension MTB `.blend` base;
2. inspect object separation/topology/material structure;
3. remove donor branding;
4. adapt the frame silhouette and component character to the Rift Bible;
5. replace/rework the parts whose category identity is wrong;
6. create Velocity materials and official decals;
7. create Rift studio + camera presets;
8. approve Side Profile before producing the rest of the Master set.

The donor model is scaffolding, not the final product design authority.

## Base-model acceptance criteria

A candidate base is useful only if most of the following are true:

- native `.blend` available;
- full-suspension rather than hardtail;
- single-crown fork;
- rear shock and linkage are separate/editable enough;
- frame/rear triangle are separate or practically editable;
- wheels, tires, cockpit, drivetrain and brakes are separable objects;
- materials can be replaced;
- donor logos can be removed;
- enough mesh quality for close product renders;
- topology is not so destructive/merged that frame adaptation becomes harder than remodeling;
- license allows rendered portfolio/commercial-style presentation use.

## First sourcing candidates

### Candidate A — free “Canyo Torque Full Suspension MTB Bike Enduro MTB Bicycle 3D”

Current marketplace listing researched on 2026-10-14:

- **free**;
- detailed full-suspension MTB based on a 2018 enduro/trail platform;
- native Blender source;
- `.blend` about 22.5 MB;
- Cycles renderer;
- OBJ, FBX and DAE also available;
- material setup included;
- Royalty Free License (no AI);
- model ID: `4026579`.

**Initial assessment:** preferred first pilot because it costs nothing, is already full-suspension, has a native Blender source and is close enough to an enduro/trail architecture to test whether the 3D workflow actually solves our consistency problem before we spend money.

**Risks:** the donor is based on a real Canyon Torque design, so all donor branding must be removed and the frame/silhouette must be adapted enough that the final Rift is governed by our Vehicle Bible rather than presented as a rebadged real product. UV status is unspecified and the listing notes that some plugins may have been used.

### Candidate B — NeoBlend “MTB bike 3D model”

Current marketplace listing researched on 2026-10-14:

- full suspension;
- described by author as customisable with clean geometry;
- mostly procedural/customisable colors;
- native Blender 3.2 file;
- Cycles-oriented;
- `.blend` about 139 MB;
- OBJ also provided;
- Royalty Free License;
- current listed price observed: USD 4;
- model ID: `4321759`.

**Initial assessment:** best low-cost paid fallback if Candidate A is too branded, too hard to edit or topologically unsuitable.

**Risk:** listing notes that some external plugins may have been used; UV status is unspecified. Must inspect the purchased/downloaded file before committing to it.

### Candidate C — NeoBlend “MTB Bike 3D model 02”

Current listing researched on 2026-10-14:

- full-suspension MTB;
- Blender 3.6;
- Cycles;
- PBR textures;
- UV mapped;
- author describes geometry as clean;
- not rigged;
- current listed price observed around USD 5;
- model ID: `4895904`.

**Initial assessment:** strong second paid alternative if its frame architecture is closer to the desired Rift silhouette than Candidate B. PBR/UV readiness is attractive for a render-first workflow.

### Candidate D — “Full Suspension Mountainbike Fully MTB”

Current listing researched on 2026-10-14:

- high-detail/high-poly;
- approximately 900K polygons before subdivision;
- native Blender file;
- Cycles/Eevee ready;
- front is rigged;
- non-overlapping UVs;
- carbon and alloy frame variants;
- current listed price observed around USD 99.99;
- model ID: `2958624`.

**Initial assessment:** technically strong but too expensive for the first experiment unless cheaper candidates prove unsuitable. A buyer review also reports a dispute with the creator about permitted videogame use, so licensing expectations should be clarified before purchase if this candidate is considered.

## Recommended sourcing order

1. **Candidate A — free pilot first**;
2. Candidate B — low-cost paid fallback;
3. Candidate C — low-cost PBR/UV fallback;
4. search additional alternatives before spending substantially more;
5. Candidate D only if a high-detail commercial base is clearly justified.

Do not purchase an expensive model merely because it looks polished in preview renders.

## Rift frame adaptation targets

The donor frame must be adjusted as necessary to achieve:

- head-angle visual around 64.5°;
- seat-tube visual around 77°;
- long modern reach;
- low bottom-bracket impression;
- compact chainstays;
- descending/sloped top-tube language;
- robust protected downtube;
- compact rear triangle;
- visually integrated air shock;
- coherent Horst-link pivots;
- no e-bike battery/motor cues.

Exact engineering dimensions are not required for the portfolio, but the silhouette must remain mechanically plausible and category-correct.

## Component adaptation targets

### Fork

- single-crown trail fork;
- ~150 mm visual travel;
- ~36 mm-class stanchion presence;
- black/dark graphite;
- no donor branding.

### Rear suspension

- ~140 mm visual character;
- dark compact air shock;
- black/dark linkage and hardware;
- mechanically plausible pivots.

### Cockpit

- ~780 mm riser bar;
- short 35–45 mm visual stem;
- black grips/levers;
- discreet dropper remote.

### Wheels / tires

- 29-inch front/rear;
- same diameter;
- low-profile robust carbon rims;
- black hubs/spokes;
- aggressive 2.4–2.5 tires;
- donor sidewall branding removed.

### Brakes

- 4-piston trail visual character;
- approximately 200 mm front / 180 mm rear rotor impression;
- dark calipers;
- no road-minimalist treatment.

### Drivetrain

- 1x12 only;
- wide-range cassette;
- robust MTB rear derailleur;
- neutral-metal realistic narrow chain;
- black robust cranks;
- black flat pedals;
- no front derailleur.

### Saddle / post

- compact short-nose MTB saddle;
- broader rear than Vector road saddle;
- mandatory telescopic dropper.

## Material set

Primary material:

> Obsidian Carbon / Carbon Graphite matte-satin.

Material behavior:

- near-black carbon base;
- restrained roughness variation;
- subtle carbon weave only where useful;
- localized graphite technical gloss;
- black textured protective areas;
- dark metal hardware;
- no gold/colored anodized baseline.

## Branding implementation

Branding must be implemented in 3D from the official assets:

- `assets/brand/velocity-logo.svg` → down-tube decal/texture/mask;
- `assets/brand/velocity-mark.svg` → one mark per wheel near 6 o'clock;
- `RIFT` → deterministic lime model label on top tube;
- Rift Fracture → deterministic pair of two short unequal offset lime shards.

### Down-tube Velocity finish

- large but controlled;
- longitudinal with tube;
- graphite gloss tonal over matte Carbon Graphite;
- exact official SVG geometry;
- no generative reconstruction.

### Rift Fracture

- exactly two short diagonal shards;
- unequal length;
- visible gap;
- lateral offset;
- compact near upper/front downtube;
- Velocity Lime `#D7FB04`;
- never parallel racing stripes.

## Trail Master studio

Implement the existing Rift photography direction in Blender:

- deep charcoal/graphite seamless environment;
- subtle abstract mineral microtexture;
- dark matte/satin floor;
- restrained local reflection;
- broad structural side-biased key;
- low/moderate fill;
- controlled edge separation;
- darker readable mechanical cavities;
- neutral/slightly cool tone;
- no fog/smoke/dust/outdoor scenery.

## Pilot camera

The first approval camera is Side Profile:

- drive side;
- near-orthographic;
- complete bicycle visible;
- front wheel straight;
- wheel centers level;
- camera around frame height;
- minimal perspective.

No additional Master views are rendered until the 3D product passes this pilot camera.

## Approval sequence

1. donor/base topology inspection;
2. unbranded grey-material Side Profile check;
3. frame/suspension silhouette approval;
4. component identity approval;
5. final materials approval;
6. official branding/model graphics approval;
7. Rift studio approval;
8. Side Profile render approval;
9. freeze `.blend` Product Master;
10. create remaining seven camera presets/renders.

## Repository target structure

```text
assets/bikes/trail/rift/3d/
  source/
  textures/
  decals/
  renders/

docs/3d/
  trail-rift-3d-master-spec.md
```

Do not commit a third-party `.blend` source to the public/private repository unless its license explicitly allows redistribution of source files. Rendered derivatives and project-authored textures/decals should be handled according to the source license.
