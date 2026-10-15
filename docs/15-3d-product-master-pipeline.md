# 15 — 3D Product Master Pipeline

## Status

**Official production direction for unfinished Velocity product lines.**

This document supersedes the image-generation-first workflow for future structural Masters. The already completed Aero Vector Master set remains valid as a legacy approved set and does not need to be rebuilt immediately.

## Why the workflow changed

The image-generation workflow proved too unstable for a product catalog that requires the same bicycle to remain physically identical across many views.

Repeated failures occurred in:

- exact frame/component continuity;
- exact official logo reproduction;
- wheel marks and model graphics;
- drivetrain/brake/suspension continuity;
- camera-to-camera product consistency;
- local corrections causing unrelated geometry drift.

The project therefore moves the source of product truth from generated pixels to a reusable 3D product scene.

> **One bicycle model is built once. Cameras, lights and environments change; the product does not.**

## Core architecture

```text
Vehicle Bible
    ↓
3D Product Master
    ↓
Materials + Components + Official Branding
    ↓
Model-specific Studio Scene
    ↓
Camera Presets
    ↓
Master Renders
    ↓
Web / Product Assets
    ↓
AI Campaign / Editorial Assets when useful
```

## Source-of-truth hierarchy

For unfinished product lines, the authority order becomes:

1. Vehicle Bible;
2. official brand SVG assets;
3. approved 3D Product Master scene;
4. model-specific studio scene;
5. approved camera presets;
6. exported Master renders;
7. campaign/editorial derivatives.

A rendered image may not silently redefine the 3D Product Master.

## Blender

Blender is the reference DCC tool for the first implementation because it supports:

- editable polygonal product modeling;
- PBR materials;
- UV mapping and decals;
- Cycles and Eevee rendering;
- reusable cameras;
- reusable lights/studios;
- Python automation;
- FBX/OBJ/glTF exchange when needed.

The project is not required to model every bicycle from an empty scene. A legally usable 3D base may be acquired and adapted when this is more efficient.

## 3D base acquisition rule

A third-party base model may be used only when:

- its license permits the intended portfolio/rendering use;
- editable source geometry is available, preferably `.blend`;
- frame and major components are separable enough to customize;
- no third-party logo is required to remain;
- the base is structurally close enough to the target category that adaptation is cheaper than rebuilding;
- the final Velocity product identity is driven by the Vehicle Bible, not by the donor brand.

The original asset license/source must be documented.

## Product Master definition

A 3D Product Master is the approved Blender product scene/collection containing the bicycle itself, including:

- frame and rear triangle;
- fork/shock/linkage when applicable;
- cockpit;
- saddle/seatpost/dropper;
- wheels and tires;
- brakes;
- drivetrain;
- pedals;
- routing/cables;
- protection parts;
- final product materials;
- official Velocity branding;
- model-specific graphic signature.

The Product Master does **not** depend on one specific camera or environment.

## Branding rule

Official branding is applied as vector-derived decal/texture geometry from:

- `assets/brand/velocity-logo.svg`;
- `assets/brand/velocity-mark.svg`.

Do not redraw the wordmark manually and do not use image generation to approximate it.

Model names and model-specific signature graphics must likewise become deterministic texture/decal assets whenever practical.

## Studio scenes

Each product line may have its own studio identity while remaining inside the Velocity photography family.

Examples:

- Aero: sleek, precise, low-reflection technical studio;
- Trail: darker, mineral, structural studio;
- Urban: architectural/clean urban-product studio;
- E-Line: technological/electric-product studio.

Studio differences come from environment, material surface, lighting and composition — not from changing the bicycle.

## Camera preset set

The standard structural camera set remains:

1. Side Profile;
2. Front 3/4;
3. Rear 3/4;
4. Front View;
5. Frame Detail;
6. Cockpit Detail;
7. Wheel / Brake Detail;
8. Drivetrain Detail.

These are saved camera presets against the same approved 3D Product Master.

If an asset can be obtained from a crop of a higher-resolution render without losing required information, derivation is allowed.

## Render policy

Initial target:

- Blender Cycles for final documentation/product Masters;
- transparent-background export may be generated in addition to studio renders when useful for the website;
- sufficient source resolution to support responsive crops and detail views;
- color management must remain consistent within a product line.

Exact render settings are frozen only after the first 3D Product Master pilot is approved.

## AI role after migration

AI image generation remains useful, but no longer defines the physical product.

Preferred AI use:

- campaign/editorial scenes;
- lifestyle compositions;
- terrain/action storytelling;
- concept exploration;
- atmospheric backgrounds;
- secondary marketing compositions where small non-structural variation is acceptable.

When an AI campaign contains a Velocity bicycle, the approved 3D renders/reference pack should be used as the strongest available product reference.

## Legacy Aero Vector

The existing Aero Vector 8/8 Master Asset set remains officially approved.

It is not mandatory to rebuild Aero Vector in 3D before continuing the portfolio. A future 3D Vector may be created if interactive 3D, animation, new camera views or stronger cross-model consistency justify the work.

## Migration order

1. Trail Rift — first 3D pilot;
2. Urban Flow;
3. E-Line Pulse;
4. Aero Vector only if later required.

The Trail Rift is the pilot because its image-generation workflow exposed the scalability problem and its Vehicle Bible is already sufficiently detailed to drive a 3D adaptation.

## Acceptance gate for the pilot

Do not produce the full eight-view Rift set until one Blender Product Master passes:

- category/silhouette match;
- frame architecture match;
- suspension architecture match;
- drivetrain/brake/cockpit identity match;
- materials match;
- official brand geometry match;
- Rift model graphics match;
- studio direction match;
- Side Profile camera test match.

After this gate, the remaining structural views should become camera/render work instead of bicycle re-generation work.
