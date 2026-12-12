# Retro Shelf

A home-screen web app for finding and playing [Internet Archive Software Library](https://archive.org/details/softwarelibrary) games full screen on an iPad.

- Search everything playable on archive.org (consoles, arcade, computers and Flash), or one platform: MS-DOS, Windows 3.x, Apple II, classic Mac, Commodore 64 or Amiga. Everything playable is the default; archive.org's emulator engine files are left out.
- Only items archive.org can run in the browser are listed: software with an emulator set. About a third of archive.org's "software" in its emulation collection has none.
- **Browse collections** the way archive.org groups them, such as Console Living Room › Sega Genesis/32X (12,359 games). Each collection shows how many playable games it holds, and the collections inside it. Collections with nothing playable are hidden. The first 24 show at once and Show all draws the rest. A path bar steps back out, and each collection gets its own `#c=` link, so Back and Add to Home Screen work. Search, sorts and Top rated work inside the collection you're in.
- Flash is left out: anything that needs archive.org's Flash player (Ruffle), and its Flash collections. Shockwave games filed under Flash that run in DOSBox stay, as do DOS games misfiled there (such as Heart of China). Pasted Flash links are refused. Emulator files and Winamp skins are hidden from the collection list.
- Each game shows its views on archive.org, such as 👁 14M views, and its rating when it has one.
- Tap a game to play its `archive.org/embed/<id>` page in a full-screen frame, without the rest of the archive.org page.
- The game picture is scaled up to fill the screen. archive.org's player draws at the emulator's native size, pinned to the left, so the frame gets exactly that viewport and is scaled to fit. Sizes come from the emulator configs archive.org publishes (native resolution times scale, 2 unless set), such as 704×446 for the Atari 2600 and 640×448 for the Genesis. A built-in table covers emulators whose configs don't say: DOS's several screen modes, the C64 (768×544) and the Amiga (720×568). The ⤢ button cycles other sizes (such as 640×480 for VGA games) and the original layout, remembered per game.
- **Touch mode** for DOS games: Retro Shelf runs the game itself with [js-dos](https://github.com/caiiiycuk/js-dos) 8.5.4, in one of two layouts that 🎮 cycles through, remembered per game:
  - **Controller (🎮):** an on-screen d-pad, Enter, Y, N, Space and Esc beside the game, for keyboard games like the original Carmen Sandiego.
  - **Tap (👆):** the game fills the screen and taps on it are mouse clicks, for point-and-click games like Carmen Deluxe. Press and slide to drag. Each click is held at least 120 ms, because DOS games that check the mouse button now and then miss a quick tap.
  - Both have a full on-screen keyboard (⌨︎) with sticky ⇧ and Fn for F1–F10, and a hardware keyboard still works. A third press of 🎮 goes back to archive.org's player.
  - Carmen Sandiego games start in touch mode: Deluxe, CD and Where in Space in tap mode, the rest with the controller. Any other DOS game can switch with 🎮.
- **On-screen controller** for consoles: SNES, NES, Genesis/Mega Drive, Master System, SG-1000, Game Gear, Game Boy and Game Boy Color, Game Boy Advance, TurboGrafx-16, Neo Geo Pocket, Atari Lynx, Atari 2600 and Atari 7800 games, and Handheld History's LCD handhelds (Tiger, Bandai, Coleco and others), run in Retro Shelf's own player with [EmulatorJS](https://github.com/EmulatorJS/EmulatorJS), with a controller drawn for each system.
  - Upright, the game sits at the top with the controller below it, coloured like that console's own pad (black for the Genesis, gray with red buttons for the NES, indigo for the GBA). Sideways, the game fills the middle with the d-pad on the left and the buttons on the right.
  - SNES gets L and R, the d-pad, X, Y, A and B, Select and Start; NES gets B and A; Genesis gets the 6-button pad (X, Y, Z over A, B, C, plus Mode and Start); TurboGrafx-16 gets II, I, Select and Run; Atari 2600 gets one FIRE button with Select and Reset.
  - **LCD handhelds** run on archive.org's own MAME builds (`emularity_engine_v1`), loaded by `console.html`. Each handheld's buttons come from the key list in its archive.org description: action keys become round labelled buttons (Jump, Kick Left, Dribble High), keys such as Start, Select or Power On become pills. Handhelds have no resume yet.
  - **MENU**, next to START, opens Retro Shelf's buttons over the paused game: favorite, archive.org's player, start over, archive.org's page and back to the shelf.
  - **Resume and in-game saves:** each console game keeps a snapshot and its own save file in this browser (`saves.js`, IndexedDB). Reopening offers Resume or Start over. Saves stay on the device; Safari can clear a site's data after 7 days unvisited, but not a Home Screen app's.
  - Everything stays clear of the iPhone's notch, camera and home indicator, and of Retro Shelf's button bar, including when added to the Home Screen.
  - Slide a thumb across the d-pad for diagonals, or roll it from one face button to the next. Each press is held at least 60 ms so the game never misses a quick tap.
  - The controller is on by default; 🎮 switches to archive.org's player and back, remembered per game.
- **Bluetooth controllers** (PS5, PS4, Xbox, Switch Pro, 8BitDo and others iOS supports) work in every game that has Retro Shelf's controls: pair it in Settings, start a game, then press any button.
  - `gamepad.js` reads the browser's standard layout and maps buttons by place, as on the console's own pad. On SNES, bottom (✕) is B, right (○) is A, left (□) is Y and top (△) is X. NES, Game Boy and similar get B on the bottom and A on the right. Genesis has A B C on left, bottom, right. Arcade games with six buttons get punches on □ △ R1 and kicks on ✕ ○ R2. The left stick works as the d-pad. Options is Start and Create is Select (Coin in arcade games).
  - DOS games get ✕ Enter, ○ Space, □ Ctrl, △ Alt, L1 Shift, R1 Tab, L2 Y, R2 N, Create Esc and Options Enter, with the d-pad or stick as the arrow keys.
  - While a controller is in use, the touch controls step aside and the game takes the screen. A small MENU stays (the bar in DOS games). Touching the screen brings the touch controls back.
  - After a controller has been used, MENU offers **Swap controller buttons** (⇄): it trades bottom with right and left with top, remembered per console, for players who want buttons by their letters.
  - The emulators' own controller support is turned off, so presses never double. Safari still needs one tap on the screen to start a game's sound.
- **Top rated** sort: games are ranked by archive.org's own reviews. Each score is blended with the average in proportion to how few people rated it, so one 5-star review can't top the list. Cards show each game's rating, such as ★ 4.8 (13).
- Star favorites; recently played games are kept too, both in the browser's local storage.
- Paste any `archive.org/details/...` link into the search box to play that item directly.
- Each game gets its own `#play=<id>` URL, so Share → Add to Home Screen while a game is open makes a one-tap icon for it.

It is static files with no build step and no server: archive.org's search API allows cross-origin requests and its embed pages allow framing. The console player, `console.html`, loads EmulatorJS and its cores from `cdn.emulatorjs.org` and the game file from `cors.archive.org`. Touch mode loads the game's zip from `cors.archive.org`, which allows this site, and boots it in `touch.html` using the item's `emulator_start` metadata. js-dos sits on its own page because its stylesheet resets every element on the page it loads into.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Limits

- **Write numbers:** in DOS touch modes, writing a number on the screen types it into the game (Oregon Trail's store, Carmen's prompts). The handwriting reader is Magic Math's (`digits.js`, weights in `digits-model.json`), run on the device. A tap still clicks, and press-hold-then-move drags.
- **Write names:** writing letters on a DOS game types them, first letter capitalised, with no automatic Enter; a written number is typed and submitted a second later unless the game already reacted. A big < deletes one character and a big X clears the box. The letters model (`letters-model.json`) has the digit model's shape with 26 outputs, trained in plain JavaScript on [EMNIST letters](https://www.nist.gov/itl/products-and-services/emnist-dataset) and [UJI Pen Characters v2](https://archive.ics.uci.edu/dataset/177/uji+pen+characters+version+2) (CC BY 4.0, Llorens et al., Universitat Jaume I) drawn through the same rasterizer; on 10 writers it never saw it reads 93.8% of single letters. Words written close together or joined go to a second reader (`words-model.json`, scripts in `scripts/words/`) that follows the pen's path: two two-way LSTM layers trained with CTC, as in the [Keras handwriting example](https://keras.io/examples/vision/handwriting_recognition/), in plain JavaScript on words built from UJI Pen letters. Letters stay with the one-at-a-time reader only when none overlap and each is read with at least 90% confidence. On 600 words by 10 writers neither model saw, 73.0% come out exactly right, against 45.0% for the letter reader alone.
- **Lock a button:** on console controllers, hold a face or shoulder button, then swipe up, to keep it held (Mario's run); tap it to let go a moment, and hold and swipe up again to unlock.
- **Write or type text:** WRITE (pad mode) or ✍︎ (tap mode) opens a text box over the game. Apple Pencil Scribble on iPad, the iPhone keyboard and dictation all fill it; Type or Type + Enter sends it to the game key by key, with Shift for capitals and symbols.
- Touch controls cover DOS games and the consoles above; PlayStation games run on EmulatorJS's PCSX ReARMed core with its built-in BIOS stand-in (no BIOS file), with △ □ ○ ✕, L1 and R1 at the sides and L2 and R2 beside SELECT and START; a disc is 100 to 700 MB, so the loading message shows the download's progress. ColecoVision and Atari 5200 (keypads) still use archive.org's player. Arcade games run on archive.org's own MAME builds with Retro Shelf's controller: a d-pad, the game's buttons (numbered, or A to D on Neo Geo), COIN and START, with the button count from MAME 0.239's machine list (`arcade-controls.json`, built by `scripts/build-arcade-controls.py`); light-gun, gambling and mahjong games keep archive.org's player. Other platforms, such as the C64, Amiga and Apple II, run in archive.org's own emulator inside a cross-origin frame, so this app can't add touch controls or an on-screen keyboard to them, and they need a hardware keyboard on iPad.
- If EmulatorJS can't start a console game, Retro Shelf switches to archive.org's player.
- Some DOS games may not start in touch mode, such as CD-ROM games or ones with unusual setups. If js-dos can't start a game, Retro Shelf switches to archive.org's player.

## Adult and Flash filter

The adult and Flash filter lives in `filter.js`: the excluded collections and words, the search-query clauses that leave them out, and the checks every game passes before it opens.

## Collection counts

`collections.json` holds the playable-game count of every collection under archive.org's emulation collection, and how many collections with games sit inside each one, so the collection row shows up instantly and its space is held before it loads. Rebuild it with `node scripts/build-collections.mjs` (no login; it takes about 8 minutes). A collection missing from the file is counted live and cached on the device for a week.

## Playtests

Every playable build is rated in [docs/playtest-log.md](docs/playtest-log.md).
