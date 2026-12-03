# Vitor Ladeira — Portfolio

Personal portfolio site: a single static `index.html` (Tailwind via CDN, no build step) plus media in `assets/`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Structure

- `index.html` — markup, styles, scripts, skills data (`SKILLS`) and translations (`translations`, EN/PT/DE/FR/ES)
- `assets/` — images (WebP), project clips (MP4), CV (PDF)

## Adding media

Keep the page light: use WebP for images and MP4 instead of GIF.

Image (max 1000 px wide is plenty for the cards):

```bash
ffmpeg -i input.png -vf "scale='min(1000,iw)':-2" -c:v libwebp -quality 80 assets/name.webp
```

Animation (GIF or screen recording to MP4):

```bash
ffmpeg -i input.gif -movflags +faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 26 -an assets/name.mp4
```

A project card with a hover clip uses this pattern (the video only downloads on first hover, or when scrolled into view on touch devices):

```html
<div class="hover-media relative w-full h-48 overflow-hidden">
    <img src="assets/name.webp" alt="..." width="1000" height="562" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover">
    <video data-src="assets/name.mp4" muted loop playsinline preload="none" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover"></video>
</div>
```

## Translations

Any element with `data-i18n="key"` is filled from `translations[lang][key]`. When adding text, add the key to all five languages.

## CV

- `assets/VL_CV_26Q4_ENG.pdf`: the PDF linked from the site's "Download CV" buttons
- `cv/VL_CV_26Q4_ENG.docx`: editable Word version
- `cv/build-cv.js`: script that generates the .docx (`npm install docx`, then `node cv/build-cv.js cv/VL_CV_26Q4_ENG.docx`); export to PDF from Word or LibreOffice
