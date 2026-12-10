# Retro Shelf

A home-screen web app for finding and playing [Internet Archive Software Library](https://archive.org/details/softwarelibrary) games full screen on an iPad.

- Search MS-DOS, Windows 3.x, Apple II, classic Mac, Commodore 64 and Amiga games with the archive.org search API.
- Tap a game to play its `archive.org/embed/<id>` page in a full-screen frame, without the rest of the archive.org page.
- The game picture is scaled up to fill the screen: archive.org's player draws at the emulator's native size (DOS 640×400, Apple II 560×384, Mac 512×342, C64 768×544, Amiga 720×568), so the frame gets exactly that viewport and is scaled to fit. The ⤢ button cycles other sizes (such as 640×480 for VGA games) and the original layout, remembered per game.
- Adult games are kept out: searches exclude archive.org's mature, de-emphasized and no-preview collections and adult words in titles and tags, results are checked again in the page, and every game's metadata is checked before it opens, so pasted links and saved home-screen icons are filtered too.
- Star favorites; recently played games are kept too, both in the browser's local storage.
- Paste any `archive.org/details/...` link into the search box to play that item directly.
- Each game gets its own `#play=<id>` URL, so Share → Add to Home Screen while a game is open makes a one-tap icon for it.

It is a single static `index.html` with no build step and no server: archive.org's search API allows cross-origin requests and its embed pages allow framing.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Limits

Games run in archive.org's own emulator inside a cross-origin frame, so this app cannot add touch controls or an on-screen keyboard to them. Most DOS games need a hardware keyboard on iPad.
