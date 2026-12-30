# Shop

A master shopping list, as an offline web app on an iPhone Home Screen.
Plain HTML, CSS and JavaScript: no build step, no dependencies, no server.
Published with GitHub Pages. See `README.md` for the file list and how to update.

## Rules

- **Minimal UI, dark by default.** Keep it calm and uncluttered. With no Look chosen the app is dark; Light and Phone are options. Check changes in both dark and light.
- **The list stays on the phone only.** No accounts, sync, analytics or network requests carrying list data. Never commit a list or a backup file. The only ways out are the user's own taps: Backup → Export, and Send list (a text copy through the phone's share menu).
- **It must keep working offline.** No CDNs, web fonts or other remote files. Any new file the app needs goes in the repo and in `FILES` in `sw.js`.
- **If fonts or icons change, bump the cache name in `sw.js`** (`shop-v1` → `shop-v2`). Do the same when `FILES` changes. An edit to `index.html` alone doesn't need it: the saved page opens at once and a fresh copy is fetched in the background, so an edit shows on the second open.

## Good to know

- All layout, styles and logic are in `index.html`. Reuse the colour and motion tokens in `:root` and the four type styles described there.
- The list is in `localStorage` under `compra-v1`. Don't rename that key or change the data shape without migrating it, or the saved list is lost. Old backups must still import.
- `compra-place` remembers the open shop and the basket for 3 hours, so a trip survives iOS closing the app. It holds ids only and can be lost safely.
- The "account" sync code in `persist()` is unused (`col` is always null). Don't connect it.
- The title (`TITLES`) sets the interface language. Every word the app shows comes from `UI` through `tr()`, in all seven languages, so add new text there. Items, categories and shop names are never translated.
- Escape anything the user typed with `esc()` before putting it in HTML.

## Checking a change

There are no tests. Run `python3 -m http.server`, open the app at phone size, and check that:

- ticking an item survives a reload
- the app still opens with the network off
- it looks right in dark and light
