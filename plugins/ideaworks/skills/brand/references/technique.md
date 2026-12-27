# Brand: technical procedure

## Tools
- `rsvg-convert`: SVG to PNG (`rsvg-convert -w 512 icon.svg -o icon-512.png`). Alternatives: Inkscape, `resvg`.
- ImageMagick: previews, grids, `favicon.ico`. The command is `magick` in version 7 and `convert` in version 6. On Windows always use `magick`, because `convert` is a system disk tool.
- Python `fontTools`: text to outlines. Use an openly licensed font, such as Inter (SIL OFL).

## Text to outlines (Python)
```python
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

def text_path(text, font_file, size, tracking=0.0):
    font = TTFont(font_file)
    glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
    scale = size / font["head"].unitsPerEm
    pen, x = SVGPathPen(glyphs), 0.0
    for char in text:
        glyph = cmap[ord(char)]
        glyphs[glyph].draw(TransformPen(pen, (scale, 0, 0, -scale, x, 0)))
        x += glyphs[glyph].width * scale + tracking * size
    return pen.getCommands(), x  # path data (baseline y=0), width
```

## One generator
Keep all outputs in one script (silhouette, inner motif per detail level, colours, gradients). Each change edits a constant and regenerates everything.

## Previews
```bash
for s in 512 64 32 16; do rsvg-convert -w $s icon.svg -o p$s.png; done
magick p512.png \( p64.png -filter point -resize 512x512 \) \( p32.png -filter point -resize 512x512 \) \( p16.png -filter point -resize 512x512 \) +append preview.png
```
Check the logo on white and on GitHub dark `#0D1117`.

## Proportions
- Icon: rounded square, radius about 112 of 512; inner outline `stroke="#FFFFFF" stroke-opacity="0.08"` for dark mode; centre the mark optically.
- Lockup: mark about 1.4x cap height, bottom on the baseline, gap about 0.6x cap height, tracking -1.5 to -2 %.
