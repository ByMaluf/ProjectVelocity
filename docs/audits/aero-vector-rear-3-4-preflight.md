# Preflight Audit — Velocity Aero Vector — Rear 3/4 Master

**Status:** Ready for generation only after all gates are satisfied  
**Date:** 2026-10-05

## Authoritative inputs

1. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
2. `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
3. `docs/vehicle-bibles/aero-vector.md`
4. `docs/prompts/aero-vector-rear-3-4-master.md`
5. `assets/brand/velocity-logo.svg`
6. `assets/brand/velocity-mark.svg`

## Mandatory generation mode

The Rear 3/4 asset must be generated as a **direct-reference transformation** using the approved Masters as visual inputs.

Text-only generation is invalid.

If the tool cannot receive the approved Masters as direct image references, generation must stop.

## Identity fingerprint to preserve

- low, long aero silhouette;
- slim near-horizontal top tube;
- deep aero down tube;
- dropped seat stays;
- aero seat tube close to rear wheel;
- integrated compact cockpit;
- 55 mm deep carbon rims;
- slick road tires;
- hydraulic disc brakes;
- electronic 2x12 drivetrain;
- front derailleur present;
- black drive-side pedal attached to crank;
- Carbon Graphite matte/satin finish;
- tonal official Velocity wordmark on down tube;
- small lime `VECTOR` near rear of top tube;
- approved Vector Line path from top tube through the front transition;
- one lime slash on fork;
- exactly one official Velocity Mark at the bottom of each rim;
- no head-tube logo;
- no lime on stays;
- no third-party branding.

## Camera gate

- rear three-quarter drive-side;
- approximately 20–25° toward rear from approved Side Profile;
- rear wheel moderately closer to camera;
- drivetrain remains visible;
- no ultra-wide distortion;
- complete bicycle remains in frame;
- camera change only, no product redesign.

## Automatic rejection

Reject if the result contains:

- different frame geometry;
- different seat-stay attachment;
- different cockpit/fork;
- changed rear-wheel clearance or seat-tube relationship;
- missing or altered drivetrain parts;
- missing pedal when drive side is visible;
- third-party branding;
- incorrect/generic Velocity wordmark;
- changed VECTOR placement;
- changed Vector Line;
- head-tube mark;
- lime on stays;
- duplicate/moved rim marks;
- extra text or graphics;
- duplicated/omitted components;
- any appearance of being a different bicycle.

## Gate before invoking image generation

- [ ] GitHub Rear 3/4 prompt fetched in the same working turn;
- [ ] Vehicle Bible checked in the same working turn;
- [ ] Side Profile Master available as direct visual input;
- [ ] Front 3/4 Master available as direct visual input;
- [ ] official logo and mark checked;
- [ ] drivetrain and pedal requirements explicit;
- [ ] generation will be treated as image transformation, not text-to-image;
- [ ] resulting image will be compared against both approved Masters before approval.