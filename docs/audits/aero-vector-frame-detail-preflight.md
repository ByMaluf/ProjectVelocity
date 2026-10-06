# Preflight Audit — Velocity Aero Vector — Frame Detail Master

**Status:** Completed / Official Master approved and committed  
**Date:** 2026-10-06  
**Workflow:** Revision 4 — source-pixel preservation

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png` — mandatory editable image base
2. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png` — validation reference
3. `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png` — validation reference
4. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png` — validation reference
5. `docs/vehicle-bibles/aero-vector.md`
6. `docs/prompts/aero-vector-frame-detail-master.md`
7. `assets/brand/velocity-logo.svg`

## Strategy gate

Retries 01–03 demonstrated that fresh generation/reconstruction causes unacceptable identity drift.

Therefore:

- do not generate a fresh bicycle;
- do not use rejected Frame Detail attempts as source imagery;
- do not use text-only reconstruction;
- edit/crop the approved Front 3/4 Master itself;
- if the approved Front 3/4 PNG cannot be supplied as the actual image-edit input, stop.

This gate was satisfied for the approved result: the Front 3/4 Master was supplied in the conversation as the editable source image.

## Allowed transformation

Only the following operations are valid:

- tighter crop;
- controlled zoom/reframe;
- neutral dark-background extension if required;
- subtle exposure/contrast adjustment that does not alter material identity;
- minimal cleanup that preserves source geometry and graphics.

No product redesign is allowed.

## Geometry preservation gate

The edited result must retain from the source image:

- slim near-horizontal top tube;
- compact head tube;
- approved upper-down-tube/front transition;
- aero down-tube taper;
- seat-tube relationship;
- dropped seat stays where visible;
- fork geometry;
- one-piece cockpit geometry where visible;
- fully internal cable routing.

Reject any edit that redraws, thickens, reshapes or reconstructs frame surfaces.

## Branding preservation gate

### Velocity wordmark

- preserve the existing approved down-tube application from source pixels;
- do not regenerate `VELOCITY` lettering;
- do not substitute generic typography;
- keep the tonal graphite-gloss treatment;
- keep the complete wordmark visible when crop allows;
- use `assets/brand/velocity-logo.svg` only to validate geometry.

### VECTOR

- preserve source placement and treatment;
- small uppercase;
- Velocity Lime;
- rear half of top tube near seat tube;
- no movement, enlargement or recoloring.

### Head tube

- remain plain Carbon Graphite;
- no V, mark, wordmark or lettering.

## Vector Line preservation gate

The edit must preserve the Vector Line already resolved in the approved source image.

Reject if the operation:

- changes where it begins;
- changes its thickness;
- extends it rearward;
- extends it farther down the down tube;
- changes its bend around the front transition;
- adds a second stripe, glow or new lime element;
- puts lime on stays.

Validate against Vehicle Bible v1.1.

## Fork accent gate

- preserve the visible fork accent from the approved source;
- do not enlarge or redraw it;
- do not invent additional visible fork graphics;
- do not add mark/lettering to fork or head tube.

## Material gate

- Carbon Graphite nearly black;
- matte/satin dominant;
- graphite-gloss tonal contrast preserved;
- carbon texture subtle;
- no new weave pattern;
- no full-gloss or metallic reinterpretation.

## Composition gate

Target:

- frame-dominant crop, approximately 75–85% of frame area;
- head-tube/front-frame region visible;
- top tube visible across critical graphic area;
- major down-tube length visible;
- `VECTOR` visible;
- Vector Line visible;
- wordmark preserved and preferably complete;
- enough fork/wheel/drivetrain context to prove identity;
- dark neutral studio preserved.

The approved result satisfies the intended role as a closer product-documentation view of the approved bicycle.

## Automatic rejection

Reject if:

- result looks like a newly generated bicycle;
- frame geometry changes;
- head tube or upper down tube changes volume;
- wordmark is regenerated or typographically altered;
- `VECTOR` moves or changes treatment;
- Vector Line changes path, length or thickness;
- fork accent changes;
- head-tube branding appears;
- third-party branding appears;
- external cables appear;
- material finish changes;
- campaign effects are added;
- rejected Frame Detail attempts are used as source imagery.

## Final approval result

The approved Frame Detail passed the Revision 4 workflow because:

- the approved Front 3/4 Master was used as the immediate editable image base;
- the result preserves the same frame geometry and product identity;
- `VECTOR`, Vector Line, tonal `VELOCITY` branding and fork accent remain compatible with the approved source;
- Carbon Graphite material behavior remains within the frozen design system;
- no new head-tube branding, third-party branding, external cables or lime-on-stays were introduced;
- the composition functions as a frame-definition close-up rather than a redesign.

Official source committed as:

`assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png`

Repository blob SHA at verification:

`f381ec284b11e56656b5185c2c4dc8728ea103d4`

## Current gate status

- [x] Revision 4 prompt created and committed;
- [x] workflow changed from reconstruction to approved-source edit;
- [x] approved Front 3/4 Master confirmed in repository;
- [x] other Masters remained validation references;
- [x] official Velocity wordmark remained geometry authority;
- [x] approved Front 3/4 Master PNG was supplied as a usable image-edit target;
- [x] edit executed;
- [x] result visually validated and explicitly approved by the user;
- [x] approved Frame Detail PNG committed to `main`;
- [x] Frame Detail promoted to official Master.