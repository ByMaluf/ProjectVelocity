# Prompt Master — Velocity Aero Vector — Cockpit Detail Master

**Status:** Ready for deterministic approved-source crop  
**Revision:** 2 — exact camera/pixel preservation after rejected retries 01–02  
**Depends on:** `docs/vehicle-bibles/aero-vector.md`  
**Required image base:** `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`  
**Validation references:**  
- `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`  
- `assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png`  
- `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`

---

## Strategy — Revision 2

The Cockpit Detail Master must preserve the approved Front 3/4 Master **pixel geometry and camera perspective exactly**.

Two retries established the failure mode:

1. Retry 01 rebuilt the cockpit and introduced a conventional separate stem/bar appearance, real third-party `ULTEGRA` branding, altered Vector Line behavior and an oversized fork accent.
2. Retry 02 used the approved source but still re-rendered enough of the image to introduce a subtle defect in the `VELOCITY` wordmark and a small camera/perspective shift relative to the Front 3/4 Master.

Therefore the preferred workflow is now:

> **Perform a deterministic crop / zoom from the approved Front 3/4 Master pixels. Do not generatively re-render the bicycle when a crop alone satisfies the Cockpit Detail objective.**

The Front 3/4 Master is authoritative for cockpit geometry, camera, lighting, controls, head-tube relationship and visible frame graphics.

---

## Objective

Create the sixth official Master Asset of the **Velocity Aero Vector**: a close technical/product-definition view of the already-approved integrated cockpit.

The image must document:

- one-piece integrated aero drop bar + stem architecture;
- low, compact cockpit profile;
- hood/drop relationship;
- bar tape and lever integration;
- complete absence of exposed cables/hoses;
- cockpit-to-head-tube integration;
- Carbon Graphite / black material treatment;
- brand-neutral controls with no third-party lettering.

This is not a campaign shot and not a new cockpit design.

---

## Mandatory source-image rule

Use this exact approved PNG as the source:

`assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`

Preserve the source pixels for all product areas retained by the crop.

Do not:

- move the virtual camera;
- change perspective;
- rotate the bicycle in 3D;
- redraw or regenerate cockpit components;
- regenerate the down-tube wordmark;
- regenerate the Vector Line;
- regenerate hood/lever text or surfaces;
- replace any component.

If a tighter crop can create the asset, use the crop rather than generative reconstruction.

---

## Preferred composition

Create a tight crop from the approved Front 3/4 view in which the cockpit is the dominant subject.

The crop should include:

- complete integrated center/stem section;
- both hoods/levers;
- enough of both drops to validate curvature and reach;
- headset/head-tube integration;
- a restrained amount of front-frame / Vector Line context;
- a restrained portion of fork/front wheel only for orientation.

The complete bicycle must not be visible.

Avoid including partial branding that would look accidental. If the down-tube wordmark cannot be shown completely and correctly, crop it out rather than re-rendering or repairing it.

---

## Cockpit geometry lock

Vehicle Bible requirements remain frozen:

- aero drop bar;
- cockpit one-piece / fully integrated;
- stem integrated into handlebar;
- low and clean profile;
- completely hidden routing;
- no external hose or cable;
- black / Carbon Graphite finish;
- geometry coherent with the approved aero frame.

Immediate rejection if the result creates:

- separate conventional stem + bar architecture;
- different handlebar width;
- different drop curvature/reach;
- altered hood/lever scale or position;
- gravel flare;
- clip-on aero extensions;
- flat-bar elements;
- duplicated or mechanically impossible controls.

---

## Hood / lever lock

Preserve the exact visible source forms.

- premium road hydraulic/electronic appearance;
- dark and brand-neutral;
- no `Shimano`, `SRAM`, `Campagnolo`, `Dura-Ace`, `Ultegra` or any other real brand/model text;
- no newly invented lettering;
- no decorative logos;
- no extra screens/buttons unless already present in the approved source.

