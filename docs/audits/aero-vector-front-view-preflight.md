# Preflight Audit — Velocity Aero Vector — Front View Master

**Status:** Ready for generation only after all gates are satisfied  
**Date:** 2026-10-05

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
2. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
3. `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png`
4. `docs/vehicle-bibles/aero-vector.md`
5. `docs/prompts/aero-vector-front-view-master.md`
6. `assets/brand/velocity-logo.svg`
7. `assets/brand/velocity-mark.svg`

## Mandatory generation mode

The Front View asset must be generated as a **direct-reference transformation** using the approved Master images.

Text-only generation is invalid.

If the tool cannot use the approved Masters as direct visual references, generation must stop.

## Identity fingerprint to preserve

- same physical Aero Vector;
- Carbon Graphite matte/satin finish;
- compact integrated aero cockpit;
- aero fork geometry matching Front 3/4;
- no exposed cables;
- 700c deep carbon wheel approximately 55 mm;
- slick road tire;
- hydraulic disc brakes;
- no head-tube logo;
- no third-party branding;
- no lime on stays;
- side branding remains physically located on side surfaces and must not be relocated just to make it visible.

## Front-view camera gate

- perfectly or nearly perfectly straight-on front view;
- yaw approximately `0°`;
- steering straight;
- front wheel centered on bicycle centerline;
- rear wheel aligned directly behind front wheel;
- no three-quarter drift;
- no ultra-wide distortion;
- complete bicycle visible;
- neutral catalog-style perspective.

## Front-specific geometry gate

Validate against the approved Front 3/4 Master:

- cockpit width and drop-bar geometry;
- fork-blade spacing and profile;
- head-tube/front-frame volume;
- front rim/tire frontal width;
- centerline alignment;
- hidden cable routing.

## Branding gate

- do not invent a head-tube Velocity Mark;
- do not add a frontal wordmark;
- do not move the down-tube wordmark toward the camera;
- do not move `VECTOR` toward the camera;
- do not add extra V marks;
- preserve only graphics naturally visible from the approved physical locations;
- preserve the single fork lime slash only if physically visible from this angle.

## Automatic rejection

Reject if the result contains:

- different cockpit shape or width;
- changed fork geometry;
- changed front-frame proportions;
- offset or duplicated wheels;
- gravel/off-road tire;
- rim brake;
- exposed cables;
- head-tube logo/mark;
- branding moved to front-facing surfaces;
- extra lime accents;
- lime on stays;
- third-party branding;
- duplicated/omitted/deformed components;
- a view that reads as Front 3/4 instead of true Front View;
- any appearance of being a different bicycle.

## Gate before invoking image generation

- [ ] GitHub Front View prompt fetched in the same working turn;
- [ ] Vehicle Bible checked in the same working turn;
- [ ] Side Profile Master is available as direct visual reference;
- [ ] Front 3/4 Master is available as direct visual reference;
- [ ] Rear 3/4 Master is available as direct visual reference;
- [ ] official logo and mark files checked;
- [ ] task is treated as transformation of the approved bicycle, not text-to-image redesign;
- [ ] camera is specified as straight-on frontal;
- [ ] no head-tube mark will be introduced;
- [ ] resulting image will be compared against the approved Masters before approval.