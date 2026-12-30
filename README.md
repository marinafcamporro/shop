# Shop

My master shopping list, as an offline app for my iPhone.

- Works with no signal once it has been opened once.
- The list is saved **on the phone only**. Nothing about the list is in this repository.
- Back up from the pencil (edit) screen: **Backup → Export**. Restore with **Import**.
- Tap the title to change language: the app's own words follow it, the list stays as written.
- Send what is left to buy as a message: the round button beside the pencil.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app: layout, styles and logic |
| `sw.js` | The service worker that saves the app on the phone so it opens offline |
| `manifest.webmanifest` | App name, colours and icons for the Home Screen |
| `icons/` | Home Screen icons |
| `fonts/` | The Archivo font (SIL Open Font License) |

## Updating

Upload the changed files and commit. GitHub Pages republishes in a minute or two,
and the phone fetches the new version the next time the app opens with signal.
It shows the time after that: close the app fully and open it again.