Because Revision 2 is crop-first, the source pixels should already satisfy this gate without redrawing.

---

## Branding and graphic preservation

### Cockpit / head tube

- no Velocity wordmark on handlebar or stem;
- no Velocity Mark / `V` on cockpit or head tube;
- no lime cockpit graphic;
- no third-party branding.

### Frame graphics at crop edge

If visible:

- preserve the approved Vector Line pixels exactly;
- preserve head-tube Carbon Graphite treatment exactly;
- do not alter the fork accent;
- do not regenerate `VECTOR` or `VELOCITY`.

If a wordmark is only partially visible in an awkward way, choose a crop that excludes it rather than modifying the source.

---

## Material / studio preservation

Preserve source appearance exactly:

- Carbon Graphite / black;
- matte/satin dominant;
- restrained technical gloss;
- dark bar tape;
- dark neutral graphite studio;
- original source lighting direction and contrast;
- no rider, hands or props;
- no smoke, rain, motion blur or campaign effects.

No material reinterpretation is required for this Master.

---

## Allowed operations — Revision 2

Preferred:

- deterministic crop;
- exact pixel-preserving zoom/resample for delivery resolution;
- lossless or high-quality export.

Only if strictly necessary:

- neutral dark-background extension outside the product silhouette, without touching product pixels.

No generative product edit is required if the source crop already fulfills the composition.

---

## Forbidden operations

- fresh generation;
- generative re-render of the cockpit;
- virtual camera change;
- perspective correction that changes the approved camera;
- cockpit redesign;
- hood/lever replacement;
- wordmark repair by generated lettering;
- Vector Line redraw;
- head-tube geometry modification;
- adding logos/text;
- adding lime graphics;
- adding external cables;
- replacing source controls with generic components.

---

## Rejected retries

### Retry 01 — rejected

Reasons:

- conventional separate stem/bar appearance;
- `ULTEGRA` third-party branding;
- cockpit geometry drift;
- altered Vector Line;
- oversized fork accent.

### Retry 02 — rejected

The overall identity was substantially better, but still not Master-safe because:

- the down-tube `VELOCITY` wordmark showed a subtle generated defect;
- the camera/perspective no longer matched the approved Front 3/4 source exactly.

These failures prove that even a small generative redraw is unnecessary and undesirable for this asset.

---

## Production instruction

> Use the approved `aero-vector-front-3-4-master.png` as the exact source image. Create the Cockpit Detail Master as a deterministic crop/zoom of that source, without generatively re-rendering any bicycle pixels. Preserve the original camera perspective exactly. Center the crop on the integrated one-piece aero cockpit, keeping both hoods/levers, enough of both drops, the center/stem section and head-tube integration readable. Retain only restrained front-frame/fork/wheel context. Do not redraw the wordmark, Vector Line, fork accent, cockpit, hoods, levers or frame. If partial down-tube branding would be awkward, crop it out. Preserve the original dark studio and source lighting. The result must be literally identifiable as a closer crop of the approved Front 3/4 Master.

---

## Validation checklist

Approve only if all are true:

- [ ] exact source is the approved Front 3/4 Master;
- [ ] camera perspective is unchanged;
- [ ] retained product pixels are unchanged;
- [ ] unmistakably the same one-piece cockpit;
- [ ] integrated stem/bar geometry unchanged;
- [ ] handlebar width and drop shape unchanged;
- [ ] both hoods/levers unchanged and mechanically plausible;
- [ ] bar tape preserved;
- [ ] no exposed cables/hoses;
- [ ] head tube unchanged and unbranded;
- [ ] no third-party lettering/logos;
- [ ] no newly generated Velocity branding;
- [ ] Vector Line / fork accent remain source-identical where visible;
- [ ] no partial defective wordmark appears;
- [ ] crop is cockpit-dominant and reads as technical product documentation;
- [ ] no generative reconstruction artifacts exist.

Any camera drift, typography defect or cockpit reconstruction requires rejection.