# Branding Placement Spec — Velocity Trail Rift — Side Profile

**Status:** VELOCITY placement iteration 02 prepared / pending user validation  
**Date:** 2026-10-14  
**Base image:** approved Trail Rift physical Side Profile base, `1536 × 1024`  
**Workflow:** frozen physical base → one branding element at a time

## Principle

The physical bicycle is frozen. No frame, suspension, drivetrain, wheels, camera, lighting or studio geometry may be regenerated because of a branding issue.

Branding is validated sequentially:

1. VELOCITY wordmark;
2. RIFT label;
3. Rift Fracture;
4. front/rear Velocity wheel marks.

Do not advance to the next element until the current one is accepted.

## Geometry authority

`assets/brand/velocity-logo.svg`

Only the custom letter geometry from the official SVG is used for the tonal down-tube application. No typed replacement and no generative reconstruction are allowed.

## Iteration 01 — rejected

The first deterministic placement was rejected on visual review.

Observed failures:

- wordmark was oversized relative to the usable down-tube face;
- placement extended too much across the tube and felt visually vertical/heavy;
- the flat-opacity overlay read as a 2D decal rather than a finish integrated into the frame surface;
- contrast/scale made the wordmark dominate the bicycle instead of behaving as restrained tonal branding.

The first transform must not be reused.

## Iteration 02 — current candidate

### Placement

The new candidate deliberately reduces scale and recenters the mark inside the usable down-tube face.

On the approved `1536 × 1024` base:

- optical center: approximately `(838, 456)`;
- source wordmark width before rotation: approximately `265 px`;
- official aspect ratio preserved;
- visual tube-axis rotation: approximately `49.5°`;
- `V` remains toward the bottom-bracket side;
- `Y` remains toward the head-tube side;
- the complete mark remains inside the down-tube surface with significantly more margin than iteration 01.

### Material treatment

Iteration 02 does not use a flat graphite sticker.

Instead, the official letter mask modifies the existing frame pixels so the original frame lighting and surface texture remain visible through the mark:

- tonal graphite / near-black treatment;
- restrained darkening of the existing Carbon Graphite surface;
- underlying frame highlight and texture preserved;
- very subtle clear-coat/specular lift only;
- no white or lime wordmark color;
- no glow, outline or drop shadow.

The intended result is **graphite gloss branding integrated into matte Carbon Graphite**, not text placed over the photograph.

## Validation criteria

Approve VELOCITY only if:

- exact official custom letter geometry is preserved;
- wordmark follows the physical down-tube axis;
- scale is subordinate to the bicycle rather than dominant;
- complete mark remains inside the usable tube face;
- treatment reads as part of the frame material;
- original tube lighting/texture remains visible;
- no letter appears independently stretched, cropped or distorted;
- no other bicycle element has changed.

## Pending elements

Still intentionally absent until VELOCITY is accepted:

- `RIFT` top-tube label;
- Rift Fracture;
- front wheel Velocity Mark;
- rear wheel Velocity Mark.

Their coordinates/transforms will be documented only after the VELOCITY placement is approved.
