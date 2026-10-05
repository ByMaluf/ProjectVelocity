# Prompt Master — Velocity Aero Vector — Front 3/4 Master

**Status:** Ready for direct-reference generation  
**Revision:** 3 — strict visual reference lock  
**Depends on:** `docs/vehicle-bibles/aero-vector.md`  
**Primary visual reference:** `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`  
**Optimized derivative:** `assets/bikes/aero/vector/master/aero-vector-side-profile-master.webp`  
**Official wordmark:** `assets/brand/velocity-logo.svg`  
**Official standalone mark:** `assets/brand/velocity-mark.svg`

---

## Non-negotiable generation mode

The approved PNG Side Profile Master must be supplied to the image model as a **direct image reference / image-to-image input**.

Do **not** generate this asset from text alone.

Do **not** treat the Side Profile Master as loose inspiration.

The task is to render the **same physical bicycle from another camera angle**, not to design another bicycle in the same style.

If the generation tool cannot receive the approved PNG as a direct visual input, do not generate the asset.

---

## Objective

Create the second official master asset of the Velocity Aero Vector: a controlled **Front 3/4 drive-side view** of the exact bicycle shown in the approved Side Profile Master.

The only intended structural change is camera viewpoint.

Do not redesign, restyle, reinterpret, simplify, embellish, or substitute any visible product feature.

---

## Source of truth

The generation must obey, in this order:

1. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png` — exact visual identity of the approved physical product;
2. `docs/vehicle-bibles/aero-vector.md` — product specification and invariants;
3. `assets/brand/velocity-logo.svg` — official wordmark geometry;
4. `assets/brand/velocity-mark.svg` — official standalone mark geometry.

For any visible product detail already resolved in the approved PNG, the PNG is authoritative.

---

## Exact visible identity taken from the approved master

The following features are directly visible in the approved source image and must remain the same product:

### Frame

- low, long aero road-bike silhouette;
- near-horizontal top tube;
- deep aerodynamic down tube;
- short integrated head-tube region;
- aero seat tube close to the rear wheel;
- dropped seat stays attaching low on the seat-tube area;
- compact dark chain stays;
- monocoque carbon appearance with smooth joints;
- no exposed cables;
- no suspension;
- no frame openings or decorative cut-outs beyond what exists in the source.

### Cockpit

- one-piece integrated aero drop-bar cockpit;
- same stem length and visual proportions as the source;
- no external cables or hoses;
- no new cockpit logos or graphics.

### Wheels and tires

- 700c road wheels;
- deep carbon rims, approximately 55 mm;
- slick black road tires around 28 mm visual width;
- black hubs and spokes;
- exactly **one small Velocity Mark per wheel**, positioned low on the rim in the approved source;
- no extra rim logos;
- no tire lettering;
- no duplicated Velocity Marks.

### Drivetrain and pedal

- electronic road 2x12 layout;
- two front chainrings;
- road cassette;
- rear derailleur;
- chain routing consistent with the approved source;
- crankset dark and brand-neutral;
- **drive-side road pedal is mandatory and must remain visibly attached to the crank**, matching the source;
- do not omit the pedal;
- do not add Shimano, SRAM, Campagnolo, Ultegra, Dura-Ace or any other third-party branding.

### Brakes

- hydraulic disc brakes;
- realistic rotors and calipers;
- no rim brakes.

### Finish

- Carbon Graphite, nearly black;
- matte/satin dominant finish;
- subtle graphite-gloss tonal variation;
- restrained carbon texture;
- no metallic paint, chrome, colored frame panels, or excessive gloss.

---

## Exact branding and graphics lock

The approved Side Profile Master contains a restrained branding system. Preserve it exactly.

### Down-tube wordmark

- one complete Velocity wordmark on the down tube;
- tonal near-black / graphite-gloss treatment;
- low contrast against the Carbon Graphite frame;
- same physical scale and placement as the approved source;
- no second wordmark anywhere else;
- do not replace it with generic text;
- do not alter its geometry;
- do not create extra graphic shapes around it.

### VECTOR marking

- small `VECTOR` marking on the top tube, near the seat-tube side;
- Velocity Lime;
- same scale and restrained placement as the approved source;
- no additional model text.

### Vector Line

The approved source has one specific lime signature line:

- begins along the forward half of the upper/top-tube region;
- continues toward the head-tube junction;
- curves around the front frame transition;
- descends only a short distance along the upper down-tube region;
- thin and clean;
- no glow;
- no arrowhead;
- no extra lime stripe on chain stays or seat stays;
- do not extend the line through the whole frame.

### Fork accent

- exactly one small lime slash on the fork blade;
- no Velocity Mark on the fork;
- no head-tube logo;
- no additional lime details on the fork.

### Forbidden graphics

Do not add:

- head-tube Velocity Mark;
- lime V on the frame;
- lime graphics on seat stays;
- lime graphics on chain stays;
- multiple wheel marks;
- large rim decals;
- extra text;
- third-party logos.

---

## Camera — Front 3/4

Use a conservative front three-quarter drive-side angle that minimizes invention and keeps the approved product highly recognizable.

- rotate the camera approximately **25° to 30° away from the approved drive-side profile toward the front**;
- front wheel is slightly closer to camera than rear wheel;
- drivetrain remains clearly visible;
- handlebar and front wheel remain almost aligned with the frame;
- steering angle neutral or minimal;
- camera height around the center of the frame;
- no ultra-wide lens;
- no exaggerated perspective;
- no dramatic low-angle hero shot;
- entire bicycle visible with comfortable margins;
- no cropping of wheels, saddle, handlebar, crank or pedal.

The geometry must read as the approved Side Profile Master rotated in space.

---

## Studio and lighting

Match the approved catalog-style environment:

- neutral dark graphite studio;
- subtle floor;
- natural contact shadow;
- controlled premium product lighting;
- enough edge light to reveal the 3D volume of the approved frame;
- no outdoor scene;
- no rider;
- no props;
- no smoke;
- no rain;
- no environmental neon;
- no motion blur.

---

## Mechanical and identity rejection rules

Reject the result immediately if any of the following occurs:

- frame silhouette or tube proportions differ materially from the approved PNG;
- seat-stay attachment changes;
- fork profile changes;
- cockpit geometry changes;
- pedal is missing;
- crank/drivetrain layout is changed;
- third-party branding appears;
- external cables appear;
- wheel depth changes;
- tire category changes;
- extra lime accents appear;
- head-tube mark appears;
- wheel marks are duplicated;
- Velocity wordmark is replaced by approximate typography;
- VECTOR placement changes substantially;
- Vector Line is moved, extended or redesigned;
- extra frame graphics appear;
- any component is duplicated or mechanically impossible;
- the result looks like a different bicycle model.

---

## Generation instruction

> Using the approved `aero-vector-side-profile-master.png` as a DIRECT image reference, render the exact same physical Velocity Aero Vector from a restrained front three-quarter drive-side camera angle, approximately 25–30 degrees toward the front from the approved side profile. Preserve the exact frame silhouette, tube proportions, dropped seat stays, fork profile, integrated cockpit, 55 mm deep wheels, slick road tires, 2x12 drivetrain, disc brakes, visible drive-side pedal, Carbon Graphite finish, restrained lime Vector Line, small lime VECTOR marking, one lime fork slash, one small Velocity Mark low on each rim, and the single tonal official Velocity wordmark on the down tube. Do not redesign any part of the bicycle. Do not add head-tube marks, extra lime graphics, extra wheel logos, text, third-party branding, or decorative details. The result must look like a second catalog photograph of the exact bicycle in the approved source image, with only the camera viewpoint changed.

---

## Validation checklist

Approve only if all are true:

- [ ] unmistakably the same physical bicycle as the approved Side Profile Master;
- [ ] frame geometry and proportions match;
- [ ] dropped seat stays match;
- [ ] cockpit matches;
- [ ] fork matches;
- [ ] 55 mm wheel character is preserved;
- [ ] drivetrain remains 2x12;
- [ ] drive-side pedal is present and attached;
- [ ] disc brakes are mechanically plausible;
- [ ] no third-party branding exists;
- [ ] no exposed cables exist;
- [ ] down-tube wordmark is the only complete Velocity wordmark;
- [ ] VECTOR remains small and lime on the top tube;
- [ ] Vector Line follows the approved physical placement;
- [ ] only one small lime slash exists on the fork;
- [ ] exactly one small Velocity Mark appears on each rim;
- [ ] no head-tube logo or extra V marks exist;
- [ ] no extra lime graphics exist on stays or other components;
- [ ] entire bicycle is visible;
- [ ] no component is duplicated, omitted or deformed;
- [ ] studio treatment remains neutral and product-focused.

Any failure requires rejection and regeneration before the asset can become a Master.