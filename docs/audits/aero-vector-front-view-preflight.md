# Preflight Audit — Velocity Aero Vector — Front View Master

**Status:** Completed / Official Master approved and committed  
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
- side branding remains physically located on side surfaces;
- Vector Line remains coherent on both frame sides;
- fork lime treatment is bilateral: one small slash on the outer face of each fork blade.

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

## Branding and graphic gate

- do not invent a head-tube Velocity Mark;
- do not add a frontal wordmark;
- do not move the down-tube wordmark toward the camera;
- do not move `VECTOR` toward the camera;
- do not add extra V marks;
- preserve only graphics naturally visible from approved physical locations;
- preserve bilateral visibility of the Vector Line/front-transition treatment when both sides are exposed;
- preserve one small Velocity Lime slash on each visible outer fork face;
- do not interpret the bilateral fork treatment as permission for extra lime accents elsewhere.

## Bilateral fork accent clarification — v1.2

The fork accent is a bilateral physical treatment:

- one slash on the outer face of the left fork blade;
- one corresponding slash on the outer face of the right fork blade;
- Side Profile and 3/4 views may show only one because of perspective or occlusion;
- centered Front View may show both simultaneously;
- both must remain small, symmetric/coherent and subordinate to the Vector Line;
- no logo, V or lettering belongs on the fork or head tube.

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
- missing or inconsistent fork slashes when both outer fork faces are visible;
- extra lime accents beyond the approved bilateral fork treatment, Vector Line and `VECTOR`;
- lime on stays;
- third-party branding;
- duplicated/omitted/deformed components;
- a view that reads as Front 3/4 instead of true Front View;
- any appearance of being a different bicycle.

## Final review result

The approved Front View passed the v1.2 validation because:

- the camera is centered and frontal;
- the cockpit and fork remain consistent;
- the head tube is plain Carbon Graphite;
- no third-party branding is present;
- the front-transition Vector Line reads coherently on both sides;
- both fork slashes are visible as the bilateral physical treatment;
- no lime is present on the stays;
- wheel alignment and overall product identity remain consistent.

## Official repository source

`assets/bikes/aero/vector/master/aero-vector-front-view-master.png`

Blob SHA at approval:

`743a078d01d31e55da846cd0cc00f565b49f094c`

The Front View is therefore closed as the **fourth official Aero Vector Master Asset**.

Next gated asset:

`docs/prompts/aero-vector-frame-detail-master.md`

Preflight:

`docs/audits/aero-vector-frame-detail-preflight.md`