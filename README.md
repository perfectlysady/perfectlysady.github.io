# Shady

Single-page personal homepage (Mac-style desktop card).

## Files

- `index.html` ? markup and styles.
- `script.js` ? Spotify/Lanyard widget, theme toggle, interest tabs, and the pixel-figure click line.
- `Pixel-shady.png` ? the pixel figure image.
- `gif/` ? buttons, blinkies, stamps, and decorative images.
- `Interests/` ? source lists for the interest shelves.

## Notes

- Interest shelves are plain `<ol class="catalog">` lists in `index.html` (`#panel-films`, `#panel-anime`, `#panel-games`); update the tab counts when you edit them.
- The lights button toggles light/dark and saves the choice in `localStorage`.
- The Spotify card uses the Lanyard Discord ID at the top of `script.js`.
