# Landing prologue: one building, two drawings

**Why:** the landing split worked but told no story. Both sides now tell one: the same school, drawn by day (civil) and shipped by night (studio).

**Design**
- A school elevation sits in the band between the two content columns (42–65% of the width, which is where the seam travels). It is rendered twice, at the same position, once in each layer: `variant="drawing"` (ink lines, grid bubbles A–D, dimension line, ground hatching) on civil and `variant="wireframe"` (amber strokes, vertex nodes, code labels) on studio. Moving the seam x-rays the building between the two.
- Captions: "Elevation A · as drawn" and "school.tsx · as shipped".
- On load the strokes draw in (CSS `stroke-dashoffset`, `pathLength=1`, ease-out, staggered); the wireframe adds a slow scan line. Reduced motion: drawn and static.
- Headlines: civil uses AnimatedText `rise`, studio uses `scramble`.
- Phones / reduced motion keep the stacked layout; each block shows its own variant, static, below the copy.
- Decorative only: `aria-hidden`, `pointer-events: none`; reading order and links unchanged.

**Approaches considered:** a pointer-following compare slider (rejected: fights the existing hover seam and moves text); a scroll-driven intro (rejected: the landing is one screen, scroll would hijack it); the twin building on the existing seam (chosen: smallest change, uses the seam that is already there).
