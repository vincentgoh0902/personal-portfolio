# Company logos

Drop a logo here and it replaces the initials tile on the site automatically.

The file name must match the `logo` field for that role in `src/data/site.ts`:

| Company           | File name                     |
| ----------------- | ----------------------------- |
| GovTech Singapore | `govtech.svg` (or .png/.jpg/.webp) |
| CPF Board         | `cpf.svg`                     |
| DIC Asia Pacific  | `dic.svg`                     |

Tips:

- A square version of the logo (the symbol, not the full wordmark) reads best at 32–40px.
- SVG is sharpest. PNGs are resized to WebP at build time.
- Logos sit straight on the page (no white plate), so use files with a **transparent** background. If a logo needs lighter colours for the dark theme, add a `-dark` twin (e.g. `cpf-dark.png`).
- Without a file, a small square with the `mark` initials shows instead, so nothing breaks.
- Experience shows a bigger **banner** logo (top of the phone swipe panel, left column on desktop), straight on the page, so banner files need a **transparent** background. Add a `-dark` twin (e.g. `govtech-full-dark.png`) if the logo needs lighter colours to show on the dark theme.
- For laptops/desktops only, `bannerWide` can point to a wider version (e.g. `cpf-full.png`, the emblem with "Central Provident Fund Board"); phones keep the compact one.
- Experience banners use the role's `banner` file if set (e.g. `govtech-full.png`, the full wordmark), else the `logo` file.
- An animated banner (and its `-dark` twin) goes in `animated/` as a .webp (set `bannerAnimated` in `site.ts`); keep it small (the GovTech one is ~175KB). Visitors with reduced motion get the still `banner` file instead.
- Only files directly in this folder are used. `originals/` holds the source files the tiles were made from (the animated GovTech GIF, the DIC JPEG with a baked-in checkerboard, `cpf_with_words.png` and `nus.jpg`, which had solid white backgrounds, and `nus_clear.png`, the source of `nus.png`) and is ignored by the site.
