# Prompt Master — Velocity Aero Vector — Frame Detail Master

**Status:** Ready only for approved-master image edit  
**Revision:** 4 — source-pixel preservation workflow after rejected retries 01–03  
**Depends on:** `docs/vehicle-bibles/aero-vector.md`  
**Required image base:** `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`  
**Validation references:**  
- `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`  
- `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png`  
- `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`  
**Official wordmark:** `assets/brand/velocity-logo.svg`

---

## Strategy decision — Revision 4

Three fresh/reconstructed Frame Detail attempts were rejected because the image model repeatedly reinterpreted the bicycle: frame geometry drifted, the Vector Line changed, the down-tube wordmark became generated lettering and fork/head-tube details varied.

Therefore the Frame Detail Master must **no longer be created as a fresh generation or as a correction of a rejected generated close-up**.

The new mandatory workflow is:

> **Start from the approved Front 3/4 Master PNG itself and create a controlled crop/reframe/detail edit while preserving the source bicycle pixels and product identity.**

The approved Front 3/4 Master is the immediate image source. The other approved Masters and the Vehicle Bible are validation references only.

If the image tool cannot receive the approved Front 3/4 Master as the actual editable image input, **stop and do not generate**.

---

## Objective

Create the fifth official Master Asset of the **Velocity Aero Vector** as a close product-definition view of the frame, derived directly from the already-approved Front 3/4 Master.

The purpose is to document at closer range:

- Carbon Graphite matte/satin finish;
- frame tube transitions;
- official down-tube Velocity wordmark as it already exists on the approved bicycle;
- small lime `VECTOR` identifier;
- Vector Line geometry;
- compact head-tube/front-frame relationship;
- visible fork accent;
- monocoque construction and hidden cable routing.

This is **not** a new interpretation of the bicycle.

---

## Mandatory source-image rule

Use this exact approved PNG as the editable base:

`assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`

Rules:

- preserve the physical bicycle from the source image;
- preserve frame geometry exactly;
- preserve the cockpit, fork, wheels and visible mechanics exactly unless naturally excluded by crop;
- preserve existing branding geometry instead of recreating it;
- preserve existing Carbon Graphite material behavior;
- preserve existing Vector Line and `VECTOR` placement;
- do not redraw the frame;
- do not generate a replacement bicycle;
- do not use rejected Frame Detail attempts as visual sources.

The Side Profile, Rear 3/4 and Front View Masters are used only to validate that no inconsistency was introduced.

---

## Allowed operations

The Frame Detail transformation may:

- crop tighter around the frame;
- reframe the approved Front 3/4 image;
- apply a controlled zoom/enlargement;
- extend neutral dark studio background only if necessary for composition;
- make minimal exposure/contrast adjustments that reveal matte-versus-gloss frame detail without changing materials;
- apply extremely limited cleanup only when it preserves the approved source design.

The operation must behave like a photographer creating a closer product crop from the same approved photograph, not like a designer rebuilding the bicycle.

---

## Forbidden operations

Do not:

- alter tube geometry;
- enlarge or reshape the head tube;
- change top-tube thickness or slope;
- change down-tube taper or cross-section;
- change seat-tube or dropped-seat-stay relationships;
- redesign the fork;
- redraw the cockpit;
- invent facets, vents, fins, panels or seams;
- move, resize or recreate `VECTOR`;
- redraw the Vector Line;
- redraw the down-tube wordmark with generated typography;
- add or remove lime accents that are already physically resolved in the approved source;
- add logos to the head tube;
- add third-party branding;
- add external cables;
- replace components;
- turn the result into a cinematic campaign shot.

---

## Preferred crop

Create a frame-dominant close-up from the approved Front 3/4 Master.

The crop should prioritize:

- head-tube/front-frame region;
- forward and central top tube;
- major visible down-tube length;
- complete down-tube Velocity wordmark if physically possible from the source crop;
- rear-half top-tube area containing the small lime `VECTOR` identifier;
- seat-tube junction and dropped-seat-stay relationship where visible;
- enough fork/front wheel and drivetrain context to prove this is the same bicycle.

The frame should occupy approximately `75–85%` of the image.

Do not crop through the critical Vector Line, `VECTOR` identifier or the readable down-tube wordmark when avoidable.

---

## Branding preservation

### Velocity wordmark

The official down-tube wordmark must be preserved from the approved image source rather than regenerated.

