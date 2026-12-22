# Avatar prompts

Prompts for making Midhun's illustrated avatar from his own photos, one per place it appears on the site.

## How to run them

- **Best tool for this job: Google Gemini (image editing) or ChatGPT (image generation).** Both keep a real person's face well when you upload photos of them, and both let you keep refining in the same chat. Midjourney makes beautiful art but is weaker at keeping a real person's likeness, so it is not the pick here.
- **Do prompt 0 first, in one chat.** It sets the style. Then run prompts 1–6 **in the same chat**, so every pose matches the first one.
- **Upload these photos with prompt 0:** the smiling one (pink tee), the looking-up one (white tee), and the full-length one at the blue doors. Skip the lying-down selfie.
- **If a face drifts**, reply: *"Keep the face exactly like the reference photos: same face shape, beard line, eyebrows, hair volume. Change nothing else."*
- **Save each result** as PNG, about 2048 × 2048, with the file name given under each prompt, into `src/assets/avatar/`. Claude will cut out the background and place them.
- **Check the tool's terms** allow use on your own portfolio site.

---

## 0. Character sheet (run first)

Save as: `sheet.png` (for reference only)

```
Using the uploaded photos of me as the only reference for my face and hair, create a character sheet of me as a flat vector illustration.

Keep my likeness exact: face shape and jaw, warm medium-brown skin, dark brown eyes, thick straight eyebrows, a full but neatly trimmed dark beard and moustache with a soft smile, voluminous wavy dark hair swept to one side with a short mullet at the back of the neck, a small silver nose stud, a small gold hoop earring, and a black cord necklace with a round white shell pendant and a small blue evil-eye bead.

Style: modern flat vector illustration, clean geometric shapes, no outlines or only very thin ones, 2–3 flat tones per area for shading, no gradients, no texture, no photorealism. Friendly and confident, not cartoonish or exaggerated.

Show: front view, three-quarter view, and side view, head and shoulders, wearing a plain white oversized t-shirt. Plain flat light grey background (#EDEDED), no shadows on the background, no text.
```

---

## 1. Landing badge (neutral)

Save as: `pose-neutral.png`. Used in the small round name badge on the landing page.

```
Same character and same style as the character sheet. Head and shoulders, three-quarter view facing slightly left, warm smile, plain white t-shirt with the shell pendant visible. Centred, head filling the top two thirds of a square image. Plain flat light grey background (#EDEDED), no shadows, no text.
```

---

## 2. Civil hero: engineer on site

Save as: `pose-civil.png`. Large circle beside the civil headline.

```
Same character and same style. Head and chest, three-quarter view. He wears a white construction hard hat with a small blue sticker on the front, a navy blue hi-vis vest with reflective silver stripes over a white t-shirt, and holds a rolled set of architectural drawings under one arm. Confident half smile. Keep the wavy hair visible below and behind the hard hat.

Colour palette limited to: navy #13203B, blueprint blue #2449B8, light blue #C9D3EF, paper white #FAF7F1, plus his natural skin and hair tones. Square image, plain flat light grey background (#EDEDED), no shadows, no text.
```

---

## 3. Civil handover: job done

Save as: `pose-handover.png`. For the "Handover" stage and the 404 page.

```
Same character and same style, same hard hat and navy hi-vis vest as the engineer pose. Waist up, facing the viewer, holding up a ring of keys in one hand with a friendly, proud smile, as if handing over a finished building. Same limited navy and blueprint-blue palette. Square image, plain flat light grey background (#EDEDED), no shadows, no text.
```

---

## 4. Studio hero: peeking over the laptop

Save as: `pose-studio.png`. Peeks over the terminal window on the studio page.

```
Same character and same style. Head and shoulders only, as if peeking over the top edge of a laptop screen: his chin sits just above the bottom edge of the image. He wears dark over-ear headphones around his neck, and his face is lit from below by a warm amber screen glow. Curious, playful half smile, eyes looking slightly down at the screen.

Colour palette limited to: near-black #0B0C0F, charcoal #1C1F26, amber #E9B44C, pale amber #F8E2AC, plus his natural skin and hair tones. Square image, plain flat light grey background (#EDEDED), no shadows, no text.
```

---

## 5. Studio founder: the idea moment

Save as: `pose-idea.png`. For the founder card ("Built by an engineer who works on site").

```
Same character and same style, same headphones and amber palette as the laptop pose. Head and shoulders, looking up and to the side, thoughtful, one hand touching his beard, as if an idea just arrived. A small, simple amber spark shape floats near his head. Square image, plain flat light grey background (#EDEDED), no shadows, no text.
```

---

## 6. Contact: wave hello

Save as: `pose-wave.png`. For the contact sections on both sides.

```
Same character and same style, wearing the plain white t-shirt and shell pendant, no hard hat and no headphones. Waist up, facing the viewer, waving with one hand raised, open and warm smile. Natural colours. Square image, plain flat light grey background (#EDEDED), no shadows, no text.
```
