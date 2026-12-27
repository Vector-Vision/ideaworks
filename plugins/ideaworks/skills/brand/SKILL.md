---
name: brand
description: "Create an original logo, app icon and banner (SVG and PNG) for a backlog project, with an independent design review. Triggers: 'make a logo', 'I need an icon and a banner', 'design the brand', 'udělej logo', 'navrhni brand'."
---

# Logo, icon and banner

Only for a **standalone app** (a module uses its host's brand), and only **after the name is chosen**.
Technical procedure: `references/technique.md`.

1. **Concept.** Connect the metaphor of the name with what the app does. Record the direction and palette in `04-design.md`.
2. **Mark.** Original SVG, with no third-party brands or characters. Render at **512 / 64 / 32 / 16 px** and look at it.
3. **Variants.** When unsure, make 3-5 variants in a grid and compare them large and small.
4. **Unwanted resemblances.** Known logos and emoji, **letters**, **faces** (two dots side by side read as eyes), symbols.
5. **Logo.** Mark and wordmark, text converted to outlines, light and dark version. Use a font whose licence allows it and which has the characters needed.
6. **Banner 1280x640.** Logo, name, claim, subtle motif; about 40 px safe zone.
7. **Independent review.** Run the `brand-designer` role (see `../idea-backlog/references/running-roles.md`) with the paths to previews and SVG. Apply P1 and P2, justify any deviation, then run a **second round**.
8. **Detail levels.** Full mark from 48 px, simplified at 24-32 px, silhouette only up to 16 px.
9. **Exports** to `brand/`: `mark.svg`, `mark-32.svg`, `mark-16.svg`, `icon.svg`, `icon-32.svg`, `icon-16.svg`, PNG icons 1024/512/256/192/32/16, `favicon.ico`, `logo.svg/.png`, `logo-dark.svg/.png`, `banner.svg`, `banner-1280x640.png`, `brand-overview.png`, `BRAND.md`.
10. **Show the user** `brand-overview.png`, then update the project card (status 🎨 Design), `04-design.md`, the build prompt and `notes.md`.

`BRAND.md` contains: concept, file table, detail levels, colours (hex), typography and font licence, usage rules, resemblance risks from the review, rejected variants.

If a rendering tool is missing, ask before installing it. Without one, deliver the SVG files and say that PNG previews were not checked.
