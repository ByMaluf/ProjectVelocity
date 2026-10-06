# Preflight Audit — Velocity Aero Vector — Cockpit Detail Master

**Status:** Ready for approved-source image edit  
**Date:** 2026-10-06  
**Workflow:** Revision 1 — source-pixel preservation

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png` — mandatory editable image base
2. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png` — frontal width/symmetry validation
3. `assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png` — material/front-frame validation
4. `docs/vehicle-bibles/aero-vector.md`
5. `docs/prompts/aero-vector-cockpit-detail-master.md`

## Strategy gate

The approved Front 3/4 Master must be used as the actual image-edit target.

Do not:

- generate a new bicycle;
- reconstruct a generic road cockpit from text;
- use a rejected or non-Master image as the physical source;
- redesign bar, stem, hoods or head-tube integration.

The source-image gate is satisfied in the current conversation because the approved Front 3/4 Master was supplied as an attached image.

## Purpose gate

This Master freezes the cockpit as a manufactured component system:

- one-piece integrated aero bar/stem;
- width and drop geometry;
- hood/lever relationship;
- bar tape treatment;
- headset/head-tube integration;
- hidden routing;
- Carbon Graphite material behavior;
- brand-neutral mechanical controls.

It is not a campaign image.

## Composition gate

Target:

- tight front-three-quarter cockpit detail;
- cockpit dominates approximately `70–85%` of visual attention;
- complete integrated center/stem section readable;
- both hoods/levers visible;
- enough of both drops visible to validate geometry;
- head tube/headset integration visible;
- frame/wheel context secondary only;
- dark studio preserved.

Reject if the whole bicycle becomes the subject or if one side of the cockpit is cropped so aggressively that geometry cannot be validated.

## Geometry gate

Must preserve from the approved source:

- integrated one-piece stem + drop bar;
- low compact profile;
- source handlebar width;
- source drop curvature/reach;
- source hood/lever scale and angle;
- source headset/head-tube relationship;
- fully hidden cable routing.

Reject if:

- bar and stem become separate conventional parts;
- cockpit becomes wider/narrower or taller/lower;
- drops become gravel-flared or classic-round;
- clip-on extensions appear;
- flat-bar elements appear;
- controls are duplicated or mechanically impossible.

## Cable-routing gate

- no brake hose visible;
- no shift wire visible;
- no cable loop under/behind the bars;
- no external cable entry at head tube;
- no wire invented for realism.

Any visible external routing is automatic rejection.

## Hood / lever gate

- preserve approved physical shapes as closely as possible;
- dark premium road hydraulic/electronic appearance;
- both sides mechanically plausible;
- no artificial perfect mirroring artifacts that distort controls;
- no real-brand text.

Forbidden text includes, but is not limited to: `Shimano`, `SRAM`, `Campagnolo`, `Dura-Ace`, `Ultegra`.

## Material gate

- black / Carbon Graphite cockpit;
- matte/satin dominant;
- only restrained gloss highlights;
- dark realistic bar tape;
- no loud carbon weave;
- no chrome / metallic paint / colored anodizing.

## Branding gate

Cockpit and head tube remain unbranded:

- no Velocity wordmark on bar/stem;
- no Velocity Mark / V on bar, stem or head tube;
- no lime cockpit graphics;
- no third-party logos/text.

Existing frame graphics visible at crop edges must be preserved from source without redrawing.

## Studio gate

- neutral dark graphite studio;
- controlled product light;
- no rider/hands;
- no props;
- no smoke/rain/motion blur;
- no campaign effects.

## Automatic rejection

Reject if result contains:

- newly designed cockpit;
- different bar/stem proportions;
- changed hood/lever design;
- external cables;
- generic separate stem/bar architecture;
- duplicated controls;
- gravel flare or aero extensions;
- head-tube logo/mark;
- Velocity branding on cockpit;
- third-party branding;
- new lime graphics;
- material drift to glossy/metallic;
- evidence that the bicycle was regenerated rather than source-edited.

## Gate before invoking image edit

- [x] current Vehicle Bible checked in this working turn;
- [x] Front 3/4 Master documentation checked in this working turn;
- [x] Frame Detail source-preservation precedent checked in this working turn;
- [x] all approved Master files confirmed present in repository;
- [x] official brand assets checked;
- [x] Cockpit Detail prompt created before generation;
- [x] approved Front 3/4 source is available as a usable image target in the current conversation;
- [ ] resulting edit visually validated before approval.
