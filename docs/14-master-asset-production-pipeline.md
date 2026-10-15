# 14 — Master Asset Production Pipeline

> **Status: Legacy / fallback workflow.**  
> For unfinished product lines, the official structural-Master workflow is now `docs/15-3d-product-master-pipeline.md`. This document remains valid as a fallback for local image/compositing work and as historical documentation of the workflow used before the 3D migration. The already-approved Aero Vector Master set remains valid.

## Objective

Define a scalable production workflow for all Velocity bicycle Master Assets without spending many full regenerations fixing branding, decals or small local defects.

The pipeline separates three concerns:

1. **physical product generation**;
2. **deterministic graphic/brand application**;
3. **derivation of secondary/detail assets from approved Masters whenever technically valid**.

The goal is consistency, not maximum regeneration count.

## Core rule

> **Do not regenerate a whole bicycle to fix a logo, decal, wheel mark or other local graphic problem.**

A generation pass is responsible for product geometry, components, materials, camera and studio. Official branding and model graphics are separate controlled layers.

## Phase A — Physical Base

Generate the bicycle with:

- no VELOCITY wordmark;
- no Velocity wheel marks;
- no model-name lettering when exact typography is not guaranteed;
- no model-specific graphic accent when it can be applied deterministically later;
- no third-party component branding;
- no decorative text or numbers.

The base must prioritize:

- silhouette;
- frame architecture;
- suspension;
- drivetrain;
- cockpit;
- saddle/dropper;
- brakes;
- wheels/tires;
- component proportions;
- cable/routing plausibility;
- materials;
- camera;
- studio.

### Physical-base approval threshold

A physical base should be promoted once the product is structurally convincing and free of Master-critical mechanical drift. Do not reject an otherwise correct base because official branding is absent; branding is intentionally absent at this stage.

## Phase B — Deterministic Product Graphics

After the physical base is approved, apply graphic identity separately.

This includes, depending on model:

- `velocity-logo.svg`;
- `velocity-mark.svg`;
- model name;
- model-specific signature graphic;
- other frozen decals explicitly defined by the Vehicle Bible.

The geometry of official brand SVGs must never be redrawn by the image generator.

For the Trail Rift, Phase B includes:

- official VELOCITY wordmark on down tube;
- one official Velocity Mark per wheel;
- RIFT model label;
- Rift Fracture.

## Phase C — Local Correction

If the approved physical base has a local defect that does not alter the product architecture, correct only the affected region.

Examples:

- small cable artifact;
- malformed pedal edge;
- one stray decal;
- tiny background artifact;
- local material inconsistency.

Do not regenerate the entire bicycle for a local defect unless the correction cannot be isolated without degrading adjacent geometry.

## Phase D — Reference Pack Freeze

Once Side Profile is approved and branded, it becomes the primary visual anchor for the remaining structural Masters.

The reference pack for a model should contain:

- Vehicle Bible;
- approved Side Profile Master;
- official brand SVGs;
- model-specific graphics;
- photography/studio direction;
- subsequent approved Masters as they are added.

Every new view must preserve the same physical bicycle.

## Phase E — Asset Derivation Before Generation

Before generating a new asset, decide whether it actually requires a new camera/view.

### Derive from approved Master when valid

Use crop/recomposition when the requested asset does not require unseen geometry.

Typical candidates:

- frame surface detail;
- selected wheel/brake detail;
- selected drivetrain close-up;
- editorial crops;
- card/product-list crops;
- some social/media crops.

### Generate a new view only when necessary

New generation remains appropriate for:

- front 3/4;
- rear 3/4;
- front view;
- cockpit perspectives not present in existing Masters;
- hidden-side mechanical details;
- hero/campaign scenes requiring new composition.

## Attempt Budget

For any structural Master:

- target: 1–3 full-generation attempts;
- after a physically strong candidate exists, switch to local correction/compositing;
- do not continue full regeneration solely to fix branding or tiny graphic defects;
- if three full attempts fail for the same systemic reason, change the production method rather than repeating the same prompt strategy.

## Branding and model-graphic policy

Official branding is deterministic by default.

Model graphics should also become deterministic whenever they repeatedly drift generatively.

For all future bicycle models:

- design/freeze the model graphic system once;
- keep a reusable vector or documented geometric specification;
- apply it after physical generation whenever practical.

## Quality gates

A Master final must pass four independent gates:

1. **Physical:** correct bicycle architecture and components.
2. **Visual:** correct materials, camera and studio.
3. **Brand:** official brand geometry and correct application.
4. **Model identity:** model-specific graphics/details match the Vehicle Bible.

Failure of one gate should trigger work on that gate, not automatic regeneration of the entire image.

## Scalability rule

This workflow was created to prevent the production of 32+ structural Masters from becoming a sequence of repeated full-image retries.

The Trail Rift pilot demonstrated that, even with these controls, pixel-generation remains insufficiently deterministic for the desired catalog consistency. Therefore the structural source of truth for unfinished lines has moved to the 3D Product Master workflow in `docs/15-3d-product-master-pipeline.md`.