- do not substitute typed `VELOCITY`;
- do not redraw the logo;
- do not change its scale or longitudinal placement;
- preserve its low-contrast graphite-gloss treatment;
- do not make it white, lime or silver;
- if a crop would cut through the wordmark, adjust the crop instead.

The SVG `assets/brand/velocity-logo.svg` remains the geometry authority for validation, but the edit should retain the approved source-image application instead of recreating it.

### VECTOR

Preserve exactly as already approved:

- small uppercase `VECTOR`;
- Velocity Lime;
- rear half of top tube close to seat-tube region;
- no movement toward head tube;
- no resizing or recoloring.

---

## Vector Line preservation

Do not redraw or reinterpret the Vector Line.

The approved source bicycle already resolves its placement. Preserve the visible line exactly as represented by the approved Master and validate against Vehicle Bible v1.1:

- extremely thin;
- Velocity Lime;
- forward top-tube region;
- marked bend around the front transition;
- only short descent near the upper down-tube/head-tube transition;
- no long descent down the down tube;
- no line on stays;
- no glow or duplicated stripe.

If an edit causes the line to become longer, thicker or differently routed, reject the result.

---

## Fork and head tube preservation

- preserve the approved aero fork shape from the source image;
- preserve the physically visible approved lime fork accent;
- do not enlarge the accent;
- do not add a second visible slash unless the source angle physically shows it;
- keep the head tube plain Carbon Graphite;
- no Velocity Mark, `V`, wordmark or lettering on the head tube.

---

## Material and studio preservation

Preserve the approved product family:

- Carbon Graphite nearly black;
- matte/satin dominant;
- restrained graphite-gloss contrast;
- carbon texture subtle and non-dominant;
- dark neutral graphite studio;
- controlled product lighting;
- no rider;
- no props;
- no smoke, rain or motion effects.

Any tonal adjustment must reveal the approved material, not change it.

---

## Rejected retries — what Revision 4 avoids

Retries 01–03 are rejected and must not be used as source imagery.

Observed recurring failures included:

- oversized/bulky head tube and upper down-tube transition;
- generic aero-bike geometry drift;
- generated lookalike `VELOCITY` lettering;
- Vector Line starting too far rearward or descending too far;
- missing or oversized fork accent;
- product becoming a generic premium beauty shot rather than the approved Aero Vector.

Revision 4 addresses the root cause by preserving an already-approved Master instead of reconstructing the bicycle.

---

## Generation / edit instruction

> Edit the approved `aero-vector-front-3-4-master.png` itself. Do not generate a new bicycle. Create a tighter Frame Detail product crop from that exact approved image, preserving the bicycle geometry, branding, Vector Line, VECTOR identifier, fork shape, fork accent, materials and components exactly as they already appear. Reframe/zoom so the frame dominates approximately 75–85% of the composition, emphasizing the head-tube/front-frame transition, top tube, major down-tube length, seat-tube junction and enough surrounding mechanical context to confirm identity. Keep the complete tonal Velocity wordmark visible when physically possible and preserve it from the source pixels rather than recreating lettering. Preserve the existing extremely thin Vector Line and the small lime VECTOR near the seat tube. Keep the head tube unbranded. Only minimal crop, framing, neutral background extension and subtle exposure/contrast adjustment are allowed. No redesign, no new frame geometry, no regenerated logos, no new decals, no third-party branding and no campaign effects.

---

## Validation checklist

Approve only if all are true:

- [ ] source is the approved Front 3/4 Master PNG;
- [ ] result is recognizably a crop/detail of that exact image, not a newly generated bicycle;
- [ ] frame geometry is unchanged;
- [ ] head tube and upper down tube are unchanged;
- [ ] top tube geometry is unchanged;
- [ ] dropped-seat-stay relationship is unchanged where visible;
- [ ] official down-tube wordmark is preserved from the source and not regenerated;
- [ ] `VECTOR` remains in its approved small lime position;
- [ ] Vector Line is unchanged in path, length and thickness;
- [ ] visible fork accent is unchanged;
- [ ] head tube remains unbranded;
- [ ] Carbon Graphite matte/satin material remains unchanged;
- [ ] no third-party branding appears;
- [ ] no external cables or new mechanical elements appear;
- [ ] crop reads as technical/product documentation rather than a new beauty-shot design.

Any identity reconstruction or geometry drift is an automatic rejection.