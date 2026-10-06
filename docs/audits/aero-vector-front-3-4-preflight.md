# Preflight Audit — Velocity Aero Vector — Front 3/4 Master

**Status:** Generation blocked until preflight is satisfied  
**Date:** 2026-10-05  
**Purpose:** Prevent another text-only reinterpretation of the approved Aero Vector.

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png` — official visual source of truth.
2. `docs/master-assets/aero-vector-side-profile-master.md` — official master registration.
3. `docs/vehicle-bibles/aero-vector.md` — product specification and frozen invariants.
4. `docs/prompts/aero-vector-front-3-4-master.md` — Front 3/4 generation contract.
5. `assets/brand/velocity-logo.svg` — official Velocity wordmark geometry.
6. `assets/brand/velocity-mark.svg` — official standalone mark geometry.

## Mandatory generation mode

The Front 3/4 asset is **invalid** if generated from text alone.

The approved Side Profile Master PNG must be supplied to the image model as a **direct image input / transformation reference**. The operation is conceptually: same object, new camera angle.

If the tool cannot use the approved PNG directly, generation must stop.

## Visual fingerprint audited against the approved master

- low, long aero silhouette;
- slim, nearly horizontal top tube;
- deep aero down tube;
- dropped seat stays;
- compact integrated aero cockpit;
- no visible external cables;
- 700c deep carbon rims, approximately 55 mm;
- slick black road tires;
- hydraulic disc brakes;
- electronic 2x12 drivetrain;
- front derailleur present;
- black drive-side pedal visibly attached to the forward/right crank position;
- Carbon Graphite matte/satin body with restrained graphite highlights;
- tonal full Velocity wordmark on the down tube;
- small lime `VECTOR` on the rear half of the top tube;
- one lime Vector Line running forward on the top tube, bending around the head-tube/front-frame transition, then descending only a short distance;
- exactly one small lime slash on the visible fork blade;
- exactly one official Velocity Mark at the bottom of each rim, around 6 o'clock;
- no head-tube logo;
- no lime graphics on seat stays or chain stays;
- no third-party branding.

## Critical documentation conflict discovered

`docs/vehicle-bibles/aero-vector.md` v1.0 still describes the Vector Line as beginning at the head tube/down tube junction and continuing for approximately 70% of the down tube.

That description does **not** match the already approved Side Profile Master.

For the approved product, the PNG is authoritative for this already-resolved visible detail. The Vehicle Bible should be deliberately versioned to `v1.1` to align its Vector Line description with the approved master before the Front 3/4 is finalized.

## Front 3/4 camera constraint

- front three-quarter drive-side;
- conservative rotation, about 20–25 degrees toward the front from the approved side profile;
- standard product-photography perspective;
- no ultra-wide distortion;
- drivetrain and pedal remain visible;
- complete bike remains inside frame;
- camera change only: no product redesign.

## Automatic rejection checklist

Reject immediately if any of the following occurs:

- different frame geometry or tube proportions;
- different seat-stay attachment;
- different fork or cockpit;
- missing pedal;
- altered 2x12 drivetrain;
- third-party component branding;
- generic or incorrect Velocity wordmark;
- moved or redesigned `VECTOR` marking;
- redesigned/extended Vector Line;
- head-tube V/Velocity mark;
- extra lime graphics;
- duplicated or moved rim marks;
- omitted/duplicated mechanical components;
- bicycle looks like a related design rather than the exact approved product.

## Gate before next generation

Before invoking image generation, verify all of the following:

- [ ] GitHub prompt has been fetched in the same working turn;
- [ ] approved Side Profile PNG is present as a direct visual input in the conversation/tool context;
- [ ] task is treated as an image transformation, not text-to-image creation;
- [ ] official wordmark and mark files have been checked;
- [ ] pedal requirement is explicit;
- [ ] no source conflict is silently resolved against the approved PNG;
- [ ] resulting image will be compared against this checklist before it can be proposed as a Master Asset.
