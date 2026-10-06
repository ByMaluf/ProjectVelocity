# Preflight Audit — Velocity Aero Vector — Cockpit Detail Master

**Status:** Ready for deterministic approved-source crop  
**Date:** 2026-10-06  
**Workflow:** Revision 2 — exact source-pixel and camera preservation

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png` — mandatory source image
2. `assets/bikes/aero/vector/master/aero-vector-front-view-master.png` — frontal width/symmetry validation
3. `assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png` — material/front-frame validation
4. `docs/vehicle-bibles/aero-vector.md`
5. `docs/prompts/aero-vector-cockpit-detail-master.md`

## Strategy gate

The Cockpit Detail Master must be derived from the approved Front 3/4 Master without changing the virtual camera or re-rendering the product.

Revision 2 prefers a deterministic crop/zoom because retries 01–02 showed that generative reconstruction introduces unnecessary drift.

Do not:

- generate a new bicycle;
- reconstruct a generic road cockpit;
- use a rejected Cockpit Detail image as the physical source;
- change camera perspective;
- redraw cockpit, controls, frame graphics or branding.

The source-image gate is satisfied in the current conversation because the approved Front 3/4 Master was supplied as an attached image.

## Purpose gate

This Master freezes the cockpit as a manufactured component system:

- one-piece integrated aero bar/stem;
- source width and drop geometry;
- source hood/lever relationship;
- bar tape treatment;
- headset/head-tube integration;
- hidden routing;
- Carbon Graphite material behavior;
- brand-neutral mechanical controls.

## Composition gate

Target:

- tight crop of the approved Front 3/4 image;
- cockpit is dominant;
- complete integrated center/stem section readable;
- both hoods/levers visible;
- enough of both drops visible to validate geometry;
- head tube/headset integration visible;
- frame/wheel context secondary;
- no awkward partial branding.

If the down-tube wordmark cannot be shown completely and correctly, exclude it from the crop instead of regenerating it.

## Geometry gate

Must preserve exactly from the approved source:

- integrated one-piece stem + drop bar;
- low compact profile;
- handlebar width;
- drop curvature/reach;
- hood/lever scale and angle;
- headset/head-tube relationship;
- fully hidden cable routing.

Reject if any product geometry is redrawn or perspective-shifted.

## Camera gate

- camera position must be identical to the approved Front 3/4 Master;
- no new 3D angle;
- no perspective reinterpretation;
- result should be recognizably a direct crop of the source photograph.

Any camera drift is automatic rejection.

## Cable-routing gate

- no brake hose visible;
- no shift wire visible;
- no cable loop under/behind the bars;
- no external cable entry at head tube;
- no wire invented for realism.

## Hood / lever gate

- preserve exact visible source forms;
- dark premium road hydraulic/electronic appearance;
- no real-brand text.

Forbidden text includes `Shimano`, `SRAM`, `Campagnolo`, `Dura-Ace`, `Ultegra` and any other real manufacturer/model label.

## Branding / graphic gate

Cockpit and head tube remain unbranded:

- no Velocity wordmark on bar/stem;
- no Velocity Mark / V on cockpit/head tube;
- no lime cockpit graphics;
- no third-party logos/text.

Frame graphics retained by the crop must remain source-identical.

Do not regenerate `VELOCITY`, `VECTOR`, Vector Line or the fork accent.

## Material gate

- preserve original source Carbon Graphite / black cockpit;
- preserve original matte/satin/gloss behavior;
- preserve original bar tape;
- preserve original dark studio and lighting;
- no material reinterpretation.

## Retry history

### Retry 01 — rejected

Observed failures:

- separate conventional stem/bar appearance;
- real `ULTEGRA` lettering on levers;
- cockpit geometry drift;
- altered Vector Line;
- oversized fork accent.

### Retry 02 — rejected

Identity was substantially closer, but two Master-critical defects remained:

- subtle deformation/reinterpretation of the down-tube `VELOCITY` wordmark;
- camera/perspective no longer exactly matched the approved Front 3/4 source.

The user explicitly identified both issues. The next result must correct them by avoiding generative product reconstruction entirely.

## Allowed transformation

Preferred:

- deterministic source crop;
- exact pixel-preserving zoom/resample;
- high-quality export.

Only if required:

- neutral background extension outside product pixels.

## Automatic rejection

Reject if result contains:

- any camera/perspective drift;
- newly designed cockpit;
- different bar/stem proportions;
- changed hood/lever design;
- external cables;
- generic separate stem/bar architecture;
- third-party branding;
- regenerated or malformed Velocity lettering;
- changed Vector Line/fork accent;
- head-tube branding;
- new lime graphics;
- material drift;
- evidence of product re-render rather than direct crop.

## Gate before production

- [x] current Cockpit Detail prompt fetched in this working turn;
- [x] current Cockpit Detail preflight fetched in this working turn;
- [x] approved Front 3/4 source is present in the current conversation;
- [x] retry 01 failures recorded;
- [x] retry 02 camera/wordmark failures recorded;
- [x] prompt upgraded to Revision 2 before next output;
- [x] workflow changed to deterministic crop-first;
- [ ] resulting crop visually validated before approval.