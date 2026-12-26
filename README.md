# Riders to the Sea | রাইডার্স টু দ্য সি অডিওবুক PWA

A bilingual (English + Bengali) Progressive Web App for John Millington Synge’s one-act play **Riders to the Sea**, modelled after educational audiobook PWAs such as the Greenhouse Effect Class-12 app.

## Features

- **Overview** – Dramatist & play introduction, characters, themes
- **Full Script** – Key scenes with original English + Bengali translation and original SFX / music cues
- **Analysis** – Symbols, key moments, language & famous closing lines
- **Listen (TTS)** – Browser Text-to-Speech for every section (English & বাংলা)
- Installable PWA (Add to Home Screen)
- Offline support via Service Worker
- Mobile-first dark sea-themed UI

## How to use

1. Open `index.html` in a modern browser (Chrome / Edge recommended for best Bengali TTS).
2. Or serve the folder with any static server:
   ```bash
   npx serve .
   # or
   python -m http.server 8080
   ```
3. On mobile: open the URL → browser menu → “Add to Home Screen” / “Install app”.

## Notes

- Real pre-recorded audio is **not** included. The app uses the Web Speech API (device voices).
- Bengali pronunciation quality depends on the voices installed on the user’s device / browser.
- The play itself is in the public domain (first published 1904).

## Structure

```
riders-to-the-sea-audiobook-pwa/
├── index.html
├── style.css
├── app.js
├── sw.js
├── manifest.json
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

Inspired by: https://pbwsantu-collab.github.io/greenhouse-effect-audiobook-pwa/
