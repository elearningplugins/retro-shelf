# Retro Shelf

A home-screen web app for finding and playing [Internet Archive Software Library](https://archive.org/details/softwarelibrary) games full screen on an iPad.

- Search MS-DOS, Windows 3.x, Apple II, classic Mac, Commodore 64 and Amiga games with the archive.org search API.
- Tap a game to play its `archive.org/embed/<id>` page in a full-screen frame, without the rest of the archive.org page.
- The game picture is scaled up to fill the screen: archive.org's player draws at the emulator's native size (DOS 640×400, Apple II 560×384, Mac 512×342, C64 768×544, Amiga 720×568), so the frame gets exactly that viewport and is scaled to fit. The ⤢ button cycles other sizes (such as 640×480 for VGA games) and the original layout, remembered per game.
- Adult games are kept out: searches exclude archive.org's mature, de-emphasized and no-preview collections and adult words in titles and tags, results are checked again in the page, and every game's metadata is checked before it opens, so pasted links and saved home-screen icons are filtered too.
- **Touch mode** for DOS games: Retro Shelf runs the game itself with [js-dos](https://github.com/caiiiycuk/js-dos) 8.5.4, in one of two layouts that 🎮 cycles through, remembered per game:
  - **Controller (🎮):** an on-screen d-pad, Enter, Y, N, Space and Esc beside the game, for keyboard games like the original Carmen Sandiego.
  - **Tap (👆):** the game fills the screen and taps on it are mouse clicks, for point-and-click games like Carmen Deluxe. Press and slide to drag. Each click is held at least 120 ms, because DOS games that check the mouse button now and then miss a quick tap.
  - Both have a full on-screen keyboard (⌨︎) with sticky ⇧ and Fn for F1–F10, and a hardware keyboard still works. A third press of 🎮 goes back to archive.org's player.
  - Carmen Sandiego games start in touch mode: Deluxe, CD and Where in Space in tap mode, the rest with the controller. Any other DOS game can switch with 🎮.
- Star favorites; recently played games are kept too, both in the browser's local storage.
- Paste any `archive.org/details/...` link into the search box to play that item directly.
- Each game gets its own `#play=<id>` URL, so Share → Add to Home Screen while a game is open makes a one-tap icon for it.

It is static files with no build step and no server: archive.org's search API allows cross-origin requests and its embed pages allow framing. Touch mode loads the game's zip from `cors.archive.org`, which allows this site, and boots it in `touch.html` using the item's `emulator_start` metadata. js-dos sits on its own page because its stylesheet resets every element on the page it loads into.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Limits

- Touch mode is for DOS games only. Other platforms run in archive.org's own emulator inside a cross-origin frame, so this app can't add touch controls or an on-screen keyboard to them, and they need a hardware keyboard on iPad.
- Some DOS games may not start in touch mode, such as CD-ROM games or ones with unusual setups. If js-dos can't start a game, Retro Shelf switches to archive.org's player.

## Playtests

Every playable build is rated in [docs/playtest-log.md](docs/playtest-log.md).
