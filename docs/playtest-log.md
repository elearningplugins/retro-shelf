# Playtest Log

A rating for every playable build, so we can see whether each change makes Retro Shelf better on an iPad. **Coming back comes first**: would you reach for Retro Shelf again tomorrow, instead of giving up on old games on the iPad?

## How builds are rated

Each build gets a score from 1 to 10 on:

| Score | Question |
|---|---|
| **Come back** | Would you open it again tomorrow to keep playing? |
| **Fun** | Once a game is running, is playing it enjoyable rather than a fight with the controls? |
| **Ease** | How easy is it to find a game, start it and control it with only the iPad? |
| **Fit** | Is the game picture big and sharp, with nothing covering it? |

It also notes the feelings that matter here:
- **Nostalgia:** the game looks and plays like it did.
- **Flow:** nothing between you and the game.
- **Confusion and frustration:** what got in the way.

**Who rated it:** Claude, from automated play in headless WebKit at iPad Pro 11" size (1194×834 landscape, 834×1194 portrait), with taps sent as real touch events. **No person has played these builds yet.** The scores are a baseline for tracking change, not a verdict. Playing on a real iPad matters more.

## Measured numbers (from build 3 on)

| Number | Backs | Healthy range |
|---|---|---|
| **Seconds from tap to running emulator** | Ease | under 5 s |
| **Taps lost** when typing fast (16 keys, 110 ms apart) | Fun, Ease | 0 |
| **Game picture height** in landscape, as a share of the screen | Fit | 70% or more |
| **Controls off the screen** at iPad sizes | Ease | none |
| **Page errors** from Retro Shelf's own code | all | none |

## Score history

| Build | Commit | Come back | Fun | Ease | Fit |
|---|---|---:|---:|---:|---:|
| 1. Search archive.org, play its embed full screen | `64d9cb9` | 4 | 4 | 3 | 2 |
| 2. Picture scaled to fill the screen; adult games filtered | `4be02b4`, `9f3a876` | 5 | 5 | 4 | 8 |
| 3. Touch mode for DOS games, Carmen Sandiego first | `ad333cf` | 7 | 7 | 8 | 7 |
| 4. Tap mode for point-and-click games; clicks and drags that register | `04ef966` | 8 | 8 | 8 | 9 |
| 5. Top rated sort from archive.org reviews | this commit | 8 | 8 | 9 | 9 |
| 6. Everything playable by default; every emulator fills the screen; views on cards | this commit | 8 | 8 | 9 | 9 |
| 7. Browse archive.org's collections; Flash removed | `34c37c6` | 9 | 8 | 9 | 9 |
| 8. Only playable games and collections | `dbb964e` | 9 | 8 | 9 | 9 |
| 9. Console controller; Lighthouse speed fixes | `e841e0c` | 9 | 9 | 9 | 9 |
| 10. Sound on iPhone; controller game no longer frozen | `f79f241` | 9 | 9 | 9 | 9 |
| 11. Button playtest; 6-button Genesis; more consoles; safe areas; console-style pads | `9b624a4` | 9 | 9 | 9 | 9 |
| 12. Full speed after coming back; new tap-to-play screen | `fdc8088` | 9 | 9 | 9 | 9 |
| 13. Controller re-fits after rotating while away | `cf32fb5` | 9 | 9 | 9 | 9 |
| 14. Screen-size button hidden on console games | `b96d3fd` | 9 | 9 | 9 | 9 |
| 15. Resume, in-game saves, MENU button | `b8d95b8` | 10 | 9 | 9 | 9 |
| 16. DOS taps land where the finger is; Oregon Trail in tap mode | `d2b2d9d` | 10 | 9 | 9 | 9 |
| 17. DOS pad drawn like the console controller | `973547d` | 10 | 9 | 9 | 9 |
| 18. Handheld player for LCD games | `531c603` | 10 | 9 | 9 | 9 |
| 19. Write numbers on the screen in DOS games | `8c422e6` | 10 | 10 | 9 | 9 |
| 20. Write or type names and other text | `aef70c7` | 10 | 10 | 10 | 9 |
| 21. Players load fresh after updates; cancelled strokes still count | `952011d` | 10 | 10 | 10 | 9 |
| 22. Ink follows the finger through Safari's stroke cancel | `7d8ae8d` | 10 | 10 | 10 | 9 |
| 23. Typing in the write box stays in the box | `3eef3a9` | 10 | 10 | 10 | 9 |
| 24. One ☰ menu instead of a row of buttons | `c450760` | 10 | 10 | 10 | 10 |
| 25. Draw a big X to clear a text box | `a515f51` | 10 | 10 | 9 | 10 |
| 26. No "Open on archive.org", Start over for DOS | `8f6131c` | 10 | 10 | 10 | 10 |
| 27. The screen size item says what it does | `9a86007` | 10 | 10 | 10 | 10 |
| 28. A controls chooser instead of blind cycling | `b49ca65` | 10 | 10 | 10 | 10 |
| 29. DOS games start with controls their labels suggest | `5fc6c9d` | 10 | 10 | 9 | 9 |
| 30. A Shift button on the DOS gamepad | `0fb07b0` | 10 | 10 | 10 | 10 |
| 31. A written number submits itself | `50cfcff` | 10 | 10 | 10 | 10 |

Builds 1 and 2 were rated afterwards, from the tests run when they were built.

## Build 1: Search archive.org, play its embed full screen (`64d9cb9`)

**From the person playing**
- "my idea is to use the embed trick, but make it easier to find games and play them from archive.org"

**Feelings**
- Flow: finding Carmen Sandiego took one search instead of digging through archive.org.
- Frustration: the game drew small and pinned to the left. Most DOS games can't be played at all without a hardware keyboard.

## Build 2: Picture scaled to fill the screen; adult games filtered (`4be02b4`, `9f3a876`)

**From the person playing**
- "when I hit play, the game goes to the left and is small"
- "make sure games like fuck quest don't show up", "make sure strip poker and leisure suit larry dont show up"

**Feelings**
- Nostalgia: the picture fills the iPad like a real monitor.
- Frustration: still no way to type or press arrows without a hardware keyboard. The iPad's own keyboard can't appear over archive.org's frame.

## Build 3: Touch mode for DOS games, Carmen Sandiego first (`ad333cf`)

**From the person playing**
- "look at github and see if there's a way to display a controller on top of certain games for touch input", then "yes build the touch mode with carmen first. then, playtest it similar to how we've been doing with the atlas rip repo"

**Changes**
- DOS games can run in Retro Shelf's own player ([js-dos](https://github.com/caiiiycuk/js-dos) 8.5.4) instead of archive.org's embed, using the game's zip from archive.org and its start command.
- Touch controls: a d-pad on the left; Enter, Y, N, Space, Esc and ⌨︎ on the right. In portrait they sit under the game.
- ⌨︎ opens a full keyboard under the game: digits, letters, Backspace, Enter, sticky ⇧, Fn (turns the digits into F1–F10), Esc, Tab, Space and arrows. ⌨︎▾ hides it, and Retro Shelf remembers which you used last.
- Tapping the game picture clicks the mouse there, for point-and-click games such as Carmen Deluxe.
- Every Carmen Sandiego game starts in touch mode. Other DOS games show 🎮 to turn it on, remembered per game. If touch mode can't start a game, it switches to archive.org's player.
- A hardware keyboard still works, even after tapping Retro Shelf's buttons, and Esc goes to the game instead of closing it.
- ⤢ switches touch mode between 4:3 and stretched to fill.

**Playthrough: Where in the World is Carmen Sandiego (1985)**
- From the search results to the Brøderbund title screen, using only touch controls: Enter twice, ⌨︎, typed ROSIE, Enter, then Y and Enter at "Are you new here? (Y/N)". The game said "You have been identified, rosie" and briefed the case: a sibyl's secret stolen from Athens.
- In Athens the d-pad moved the menu highlight, Enter opened See connections (New Delhi, Singapore, Buenos Aires, Bamako), and Investigate got a clue: "I heard he left in a vehicle flying a sun flag."
- A hardware keyboard's arrows and Esc went to the game while Retro Shelf had focus. Esc didn't close the player.
- Gotcha: Carmen ignores keys typed while its text is still printing. On a real iPad you wait for the prompt, so it shouldn't matter, but a fast tapper may lose a key.

**Other games**
- Carmen Enhanced (1989), Deluxe (1990) and Where in the USA (1986) all start in touch mode and run: the Enhanced menu bar, the Deluxe CrimeStopper screen, the USA "Jail Break" newspaper. Deluxe has a black intro of about 10 seconds.
- The Oregon Trail (DOS) opens in archive.org's player with 🎮 offered; Apple II Donkey Kong has no 🎮 and no controls.
- 🎮 off then on switched to archive.org's player and back to touch mode.

**Measured**
- Tap to running emulator: 0.7–1.6 s across the four Carmen games (with the zip downloaded from archive.org each time).
- Taps lost: 0 of 16 when typing QWERTYUIOPASDFGH 110 ms apart. Sticky ⇧ capitalized only the first letter.
- Game picture in landscape: 590 of 834 px tall (71%), between two 204 px control columns. With the keyboard open it's 494 px (59%). Stretched (⤢): 834 px tall.
- Controls on screen: all of them, in landscape and portrait, with and without the keyboard. An earlier try had the d-pad running off the left edge; the side columns were widened to fix it.
- Page errors from Retro Shelf: none. The only page errors were archive.org's own (`e.categories`) while its embed was showing.

**Ratings**
- Come back 7: Carmen is finally playable with just an iPad, start to finish, which was the point of the app.
- Fun 7: the big Enter button and the d-pad cover most of Carmen; typing a name or a destination takes a moment on the keyboard.
- Ease 8: tap a Carmen game and you're playing in about 2 seconds, with no setup.
- Fit 7: the picture is smaller than in build 2 (71% of the screen height instead of 100%) to make room for the controls. ⤢ stretches it to the full height.

**Feelings**
- Flow: the main loop (read, Enter, pick a menu item with the arrows) never needs the keyboard.
- Confusion: Y and N sit on the controller, but Carmen wants Enter after Y. A first-time player may wait for something to happen.
- Frustration: with the keyboard open the picture shrinks to 59% of the height.

## Build 4: Tap mode for point-and-click games; clicks and drags that register (`04ef966`)

**From the person playing**
- "for games like carmen, aren't they point and click games?", then "yes check deluxe and add tap mode"
- "is drag implemented in games that support a 'click and drag'. I should be able to tap and drag on my ipad"

**What the check found**
- Taps land exactly where you touch: the picture's corners and center matched to within a pixel.
- In build 3, a quick tap on Carmen Deluxe's ON/OFF button moved the game's pointer there but did nothing. js-dos sent the press and release together, and Deluxe checks the mouse button only now and then, so it missed the click. A press held for 120 ms worked.

**Changes**
- Taps and clicks on the game go through Retro Shelf, which holds each press for at least 120 ms. Pressing and sliding drags: the game gets the press where the finger lands, every position as it moves, and the release where it lifts.
- Tap mode (👆): the game fills the screen with no d-pad, and ⌨︎ in the top bar opens the keyboard.
- 🎮 cycles controller, tap mode and archive.org's player. Switching between controller and tap mode doesn't restart the game.
- Carmen Deluxe (1990), USA Deluxe (1994), Where in Space (1993) and the CD version (1995) start in tap mode. The 1985 original, USA (1986), Time (1989) and Enhanced (1989) keep the controller.
- A long press on the game no longer selects text or opens iPad's copy menu.

**Playthrough: Where in the World is Carmen Sandiego Deluxe (1990), tap mode, landscape**
- Enter skipped the intro to the CrimeStopper screen.
- Quick taps only from there: the gadget opened, ON/OFF turned on the videophone and showed "ACME Equipment Registration". ⌨︎, typed ROSIE, Enter: "Registering your location on the ACME Satellite Network".
- The Chief called ("Welcome to ACME"), and a tap on MORE showed the Detective Brief: case 9824516, a rare orchid stolen in Singapore, deadline Tuesday 3 PM, rank Gumshoe.

**Other checks**
- Drag, with touch-style pointer events: press at 20%/20%, five moves to 60%/50%, release. The game got one press, every move while held, then the release. A mouse drag got the same.
- 🎮 on the 1985 original: controller → tap mode (same game, no restart) → archive.org's player → controller (restarted in touch mode). The choice is remembered.
- The Oregon Trail stays on archive.org's player with no controls showing.
- Portrait: in tap mode the picture uses the full width, and the keyboard fits below it.

**Measured**
- Game picture in tap mode, landscape: 834 of 834 px tall (100%), up from 71% with the controller. With the keyboard open: 494 px (59%).
- Shortest click: 115–120 ms from press to release.
- Page errors from Retro Shelf: none. The only page errors were archive.org's own (`e.categories`) while its embed was showing.

**Ratings**
- Come back 8: Deluxe, the version many people remember, is now playable by tapping, start to case.
- Fun 8: tapping the gadget's buttons feels like using it. The pointer is right under your finger.
- Ease 8: the right layout starts on its own for each Carmen game. 🎮 now has three settings, which is one more thing to learn.
- Fit 9: point-and-click games get the whole screen.

**Feelings**
- Nostalgia: the full-size gadget and the Chief's call.
- Flow: no controls between you and the game in tap mode.
- Confusion: the top bar covers the picture's top-right corner, where a tap hits the bar instead of the game. In Deluxe that's part of the photo, which you never need to tap.
- Not checked: a game that actually uses dragging. The drag events are right, but no Carmen game needs one.

## Build 5: Top rated sort from archive.org reviews (this commit)

**From the person playing**
- "can we sort the games by their ratings similar to backloggd, glitchwave, gc, infinite backlog and so forth"
- Turned down the Twitch developer login IGDB needs: "I'm not doing that with the twich app". So the ratings are archive.org's own.

**Sources considered**
- Backloggd, Glitchwave and Infinite Backlog have no public API.
- IGDB needs a Twitch developer login, which the user turned down.
- Wikidata needs no login, but has review scores for only about 106 DOS games.
- archive.org's own reviews need no login: 1,671 of 8,945 DOS games have at least one.

**Changes**
- A new **Top rated** sort. It ranks every rated game in the current platform and search. Each score is blended with the average in proportion to how few people rated it, so a single 5-star review can't top the list.
- Cards show ratings in every sort, such as ★ 4.8 (13).
- The adult filter moved to `filter.js`. The app's behavior is unchanged.

**Checks**
- DOS, Top rated: 1,413 rated games. The top 10 are Duke Nukem 3D, Number Munchers, Scorched Earth, The Oregon Trail, Doom 2, Master of Orion, Monkey Island 2, The Manager, Objection! and DOOM. Load more pages through them.
- "carmen", Top rated: the 1985 original (★ 4.8 from 5) is ahead of the CD version (★ 5 from 1), which shows the blending at work.
- Apple II, Top rated: 108 rated games, many of them cracked copies with one or two ratings.
- Adult filter after the move: "strip poker" and "sex" return no games, and a Fuck Quest link closes without playing.

**Ratings**
- Come back 8, Fun 8, Fit 9: unchanged, since play is unchanged.
- Ease 9: Top rated is a quicker way to find a good game than scrolling by popularity.

**Feelings**
- Curiosity: a ranked list invites "what's number 3?"
- Confusion: on Apple II and C64, the ratings come from a handful of people, so the list is a rough guide there.

## Build 6: Everything playable by default; every emulator fills the screen; views on cards (this commit)

**From the person playing**
- "default label should be 'everything playable' not ms-dos games"
- "I noticed pitfall! 1982 doesn't go full screen"
- "show the number of views like archive.org does under the game. that's an easy way to tell the quality"

**Changes**
- Everything playable is the default and the first chip. A platform you pick is still remembered.
- archive.org's emulator engine and config files (the `emularity` collection) no longer show up in Everything playable. Before, they took 5 of the top 8 Popular spots.
- Games on any emulator now fill the screen. The size comes from the config archive.org publishes for each emulator. Before, only DOS, Apple II, Mac, C64 and Amiga were scaled. Pitfall! runs on the Atari 2600 emulator, which wasn't on that list.
- Cards show views, such as 👁 14M views, with the rating beside them.
- Fixed: the ⌨︎ and 🎮 buttons showed in the top bar for games without touch controls, because the bar's styling overrode `hidden`.

**Checks**
- Measured archive.org's real picture sizes, and they match the formula: Atari 2600 704×446, arcade Pitfall II 512×448, Genesis 640×448, Atari 800 672×450, SNES 512×450.
- Pitfall! (Atari 2600, 1982) fills the iPad's width in landscape (×1.70) and portrait (×1.18). Genesis and arcade Pitfall games fill the height.
- Popular on Everything playable now starts with The Oregon Trail (14M views), Atari's Diagnostic Test Cartridge, Prince of Persia, Oregon Trail Deluxe and Wolfenstein 3D.
- Top bar: Pitfall! shows ⤢ ☆ ⓘ ✕. Carmen shows 🎮 too, and ⌨︎ 👆 in tap mode.
- "sex" and "leisure suit larry" still return no games on Everything playable.

**Ratings**
- Come back 8, Fun 8, Fit 9: unchanged scores. Fit now holds for consoles and arcade games, not just computers.
- Ease 9: views make a good game quick to spot.

**Feelings**
- Curiosity: the default shelf now mixes consoles, arcade and computers.
- Confusion: Top rated on Everything playable is led by Flash novelties and prototypes rated by a few dozen people, such as a Half-Life beta and a LEGO prototype, with dress-up and dating-sim Flash games close behind.

## Build 7: Browse archive.org's collections; Flash removed (`34c37c6`)

**From the person playing**
- "I want to see groups like 'consolelivingroom' so that I can see the collections and the items from each like the sega gensis / 32x collection with 12,386 items"
- "yes get rid of flash games"

**Changes**
- A Collections row above the games lists the collections inside the current one, most viewed first, with item counts. Tapping one goes into it. A path bar ("Everything playable › Console Living Room › Sega Genesis/32X") steps back out, and each collection has its own `#c=` link.
- Search, Popular, A–Z, Oldest, Newest and Top rated all work inside the collection you're in.
- Flash is gone: anything needing archive.org's Flash player (Ruffle), and the Flash collections. Shockwave kids' games filed under Flash that run in DOSBox (Blue's Clues, SpongeBob, Sesame Street) stay, and so does Heart of China, a DOS game misfiled there. A Flash link says "Flash games aren't on Retro Shelf".
- Emulator files, Winamp skins and the mature collection are hidden from the collection list.

**Checks**
- Everything playable: 244 collections, led by Software Library, Internet Arcade, Console Living Room, MS-DOS and MS-DOS Games. No Flash, mature, emulator-file or Winamp collections.
- Console Living Room: 41 collections and 24,692 games. Sega Genesis/32X shows 12,386 items, and inside it 12,362 games, 291 of them rated. Searching "sonic" there found 1,319.
- Opening and closing a Genesis game returned to the same collection. Back stepped out to Console Living Room, and the path bar's first link went to the top.
- A fresh link, `#c=softwarelibrary/softwarelibrary_msdos`, opened with the path "Everything playable › Software Library › MS-DOS" and its 12 collections (MS-DOS Games, Frostbyte Shareware, demoscene, ZZT…).
- Flash filter: none left in Everything playable. DOS games went from 8,940 to 8,915, all removed ones Flash cartoons except Heart of China, which the DOSBox rule keeps.
- Top rated on Everything playable no longer lists Flash games. It's still led by prototypes such as a Half-Life beta.

**Ratings**
- Come back 9: the whole archive is now browsable like a library, a reason to keep exploring.
- Fun 8, Fit 9: unchanged.
- Ease 9: collections make 300,000 games navigable.

**Feelings**
- Curiosity: dozens of consoles you've never heard of (Bandai Super Vision 8000, Mega Duck).
- Confusion: some collections hold hacks, demos and BIOS files rather than games, and Genesis Top rated is led by Sonic ROM hacks.

## Build 8: Only playable games and collections (`dbb964e`)

**From the person playing**
- "let's make sure the collections have something playalable. when I clicked on kitty corp meow mix, I get 'no games found'"

**What the check found**
- Kitty Corp - Meow Mix holds 24,056 3D model files (mediatype "data"), so no games.
- Across archive.org's emulation collection, 331,201 items are "software" but only 213,277 have an emulator set. The rest can't run in the browser, yet Retro Shelf listed them.

**Changes**
- Searches list only software with an emulator, the items archive.org can actually run.
- The collection row hides collections with no playable games, and each card shows its playable-game count instead of archive.org's item count.
- `collections.json` holds those counts for all 277 collections under Everything playable (70 have no playable games). `scripts/build-collections.mjs` rebuilds it in about 8 minutes, with no login. A collection missing from the file is counted live and cached on the device for a week.
- A link to something archive.org can't run says so instead of opening an empty player.
- Opening a collection link no longer runs an Everything playable search first.

**Checks**
- Everything playable: 200 collections in 1.0 s, with no Kitty Corp. Software Library has 211,211 games, Console Living Room 24,239, MS-DOS 22,765.
- Counting all 244 top-level collections live would take 90 s or more, about 1 s per count. That's why the counts live in a file.
- Console Living Room: 40 collections. Software Library › MS-DOS: 10.
- Ten random collections opened straight from their links, and each listed exactly the count its card showed: Frostbyte 4,237, Atari 2600 2,997, Sega Genesis/32X 12,359, Early BASIC AI Programs 138 (Eliza first), and others.
- Everything playable now lists 190,482 games, down from 307,382.
- "strip poker" and "sex" return no games, and the Fuck Quest link still won't open.

**Ratings**
- Come back 9, Fun 8, Fit 9: unchanged.
- Ease 9: no more dead ends. Every collection you can tap has games, and every game listed can run.

**Feelings**
- Confusion removed: tapping a collection never leads to "No games found".

## Build 9: Console controller; Lighthouse speed fixes (`e841e0c`)

**From the person playing**
- "run a lighthouse perf audit on everythig"
- "controller should load like it does in delta ios emulator", with screenshots of Delta's NES and SNES controllers under the game, and of Super Mario World in Retro Shelf with no controller at all.

**Changes: controller**
- SNES, NES, Genesis, Master System, Game Gear, Game Boy Advance, Atari 2600 and Atari 7800 games now run in Retro Shelf's own player (`console.html`, with EmulatorJS) instead of archive.org's, with an on-screen controller drawn for each system. It's Retro Shelf's own drawing in the same arrangement as a real pad, not Delta's artwork.
- Upright: the game on top, the controller below, with L and R on its shoulders for SNES and GBA. Sideways: the game in the middle, the d-pad bottom left, buttons bottom right, Select and Start at the bottom.
- The d-pad is one touch area, so a thumb slides between directions and into diagonals. Face buttons share one area, so a thumb rolls from B to Y. Each press lasts at least 60 ms.
- The controller is on by default for those consoles; 🎮 switches to archive.org's player and back, per game. If EmulatorJS can't start a game, archive.org's player takes over.

**Changes: speed (Lighthouse)**
- Home: only 24 collection cards are drawn at first, and Show all draws the rest. Drawing all 200 picture cards blocked the page for 1.6 s.
- The collection row's space is held from the first paint, using counts of collections with games inside each collection, now in `collections.json`. Before, the game grid jumped down when the row appeared.
- The first 12 game thumbnails load at once, the rest lazily. The page connects to archive.org early.
- While a game is open, the shelf behind it stops being drawn. A game link no longer runs a shelf search first; the search runs when the game closes.
- touch.html loads js-dos without holding up its first paint, and has an icon (the missing favicon was a 404).
- Meta descriptions on every page; the two player pages are marked noindex.

**Checks**

Lighthouse 13, Chrome, 1180×820 at 2× pixels, 2× CPU slowdown (the Atlas Rip settings). "Before" is the live site at `dbb964e`; "after" is this build served locally.

| Page | Performance | Blocking time | Layout shift | SEO |
|---|---|---|---|---|
| Home | 72 → 88 | 1,630 → 10 ms | 0.077 → 0.026 | 91 → 100 |
| Genesis collection | 100 → 98 | 0 → 0 ms | 0.011 → 0.034 | 91 → 100 |
| Carmen, touch mode | 72 → 93 | 470 → 280 ms | 0.316 → 0.076 | 91 → 100 |
| touch.html alone | 97 → 96 | 0 → 230 ms | 0.034 → 0.034 | 90 → 60 (noindex, on purpose) |
| Pitfall! | 88 → 100 | 0 → 0 ms | 0.228 → 0 | 91 → 100 |
| console.html (Super Mario World) | new: 85 | 500 ms | 0 | 50 (noindex) |

- Accessibility 100 and best practices 100 on every app page.
- Home's largest paint is now a game thumbnail, about 4 s. That waits on archive.org's search and image servers, which Retro Shelf can't speed up; before, a line of text near the top counted instead.
- touch.html's and console.html's blocking time is the emulator starting up.

Controller, in WebKit at iPhone 14 Pro Max and iPad Pro 11 sizes (an emulated device, not the owner's phone):
- Super Mario World: Start taps reached the title demo, then the "1 PLAYER GAME" menu.
- Pitfall!: holding right ran Harry right, and FIRE made him jump, with the timer running.
- The most-viewed game of each of the eight consoles booted in 5–11 s: Super Mario Kart, Super Mario Bros. 3, Mortal Kombat, Alex Kidd, Pac-Man (Game Gear), Pokémon FireRed, Pac-Man (2600) and Asteroids (7800).
- 🎮 switched Pitfall! to archive.org's player and back.
- Carmen still starts in touch mode; collections, Show all and the adult filter still work.

**Ratings**
- Come back 9: the consoles were the biggest group you couldn't play on an iPad without a keyboard; now they're playable.
- Fun 9 (was 8): Super Mario World and Pitfall! play like a handheld.
- Ease 9: unchanged. Fit 9: unchanged.
- No person has played this build yet. The first real check is Super Mario World on the iPhone: do jumps feel on time, and is the controller big enough for thumbs?

**Feelings**
- Delight: tapping a console game now gives a controller instead of a picture you can't touch.
- Risk: sound on iPhone starts on the first press of a controller button; if a game stays silent, that's where to look.

## Build 10: Sound on iPhone; controller game no longer frozen (`f79f241`)

**From the person playing**
- "on my iphone, I don't hear any sound"
- "no game pad shows for me on this on my iphone", for the Super Mario World link. The live site does show the controller there; the phone was running the page from before the push. GitHub Pages lets browsers keep a page for 10 minutes, and opening a `#play=` link in a tab that already has Retro Shelf open doesn't reload it.

**Causes**
- Emulator sound in Safari obeys the ringer switch, so with the switch on silent, games are muted even though videos play.
- Safari starts web sound only when a finger lifts (or on a click or key press). The controller tried to start it when a finger pressed down, and the page also blocked the lift event.

**Changes**
- `audio-unlock.js`, loaded before the emulator on both player pages (`console.html` and `touch.html`), tells Safari the page plays media (`navigator.audioSession.type = 'playback'`, Safari 17 and later), so the silent switch no longer mutes it.
- It also keeps track of every audio context the emulator makes. On every lifted finger, click and key press, it resumes them and plays a silent sample, which is what unlocks sound on iPhone.
- The controller page no longer blocks the lift event.

**Checks**
- Super Mario World (EmulatorJS) and Carmen Sandiego (js-dos) still start. The fix finds each one's audio and sets the page to playback.
- Headless WebKit doesn't enforce iPhone's sound rules, so only a real iPhone can confirm sound. Check with the silent switch both on and off.

- Then: "when I use the controller on iphone, the super mario game on snes doesn't work. if I turn off the gamepad, the game works". EmulatorJS waits for sound before drawing the next frame, so with sound locked, as on a real iPhone, the game froze. The headless test missed it because that browser starts sound right away.
- Reproduced by making the test browser follow iPhone's rules: sound starts suspended and resumes only during a lifted finger, click or key press. Build 9 (`e841e0c`) stayed on frame 4 before and after tapping Start. This build runs after one tap, frames 51 → 168 in 2 s.
- A "Tap anywhere to start" hint now shows over the game until sound is running. Tapping the picture, not only the controller, starts it: frames 67 → 155 in 1.5 s, and the hint goes away.

**Ratings**
- Fun stays 9 if this holds on the phone. Build 9 on an iPhone was 2 for SNES, a frozen screen, so this fix is what the controller depends on.

## Build 11: Button playtest; 6-button Genesis; more consoles; safe areas; console-style pads (`9b624a4`)

**From the person playing**
- "do a playtest on sega, snes and nes games and make sure the buttons do what they're supposed to do in every game"
- "can't press the r button on snes because the other buttons are on top" (landscape: Retro Shelf's button bar sat on R).
- "when added as a home screen app on iphone" the game ran under the status bar and the controller stopped short of the bottom; "the left control is actually cut off here due to the camera inset" in landscape.
- "just got an undefined trying to load super mario bros for snes again": EmulatorJS's own "Click to resume Emulator" popup, which has no title.
- "no controller showing for turbo graphics 16".
- "this is on sega in portrait … can you make it look more like the actual game pad. in landscape, it doesn't look bad the way that it is".

**How the buttons were checked**

What a button does is fixed per console, not per game: the controller sends, say, SNES A, and every SNES game gets what a real pad sends. Each button was pressed on the on-screen controller with a touch event, and the result read back from the console's own memory in a save state.

| Console | Read from | Result |
|---|---|---|
| SNES | Controller port registers $4218–$4219 (Super Mario World) | All 12 correct (↑ ↓ ← →, X Y A B, Select, Start, L, R). Every miss in 36 presses came while the game had switched the SNES's automatic pad read off ($4200 bit 0), as it does between screens; a real pad is ignored then too. |
| NES | Super Mario Bros. 3's held-buttons byte $17 | All 8 correct. |
| Genesis | Console pad byte $FFA278 and Street Fighter II's attack byte $FF81DF | ↑ ↓ ← →, A, B, C, Start on the right bits. X, Y, Z are the three punches (01, 02, 04) and A, B, C the three kicks (10, 20, 40), as the game assigns them. |
| Genesis | archive.org's "Controller Test" program | Prints the right name for ↑ ↓ ← →, A, B, C, Start. |
| Master System | Alex Kidd's pad byte | ↑ ↓ ← → 01 02 04 08, button 1 10, button 2 20: the console's port layout. |
| Game Gear | Pac-Man's pad byte $FF0101 | ↑ ↓ ← →, 1, 2 and Start 80 all correct, after the fix below. |

Street Fighter II was also played from the title through mode select and Player Select into a fight with Start and A.

**Found and fixed**
- **Genesis had no X, Y, Z.** Six-button games such as Street Fighter II use all six. The Genesis pad now has X, Y, Z above A, B, C, mapped as Genesis Plus GX reads them (checked in its source: X, Y, Z are RetroPad L, X, R; Mode is Select).
- **Game Gear games showed a black screen.** archive.org names Game Gear files `.bin`, and the core picks the console from the extension, so they ran as the wrong console. The file is now passed as `game.gg` (`game.sms` for the Master System, `game.sg` for the SG-1000).
- **The Master System had no Pause.** Added; the core treats Start as the console's Pause button.
- **R was under the button bar in landscape.** L and R now sit below it.
- **Safe areas.** Retro Shelf measures the notch, camera and home-indicator margins and its bar's position, and passes them to `console.html`, which a framed page can't read for itself. Upright, the game starts below the status bar and buttons, and the controller fills down to the home indicator. Sideways, the d-pad and buttons stay clear of the camera. Checked with iPhone 14 Pro Max margins (59 px top, 34 px bottom upright; 59 px each side sideways): nothing enters a margin or sits under the bar.
- **EmulatorJS's "undefined" popup is hidden.** Retro Shelf's "Tap anywhere to start" hint does the same job. The page also no longer cancels touches, which stopped Safari's taps from turning into clicks.
- **More consoles.** archive.org files many console games under other emulator names: `megadriv` (2,031 European Mega Drive) and `megadrij`, `smsj`, `tg16` (312 TurboGrafx-16), `gameboy` (255), `gbcolor` (390), `ngpc` (236), `lynx` (97), `sg1000` (118). All now get the controller. Their button numbers match EmulatorJS's own tables. Each booted and drew its game: Super Mario Bros. (TG16 port), Tetris, Super Mario Land 2 DX, SNK vs. Capcom, Ms. Pac-Man (Lynx), Space Invaders (SG-1000), Daze Before Christmas (Mega Drive), Triple Trouble (Master System).
- **Console-style pads upright.** Genesis: black body, black buttons, round d-pad base, 6-button layout. NES: gray body, black face panel, red B and A in gray bezels, red labels. SNES keeps its gray body and coloured diamond. Game Boy: warm gray with magenta B and A. GBA: indigo. TurboGrafx: white. Sideways is unchanged, as asked.

**Not covered**
- ColecoVision and Atari 5200 need a number keypad, and PlayStation needs a BIOS file, so they stay on archive.org's player.
- Sideways, the top-right corner of the picture sits under Retro Shelf's button bar; clearing it would shrink the picture a lot on an iPhone.

**Ratings**
- Come back 9, Fun 9, Ease 9, Fit 9. Six-button fighting games and Game Gear games now work. The controller fits the iPhone's shape upright and sideways, and looks like each console's pad.

## Build 12: Full speed after coming back; new tap-to-play screen (`fdc8088`)

**From the person playing**
- "when inside of snes super mario world, I clicked on the internet archive link. when I pressed back, the game slowed down to where it was unplayable"
- "design a better 'tap anywhere to start' button. it looks bad"

**Cause:** the ⓘ link opens archive.org in a new tab. Leaving suspends the page's sound, and nothing resumed it on return. EmulatorJS times frames to the sound, so the game crawled.

**Changes**
- Coming back (visibility change, page show, focus) tries to resume the sound at once. If iPhone refuses without a tap, the start screen returns as "Tap to resume", and one tap brings the game back.
- The start screen now covers only the game picture, dimmed behind it: a round accent-coloured play button, "Tap to play" (or "Tap to resume") and a short caption that sound starts with the tap. It fades in once and has no endless animation, which in Atlas Rip forced full-window redraws.

**Checks** (iPhone sound rules simulated: sound starts suspended and resumes only during a lifted finger, click or key press)
- First tap: 58 frames/s, start screen gone.
- After leaving and coming back with the sound suspended: 0 frames/s, "Tap to resume" shown.
- One tap: 55 frames/s, start screen gone.
- Screenshots upright (Super Mario World) and sideways (Mortal Kombat): the screen sits on the picture; the controller stays clear and usable.

**Ratings:** unchanged at 9 / 9 / 9 / 9.

## Build 13: Controller re-fits after rotating while away (`cf32fb5`)

**From the person playing:** "I was playing a game in landscape, clicked on the internet archive button, switched to portrait, pressed back on the browser" and the game came back still laid out sideways, squeezed into the top of the upright screen.

**Cause:** iPhone browsers restore the page from their back-forward cache as it was left, and can skip the resize the page would normally get.

**Change:** on page show, visibility return, orientation change and a portrait/landscape media change, Retro Shelf re-fits the player to the visible screen a few times as the phone settles, re-measures the safe areas, and tells `console.html` to lay itself out again.

**Checks** (WebKit, iPhone 14 Pro Max): sideways 814×380 → rotated upright 430×932 portrait → player forced back to the old 932×430 shape and a restore `pageshow` fired → 430×932 portrait → rotated back sideways 932×430 landscape. Super Mario World kept running throughout.

**Ratings:** unchanged at 9 / 9 / 9 / 9.

## Build 14: Screen-size button hidden on console games (`b96d3fd`)

**From the person playing:** "does the full screen arrow button really do anything on an iphone. is it needed there?"

**Answer and change:** the ⤢ button isn't full screen (iPhone Safari allows that only for video); it cycles the picture's size. That helps DOS games (4:3 or stretched) and archive.org's player (its sizes), but with the controller it only showed a message. It's now hidden while the controller runs and comes back when switching to archive.org's player or opening another game.

**Checks** (WebKit, iPhone 14 Pro Max): Super Mario World with the controller hides ⤢; the same game on archive.org's player shows it; Carmen Sandiego (DOS) shows it.

**Ratings:** unchanged at 9 / 9 / 9 / 9.

## Build 15: Resume, in-game saves, MENU button (`b8d95b8`)

**From the person playing**
- "build the resume and in-game saves"
- "I don't like the buttons above the game now. can you add a 'menu' button that just appears next to start … in portrait, the game should be pushed more up to the top … when in landscape, the l and r buttons should be pushed up along with the control pad and buttons"
- "remove 'sound starts with your first tap'"

**Changes**
- **Resume.** Console games save a snapshot to this browser (IndexedDB, `saves.js`) on leaving the tab, on MENU, on closing or switching games, and every 30 seconds. Reopening the game shows its saved picture, paused, with **Resume** and **Start over**.
- **In-game saves.** The game's own battery save (what Zelda or Super Mario World write when you save inside the game) is stored with the snapshot and put back before play, so it survives closing the app even after Start over. Each game's file is now named after its archive.org item, so two Game Gear games no longer share one save.
- **MENU.** Retro Shelf's buttons no longer sit over the game with the controller. MENU, drawn like START, opens them as a list over the paused game: Back to game, Use archive.org's player, Favorite, Start over, Open on archive.org, Back to the shelf. Tapping outside the list also goes back to the game.
- **Layout.** Upright, the game starts right under the status bar. Sideways, L and R sit at the top edge, with the d-pad and buttons just under them.
- The start screen is just the play button and "Tap to play".

**Checks** (WebKit, iPhone 14 Pro Max, Super Mario World)
- MENU opens the list; the game is paused (0 frames in a second); Back to game resumes (59 frames/s).
- Closing from the menu saved an 823 KB snapshot and the 2 KB battery save; a marker written into the battery save came back after reopening.
- Reopening showed Resume and Start over over the saved picture; Resume ran at 59 frames/s; Start over restarted from power-on and dropped the snapshot.
- Sideways: L and R at 10–50 px from the top, d-pad and buttons from 66 px.
- First found: the MENU tap opened the list and Safari's follow-up click closed it again on the backdrop. Fixed by opening on the click itself.

**Ratings:** Come back 10 (games now pick up where you left off), Fun 9, Ease 9, Fit 9. Not yet played by a person.

## Build 16: DOS taps land where the finger is; Oregon Trail in tap mode (`d2b2d9d`)

**From the person playing**
- "every time I try to hit travel the trail on my iphone, it just presses in the very middle of the screen instead of the button that I'm trying to press"
- "it's almost like the clicks are way far off. if I click to the right, it clicks to the left of it"

**Cause, measured in Oregon Trail Deluxe**
- Oregon Trail opened in archive.org's player, whose DOS emulator doesn't move its cursor to a tap, so taps click wherever the cursor sits (the middle at start). Retro Shelf can't change that player.
- In Retro Shelf's tap mode, the cursor was sent "go to this spot" moves. Oregon Trail scales those by its own mouse range: asking for 90% across landed near 57%. A relative move of 100, read off the DOS screen, moves its cursor exactly 100 pixels.

**Changes**
- Tap mode pushes the cursor into the top-left corner, then moves it by the tapped distance in DOS screen pixels, and presses a moment later so the game sees the cursor arrive. Drags move it by the finger's distance.
- Oregon Trail now starts in Retro Shelf's tap mode (🎮 still switches).
- The Resume screen shows the saved picture behind it: the game runs a quarter second before pausing.

**Checks** (WebKit, iPhone 14 Pro Max)
- Before: tapping at 89% across and 94% down left the cursor in the middle.
- After: the same tap put the cursor at 89% / 94%. Tapping "Travel the Trail" opened "Welcome to The Oregon Trail" upright and sideways; a second tap landed in the middle as aimed.
- Oregon Trail and Carmen open in Retro Shelf's DOS player; Super Mario World in the controller player.

**Not covered:** games that read the mouse through the emulator's absolute position rather than movement could now land off; Carmen (keyboard) is unaffected. Report any DOS game whose taps miss.

**Ratings:** unchanged. Not yet played by a person.

## Build 17: DOS pad drawn like the console controller (`973547d`)

**From the person playing:** "this looks awful in carmen san diego" (upright: plain dark boxes, Retro Shelf's buttons above the game).

**Changes** (DOS games in pad mode, such as Carmen Sandiego)
- Upright, the game starts under the status bar and a gray controller body fills the rest, as for the consoles.
- The arrows form one joined d-pad cross. Enter is a red pill; Y green and N blue; Space and Esc gray round keys.
- KEYBOARD and MENU pills, drawn like START, replace the bar. MENU opens the same list as the consoles: Back to game, Change controls, Screen size, Favorite, Open on archive.org, Back to the shelf.
- Sideways, the d-pad and keys sit high at the sides with the pills under the keys.

**Checks** (WebKit, iPhone 14 Pro Max, Carmen Sandiego 1985): screenshots upright and sideways; three Enter taps moved the game from the title to "please identify yourself"; MENU lists the six items; KEYBOARD opens the full keyboard with the bar back for closing it.

**Ratings:** unchanged. Not yet played by a person.

## Build 18: Handheld player for LCD games (`531c603`)

**From the person playing:** "figure out how to add gamepad support for … Sonic the Hedgehog (Handheld)", then "yes, build the handheld player".

**How it works**
- Handheld History's games (73 with an emulator) each run on a MAME driver named after the game (`tsonic`). archive.org serves the driver's settings (`emularity_engine_v1/<driver>.json`) and a MAME build per chip family (`mamehh_sm510.js` and `.wasm`), with open CORS. EmulatorJS has no such drivers.
- `console.html` gains a handheld mode: it loads that build, puts the item's zip in `/emulator` and starts the driver with archive.org's own arguments. Presses reach MAME as keyboard events.
- The pad is built from the item's "Keys:" list. Keys on Left Ctrl, Left Alt, Space or Left Shift become up to four round, labelled buttons; number and letter keys (Start, Select, Power On, Display) become pills beside MENU; arrows are the d-pad; second-player keys are left out. Items without a list get Action (Left Ctrl) and Power / Start (1).
- The app sends Handheld History items with a zip to this player; MENU's "Use archive.org's player" switches back.

**Found and fixed while building**
- archive.org marks its `.gz` engine files as gzip-encoded, so the browser unpacks them already; unpacking again failed. Only bytes that are still gzip are unpacked now.
- MAME finds its picture and keyboard target by the id `#canvas`; any other id left the screen black.

**Checks** (WebKit, iPhone 14 Pro Max)
- Sonic: POWER ON showed Sonic; holding right on the d-pad started him running; Action made him spin-jump. Upright and sideways, the LCD and its background art fit the screen.
- Double Dragon: Kick Left, Kick Right, Special Technique, Punch, plus Start and Select; running mid-fight.
- Bambino Basketball: Dribble Low, Medium and High, plus Start and Display; running.
- Console regression: Super Mario World menu, pause, resume, battery save and Start over all unchanged.

**Not covered:** no resume for handhelds (their MAME build has no save states here); games with number-pad controls (Mattel World Championship Baseball) only get the keys the parser understands.

**Ratings:** unchanged. Not yet played by a person.

## Build 19: Write numbers on the screen in DOS games (`8c422e6`)

**From the person playing:** "when I'm in a game like oregon trail deluxe [the general store's Buy column], is there anyway I could just write directly on the screen a number like 10 and have it automatically input it similar to what we did in the magic math repo"

**Changes**
- Magic Math's on-device digit reader (`digits.js`, an MNIST-trained network with stroke grouping for multi-digit numbers, weights in `digits-model.json`) is copied in and loads once the DOS game is ready.
- In Retro Shelf's DOS player, a finger or pencil now has three gestures. A tap clicks, as before. A quick stroke is ink, drawn in the accent purple; 0.8 seconds after the last stroke the number is read, typed into the game key by key, and shown in a badge ("Try writing it again" when unsure). Press, hold, then move drags with the button down. A real mouse clicks and drags as before.
- A one-time tip says numbers can be written.

**Checks** (WebKit, iPhone 14 Pro Max)
- Oregon Trail: strokes for "1" and "0" read as "10" and sent the keys 1 and 0; a plain tap still sent one click.
- Carmen Sandiego: at "please identify yourself", writing "10" typed 10 into the game's prompt.

**Not covered:** only digits are read (no letters or decimal points). Games that need a quick drag now see ink instead; press and hold first to drag.

**Ratings:** Come back 10, Fun 10 (filling in Oregon Trail's store by writing is quicker than the keyboard), Ease 9, Fit 9. Not yet played by a person.

## Build 20: Write or type names and other text (`aef70c7`)

**From the person playing:** "does it work for writing names?" (it didn't: the digit reader only knows 0–9), then "yes, build option 1 and push it".

**Changes**
- A text box over the game, opened by a WRITE pill (pad mode, beside KEYBOARD and MENU) or ✍︎ (tap mode, and in MENU's list). Because it's a real text box, Apple Pencil Scribble turns handwriting into text on iPad, and on iPhone the system keyboard and dictation fill it.
- **Type** sends the text into the game key by key; **Type + Enter** also presses Enter. Capitals and symbols are typed with Shift (US layout).
- Writing digits straight on the game (build 19) is unchanged.

**Checks** (WebKit, iPhone 14 Pro Max, Carmen Sandiego): WRITE opened the box with the cursor in it; "Brian B." with Type + Enter appeared at "please identify yourself" and the game answered "There is no record of your name on Interpol files". Sideways, the three pills fit under the keys.

**Not covered:** Scribble itself can't run in the test browser; it's Apple's, in any text box on iPad with a Pencil.

**Ratings:** Come back 10, Fun 10, Ease 10 (names no longer need the small on-screen keyboard), Fit 9. Not yet played by a person.

## Build 21: Players load fresh after updates; cancelled strokes still count (`952011d`)

**From the person playing:** "I'm not seeing that drawing numbers works in oregon trail delux"

**Likely causes and changes**
- GitHub Pages lets phones keep a page for 10 minutes, and the game's frame (`touch.html`) doesn't reload with the app, so a phone could run the player from before build 19. Player pages and their scripts now load with a version number (`PLAYER_VERSION`, now 21), bumped with each player change.
- iPhone Safari can end a finger stroke with pointercancel instead of pointerup; such strokes were thrown away. They now count as ink.

**Checks** (WebKit, iPhone 14 Pro Max): Oregon Trail strokes still read "10" and type 1 and 0, and a tap still clicks; Oregon Trail, Carmen and Super Mario World open `touch.html?v=21` and `console.html?v=21`.

**Not covered:** real finger strokes on an iPhone can't be driven in the test browser (Playwright's WebKit only taps), so this needs the person to try again.

**Ratings:** unchanged. Not yet played by a person.

## Build 22: Ink follows the finger through Safari's stroke cancel (`7d8ae8d`)

**From the person playing:** "when I do the numbers like 20, it'll draw like 4 or 5 pixels and then just stop. why?"

**Cause:** a few pixels into a stroke, iPhone Safari decides the finger may be starting a scroll or zoom and sends pointercancel; after that no more pointer events arrive for that finger. Touch events keep coming, because Retro Shelf already cancels the scroll itself.

**Change:** fingers and pencils are now followed with touch events (tap, ink, press-hold drag); pointer events serve a real mouse only. `PLAYER_VERSION` is 22, so phones load the new player.

**Checks** (WebKit, iPhone 14 Pro Max, Oregon Trail): a one-stroke "2" with a pointercancel injected mid-stroke, then a "0", read as "20" and typed 2 and 0, with no clicks during the ink; a real tap still clicked once.

**Not covered:** the test browser can't produce real finger strokes, so this needs trying on the phone.

**Ratings:** unchanged. Not yet played by a person.

## Build 23: Typing in the write box stays in the box (`3eef3a9`)

**From the person playing:** "when I type into the box, nothing happens in that modal. however, what i typed does show when I click on type and enter"

**Cause:** Retro Shelf forwards hardware-style key presses to the DOS game so a keyboard plays it, and did so while focus was in the write box too. Each letter went into the game behind the box, and Type + Enter then sent an empty box plus Enter.

**Change:** keys typed into a text box (`input`, `textarea`, `select`) are no longer forwarded.

**Checks** (WebKit, iPhone 14 Pro Max, Carmen Sandiego): typing "Brian" with real key presses showed "Brian" in the box with no keys sent to the game; Type + Enter then sent Shift+B, R, I, A, N, Enter and "Brian" appeared at the prompt.

**Ratings:** unchanged. Not yet played by a person.

## Build 24: One ☰ menu instead of a row of buttons (`c450760`)

**From the person playing:** "can we have a single hamburger menu in the upper right that when clicked, show all of the buttons instead of showing them all across the top like that?" (Oregon Trail sideways: six buttons over the game's Conditions panel).

**Change:** outside the controller screens (which keep their MENU pill), the bar is a single ☰ in the upper right. It opens the same list over the game as MENU: Back to game, Write or type text, Keyboard, Change controls, Screen size, Favorite, Open on archive.org, Back to the shelf, as each game allows. Sideways the list uses two columns. Items that change the screen close the list; Favorite stays open so its new state shows.

**Checks** (WebKit, iPhone 14 Pro Max, Oregon Trail upright and sideways): only ☰ shows; it opens the eight items; Back to game returns to just ☰.

**Ratings:** Fit 10 (nothing covers the game any more). Not yet played by a person.

## Build 25: Draw a big X to clear a text box (`a515f51`)

**From the person playing:** "if I write just an X for a box that expects a number, it should delete that number. for example, I wrote 2000 and it said I wrote 7000. if I draw a big X, it should just clear the box. the hamburger menu should also have a clear text box option"

**Change:** two long, nearly straight diagonal strokes that cross and span at least a quarter of the game's height count as a big X: instead of being read, they press Backspace 16 times and show "Cleared". A small x or a plus sign is still read as writing. The ☰ menu on DOS games gains "Clear text box", which does the same. Typed keys are now held 80 ms and spaced 200 ms apart, so repeated digits like the zeros in 2000 each register.

**Checks** (WebKit, iPhone 14 Pro Max, Carmen's name prompt): "2000" typed, a big X drawn, the box emptied with 16 Backspaces and no other keys; small x and plus rejected; "2000" then "1000" typed as 20001000; the menu lists Clear text box.

**Ratings:** Ease 9 (the X needs to be big; a small one is read as writing). Not yet played by a person.

## Build 26: No "Open on archive.org", Start over for DOS (`8f6131c`)

**From the person playing:** "get rid of the open on archive.org", then "add start over for dos games".

**Change:** the game menu (☰ and MENU) no longer has "Open on archive.org". Leaving mid-game for archive.org was behind the earlier slowdown and stale-layout reports, and nothing in the game needed it. DOS and other non-console games gain "Start over": it asks first (they have no Retro Shelf save to fall back on), then reloads the game in the same control style.

**Checks** (WebKit, iPhone 14 Pro Max, Oregon Trail and Super Mario World): neither menu lists it; Oregon Trail lists Start over, and confirming it reloads the game in the same control style; cancelling leaves it running; no page errors.

**Ratings:** unchanged. Not yet played by a person.

## Build 27: The screen size item says what it does (`9a86007`)

**From the person playing:** asked for clearer words than "Screen size", which in DOS games only switches between stretched and the original shape.

**Change:** in Retro Shelf's DOS player the item reads "Fill the screen" while the game is in its original shape, and "Keep the original shape" while it is stretched. The note after tapping reads "Filling the screen" or "Original shape, like the old monitor". archive.org's own player keeps "Screen size", since there it steps through several sizes.

**Checks** (WebKit, iPhone 14 Pro Max, Oregon Trail): the menu shows "Fill the screen"; after tapping it, the reopened menu shows "Keep the original shape"; tapping again returns to "Fill the screen".

**Ratings:** Ease 10. Not yet played by a person.

## Build 28: A controls chooser instead of blind cycling (`b49ca65`)

**From the person playing:** "do we even need change controls?", then "build the chooser".

**Change:** in DOS games the menu item reads "Controls: Tap the screen" (or Gamepad, or archive.org's player). Tapping it swaps the menu for the three choices with the current one ticked, plus Back. Tap and Gamepad switch in place; archive.org's player restarts the game there. Console games with the controller on no longer show the item, since archive.org's player has no controller on a phone; if a console game is in archive.org's player, the item reads "Turn on the controller".

**Checks** (WebKit, iPhone 14 Pro Max): Oregon Trail menu shows "Controls: Tap the screen"; the chooser ticks Tap the screen; Back returns to the menu; Gamepad switches in place and the menu then reads "Controls: Gamepad"; archive.org's player loads its embed; Sunday (NES) with the controller on shows no controls item.

**Ratings:** Ease 10. Not yet played by a person.

## Build 29: DOS games start with controls their labels suggest (`5fc6c9d`)

**From the person playing:** noticed archive.org pages describe games, and asked whether that could tell Retro Shelf which controls fit; "yes build it".

**Change:** archive.org has no per-game key or controller list, but most DOS pages carry MobyGames labels (genre, gameplay, interface). A game Retro Shelf doesn't already know now starts from them: "Point and Select" and games like graphic adventures, strategy, board games and educational titles start in Tap the screen; "Direct Control", arcade, platform, shooter, racing and fighting games start with the Gamepad. Tap-style games from before 1988, when few DOS games used a mouse, get the Gamepad. Games without labels still open in archive.org's player, and the controls chooser and any saved choice still win.

**Checks:** of the 300 most-played DOS games, 90 start in tap, 147 with the gamepad and 63 in archive.org's player. In WebKit (iPhone 14 Pro Max), Prince of Persia opened with the gamepad, SimCity in tap, and Hugo 3 (no labels) in archive.org's player.

**Ratings:** Ease 9 (some guesses will be wrong: Number Munchers is labelled educational and starts in tap though it is played with arrows). Fit 9 (the gamepad has no Shift, which Prince of Persia uses to grab ledges). Not yet played by a person.

## Build 30: A Shift button on the DOS gamepad (`0fb07b0`)

**From the person playing:** "add the shift button" (Prince of Persia grabs ledges with Shift).

**Change:** the DOS gamepad gains a wide Shift button under Space and Esc. It is held like the arrows, so Shift plus Right works together; the on-screen keyboard keeps its one-shot Shift for capitals. Upright, the controls scale a little smaller so the taller button column clears the WRITE / KEYBOARD / MENU pills.

**Checks** (WebKit; iPhone 14 Pro Max upright and sideways, iPhone SE): holding Shift and Right sends Shift down, Right down, Right up, Shift up; Shift sits 5-9 px above the pills upright and 32 px sideways, never over the game.

**Ratings:** Fit 10. Not yet played by a person.

## Build 31: A written number submits itself (`50cfcff`)

**From the person playing:** after seeing a drawn 2 fill in Math Blaster's "1 + 1 = _", asked "can we auto submit without pressing enter?", then "make sure that auto submitting like that doesn't give us problems in other games like oregon trail".

**Change:** a second after a written number is typed, Retro Shelf presses Enter. Touching the screen again first (the next digit, or a big X to clear a misread) cancels it. Before typing, it keeps a picture of the game and compares it just before Enter: if more than 6% of the screen changed, the game already acted on the digit (a menu that picks on a single key), so the Enter is skipped rather than landing on the next screen. The writing tip now reads "write a number on the screen to answer; a big X clears it". PLAYER_VERSION 26 so phones fetch the new player.

**Checks** (WebKit, iPhone 14 Pro Max sideways):
- Math Blaster Plus!: drawn answers went in and submitted with no Enter press; a wrong answer got "Try again", the right one moved to the next question.
- Oregon Trail (1990): typing "1" alone leaves "What is your choice? 1_" waiting, so it needs the Enter; a drawn 1 moved to the next menu with nothing skipped.
- Guard: with the game's picture changing during typing, "1" was typed and no Enter sent; with the picture unchanged, "12" was typed then Enter; touching the screen before the Enter cancelled it.

**Ratings:** Ease 10 (no reach for Enter after every answer). Not yet played by a person.

## Build 32: Write names, Genesis controller fixed (`0482d52`)

**Change:** a written word is typed as letters, first letter capitalised, with no automatic Enter. A 26-letter model sits beside the digit one: the same network shape, trained on EMNIST letters plus UJI Pen Characters v2 (CC BY 4.0), interim copy after 2 of 4 training passes. A chunk counts as a word when its characters look clearly more like letters than digits on average, so numbers win close calls. The dot of an i or j joins its letter instead of clicking the game. Also fixed: every Genesis game failed to start the controller since the handheld build (the handheld button table was built for all systems); controller games keep the MENU-pill look after the page re-fits.

**Checks** (WebKit): held-out writers 51-60 get 93.2% of single letters right, the right letter is in the top 4 99.4% of the time, digits 98%; numbers stay numbers about 98.5% of the time; "Brian" written with three unseen writers' strokes typed Brian, BNIAN, BRAR; Fix-It Felix Jr. now starts in the controller player.

**Ratings:** Ease 8 (names need a letter or two fixed now and then). Not yet played by a person.

## Build 33: Lock a button down; no EmulatorJS ☰ (`06ecf5e`)

**From the person playing:** screenshots of Super Mario World with a ☰ inside the game's corner next to the MENU pill; "it's hard to press Y to run while also jumping ... sticky keys", with a table of how a locked button should behave.

**Research:** Delta has a built-in Hold Button (pick buttons, it holds them; aimed at Mario's run button). RetroArch overlays start holding a button after a 0.2 s long press, and its forums ask for a toggle; Dolphin has an open request to lock buttons by gesture.

**Change:**
- Holding a face or shoulder button for 0.6 s locks it: it glows with a small lock and the game sees it held. Tapping it lets go while the finger is down, then it holds again; holding it again unlocks it. MENU lets go of locked buttons while open and presses them again on close; leaving the game clears them. A note names the button each time it locks or unlocks.
- EmulatorJS adds its own ☰ (ejs_virtualGamepad_open) on touch screens once a game starts; it is hidden now, since the MENU pill does that job. PLAYER_VERSION 28.

**Checks** (WebKit, iPhone 14 Pro Max, Super Mario World, inputs sent to the emulator): hold Y → held after release, lock shown; tap → let go, held again; MENU open/close → let go, held again; hold again → unlocked; plain tap → press, release. The hiding rule beats EmulatorJS's inline style (WebKit's emulated touch doesn't make EmulatorJS draw the button, so a stand-in was checked).

**Ratings:** Ease 9 (the 0.6 s hold to lock has to be learned; the note says how). Not yet played by a person.

## Build 34: Lock with hold and swipe up (`70149f6`)

**From the person playing:** "other buttons are getting locked too easily it's gotta be a hold and swipe up".

**Change:** a plain 0.6 s hold no longer locks. Locking (and unlocking) is: hold a face or shoulder button at least 0.3 s, then slide the finger at least 60 px mostly straight up. While that slide is under way the button stays pressed, so a running Mario doesn't stumble. Rolling the thumb between buttons and quick flicks never lock. PLAYER_VERSION 29.

**Checks** (WebKit, iPhone 14 Pro Max, Super Mario World, inputs sent to the emulator): hold Y 1 s → press, release, no lock; quick flick up → press, release, no lock; hold 0.4 s + swipe up → Y held throughout and locked; tap while locked → let go, held again; hold + swipe up again → unlocked; L locks the same way and a plain hold on a locked L only lets go a moment.

**Ratings:** Ease 9. Not yet played by a person.

## Build 35: Names stay names; a big < deletes one (`a954a94`)

**From the person playing:** in Oregon Trail Deluxe's name screen, "any time I write an i, it thinks it's a letter 1 and then it goes to the other people in your wagon ... if I'm writing letters, it should know that I'm most likely going to continue writing letters"; then "if I write a big < left arrow, it should delete the last number or letter".

**Cause:** an i written as its own chunk reads closer to a 1 than to a letter, numbers win close calls, and a number gets the automatic Enter, which moved to the next name.

**Change:**
- For 10 seconds after letters are typed, anything written is read as letters and never auto-submitted; the capital goes only on the first letter after that gap.
- While writing letters, a tap waits half a second: if a stroke follows it is an i's dot, otherwise it clicks.
- One big "<" stroke (straight arms meeting at a sharp point on the left, at least a fifth of the game's height) presses Backspace once and shows "Deleted one"; a rounded c or a small < is still read as writing. The tip mentions it. PLAYER_VERSION 30.

**Checks** (WebKit, iPhone 14 Pro Max sideways, Math Blaster's name box, held-out writers' real strokes): "Br", pause, "i", pause, "an" typed Brian with no Enter for writer 57 (writers 53 and 60 still lose a letter to the half-trained model); a 1 written 11 s later went in as a number with Enter; a dot-first i typed i; a big < left "Br" from "Bri"; a round c and a small < were not taken as deletes.

**Ratings:** Ease 9. Not yet played by a person.

## Build 36: Lowercase a written with a finger (`32f899b`)

**From the person playing:** "the system has a hard time with lowercase a".

**Cause:** the letters model reads held-out pen writers' lowercase a 20 of 20 times, but a finger often writes a as a circle and then a separate downstroke beside it. When the two don't overlap, the strokes were split into two characters: "ol" (or "01" as a number), even with a 2 px gap.

**Change:** when spelling a word, a lone downstroke just right of a round shape joins it if it is about as tall as the shape (a) or nearly touches it (d, g, q); a taller l after an o stays apart. Deciding word or number still uses the plain split, so a written 01 is not swallowed into an a. PLAYER_VERSION 31.

**Checks:** a circle plus a stem 2, 6 and 10 px to its right now reads "a" (still "01" as a number); 300 random 3-6 letter words from held-out writers read the same with and without the join (194 exactly right, 281 with the right letter count), so nothing else regressed.

**Ratings:** Ease 9. Not yet played by a person.

## Build 37: The fully trained letters model (`4940570`)

**Change:** the letters model after all 4 training passes replaces the interim one from pass 2; the README credits EMNIST and UJI Pen Characters v2 (CC BY 4.0) and describes writing names and locking buttons.

**Checks** (held-out writers 51-60, interim → final): single letters 93.2% → 93.8% (right letter in the top 4: 99.4% → 99.3%); 300 random words exactly right 194 → 195; five-letter words read as words 96.4% → 97.7%, numbers still kept as numbers about 98% of the time. "Brian" from three writers' strokes is unchanged (one exact; writer 53's r and a still misread).

**Ratings:** unchanged. Not yet played by a person.

## Build 38: A resting finger writes instead of dragging (`3a691b5`)

**From the person playing:** in Oregon Trail Deluxe, starting a capital B "from the bottom of the game image and go down ... it only lets me use part of the phone screen. if I let up and start from the bottom up, it works fine".

**Cause:** a finger that rested 0.45 s before moving became a mouse drag, and the game's cursor can't leave the game picture; a quick start wrote ink normally.

**Change:** a drag now needs a 0.8 s rest, never happens while a word is being written (strokes waiting to be read, or letters typed in the last 10 s), and shows a "Dragging" note when it starts. A drag that ends off the game still lets go of the mouse button. PLAYER_VERSION 32.

**Checks** (WebKit, iPhone 14 Pro Max, Oregon Trail Deluxe): rest 0.6 s then draw down past the game's bottom → ink, 124 px below the picture; rest 0.9 s with nothing written → drag with the note; rest 0.9 s while writing a name → ink.

**Ratings:** Ease 9. Not yet played by a person.

## Playtest: top 20 DOS and top 20 console games on build 38

**How:** WebKit emulating an iPhone 14 Pro Max, the 20 most-downloaded games in archive.org's MS-DOS games collection and in the Console Living Room, opened by link. Each DOS game got a mix of input: a tap on the game, two Enters, a drawn 7, "Brian" handwritten with a held-out writer's real strokes, "Hi 42" from the write box with Type + Enter, then the menu and the sideways layout. Each console game got a tap, Start, a face button, the MENU pill and the sideways layout.

**DOS (17 of 20 with Retro Shelf controls):**
- Every game with controls took every input: taps clicked, Enters arrived, the 7 typed 7, Brian typed ⇧BRIAN with no Enter, and the write box typed ⇧HI␣42⏎. No page errors, and the menu and sideways layout fit in all 17.
- The drawn 7 got its automatic Enter in 14 games. In Oregon Trail Deluxe, Wolfenstein 3D and Bust-A-Move the screen changed while it was typed (animation or the game reacting), so the guard held Enter back, as intended.
- Starting controls: Tap the screen for Oregon Trail, Oregon Trail Deluxe, SimCity, Dune II and Scorched Earth; Gamepad for the action games and Carmen Sandiego (by title).
- Doom 2 and Die Siedler 2 open in archive.org's player, because neither page has MobyGames labels and neither title is on Retro Shelf's list. Doom 2 would suit the Gamepad if it gets a title rule.
- Leisure Suit Larry 1 is turned away by the mature-content filter, as designed.

**Console (16 of 20 with the controller):**
- All 16 started and passed Start and a face button to the game (Atari 2600 FIRE, Genesis C, SNES X, A or 1 elsewhere). The MENU pill opened Retro Shelf's menu, EmulatorJS's own ☰ never appeared, and the sideways layout fit. That includes Sonic Classic Heroes and Fix-It Felix Jr., the Genesis games that failed before build 30.
- Crash Team Racing, JoJo's Bizarre Adventure, Pepsiman (PlayStation) and The Simpsons (arcade) use archive.org's player, as designed for now.

**Bugs found:** none new. Only Doom 2's missing title rule and the PlayStation and arcade gaps above stand out.

## Build 39: iPad layout, three-button Genesis, faster shelf, clean game exits (`132df1f`)

**From the person playing** (iPad Air): Super Mario World's controls "aren't centered in the middle of the screen when in landscape ... they're pushed way up"; Sonic Classic Heroes shows X, Y and Z as well as A, B and C; SNES and Genesis performance "was awful"; "are games not unloading properly if you go from one game to another".

**Changes:**
- Sideways, the d-pad and buttons are centred top to bottom on each side, with L and R just above them; on phones they already filled the height, so they barely move.
- Genesis games get Sega's three-button pad (A, B, C and START); the six-button pad (X, Y, Z, MODE) stays only for games that use it, mostly fighting games (Street Fighter II, Mortal Kombat II and 3, Eternal Champions, Comix Zone and others, by title).
- Leaving a game now stops it, closes its sound and releases its graphics before its page is removed, instead of waiting for Safari to collect the page; DOS games are told to exit too.
- While a console game plays, its speed is checked every 5 s; below 50 of 60 frames a second for 10 s, a note says so, and suggests Low Power Mode when it is held at 30.
- The shelf's collection list no longer asks archive.org for each collection's parents: that answer drops from 657 KB (uncompressed) to 28 KB, and blocked collections are left out by the query instead (the same 276 collections show).

**Checks:**
- Responsive (WebKit): SNES, Genesis and GBA on iPhone SE, iPhone 14 Pro Max, iPad mini, iPad Air and iPad Pro 12.9, upright and sideways. All 30 layouts keep controls on screen and off the game, with no overlaps; sideways the d-pad sits within 8% of the middle (iPad Air: 319-492 of 820).
- Speed: Retro Shelf's controller page matches a bare EmulatorJS page. Super Mario World and Sonic Classic Heroes emulate at 60 fps in Chrome, still 59-60 with the CPU slowed 4× and 6×, and at 57-58 in WebKit, also when opened from the shelf and after switching games. So the slowness on the iPad is not from Retro Shelf's own code; the speed note will show what the iPad really reaches.
- Memory (Chrome, 6 game switches): each removed game's page is freed (1 live document back on the shelf). Replaying a game adds 11-14 MB, which is engine caching, not a per-switch leak. After the change, a game's sound context is closed, its WebGL context lost and no frames run.
- Lighthouse (mobile): shelf performance 75 live → 97 locally with this change (largest paint 8.2 s → 2.5 s), accessibility and best practices 100. The game page scores 37, almost all of it EmulatorJS compiling its core at start (about 4 s of main-thread work on a slowed CPU), not play speed.

**Ratings:** Fit 9, Ease 9. Not yet played by a person.

## Build 40: Arcade games get the controller (`c342b41`)

**From the person playing:** "why not support other console games, playstation and arcade ones?"

**Change:**
- Arcade games run on archive.org's own MAME builds, the way Handheld History's LCD games already did, with Retro Shelf's d-pad, the game's buttons, COIN and START.
- archive.org's arcade items don't list their buttons publicly, and archive.org's MAME build crashes on `-listxml`. So the counts come from MAME 0.239's published machine list (the version archive.org runs): `arcade-controls.json` covers the 3,254 arcade drivers on archive.org (91 KB, 20 KB compressed) and is only fetched when a game might need it.
- Light-gun, gambling, mahjong, keypad and twin-stick games stay on archive.org's player. Paddles, dials and trackballs are steered with the d-pad, as MAME does with the arrow keys.
- Every zip in the item is loaded, so games that need a BIOS (Neo Geo's neogeo.zip) start. Neo Geo buttons read A to D; five or six buttons sit in two rows.
- Williams machines (Joust, Defender) stop at "Factory settings restored" on a first start, so they get an ADVANCE pill (MAME's F2) and a note saying when to tap it. PLAYER_VERSION 34.

**Checks** (WebKit, iPhone 14 Pro Max sideways): the Console Living Room's arcade games The Simpsons, 1943 and Ghosts'n Goblins start and play after COIN, START and button 1. Metal Slug loads the Neo Geo BIOS and reaches Mission 1. Joust plays after ADVANCE.

**Ratings:** Come back 8, Fun 8. Not yet played by a person.

## Build 41: PlayStation gets the controller (`b264691`)

**From the person playing:** "why not support other console games, playstation and arcade ones?" and "keep going on arcade and playstation".

**Change:**
- PlayStation games (archive.org's `psx` items, one .chd disc each) run on EmulatorJS's PCSX ReARMed core. No BIOS file is needed: the core's built-in stand-in starts the discs tested.
- The controller has △ □ ○ ✕ in PlayStation colours, L1 and R1 at the sides, and L2, R2, SELECT and START along the bottom.
- A disc is 100 to 700 MB, so PlayStation gets 10 minutes to download and start instead of 1, and the loading message shows the download's progress.
- EmulatorJS keeps a downloaded disc on the device (under 1 GB), but every archive.org PlayStation disc is named playstationdisc.chd, so only the most recent one stays; the message says so. PLAYER_VERSION 35.

**Checks** (WebKit, iPhone 14 Pro Max sideways, the Console Living Room's three PlayStation games in its top 20):
- Pepsiman (114 MB): started in 74 s, opening movie then the game, 57.7 emulated fps.
- Crash Team Racing (318 MB): started in 180 s, reached its race intro, 56.8 fps.
- JoJo's Bizarre Adventure (426 MB): started in 221 s, title screen, 57.5 fps.
- START, ✕ and R1 reached all three games. The progress message counted from 1% to 97%.
- Untested: whether an iPhone or iPad keeps a 300-400 MB disc in memory without Safari reloading the tab. That needs a person to try it.

**Ratings:** Come back 8, Fun 8. Not yet played by a person.

## Build 42: No zoom on the controls, straight NES buttons (`b7987a6`)

**From the person playing** (iPad, Mario on NES): "the d pad feels unresponsive compared to the snes controller. also, the a and b buttons are slanted"; "can you prevent the browser from doing a zoom when I'm on the dpad and holding it?"

**Cause:**
- The d-pad code is the same for every console, and in WebKit the NES and SNES match: Super Mario Bros. (FCEUmm) and Super Mario World (Snes9x) both emulate at 56.5 fps, and a d-pad press reaches the core within 1-2 ms.
- The difference the player felt fits Safari's own gestures. A resting or rolling thumb could start a zoom or magnifier, and Safari then cancels the touch, which lets go of the held direction. The controller page blocked pinch, double-tap and long-press menus, but not Safari's handling of the touches themselves, and the outer Retro Shelf page could still zoom.
- The NES pad used the slanted Game Boy layout.

**Change:**
- Safari's touch handling is cancelled on the d-pad, buttons, shoulders and pills, while MENU and Tap to play keep their taps.
- While a game is open, the outer page ignores pinch and double-tap zoom and has touch-action none; the shelf itself still zooms.
- The NES gets B and A side by side, as on the real pad. PLAYER_VERSION 36.

**Checks** (WebKit, real touch taps on Super Mario Bros.): on iPad mini sideways and iPhone 14 Pro Max sideways and upright, d-pad right, A, SELECT and MENU all worked (inputs 7, 8 and 2 pressed and released; MENU opened Retro Shelf's menu), with B and A at the same height. Whether the zoom is gone needs a person on an iPad, since emulated touches can't make Safari zoom.

**Ratings:** Ease 9. Not yet played by a person.

## Build 43: Locks come back on Resume (`78e7a1a`)

**From the person playing:** "locking a button and then refreshing and hitting resume don't keep the button locked"; then "keep locks on resume".

**Change:**
- The resume point stores which buttons are locked, and locking or unlocking saves it straight away.
- Tapping Resume locks them again and presses them, with a note ("Y still locked on").
- Start over lets go of every lock and drops them from the save; a different game starts with none. PLAYER_VERSION 37.

**Checks** (WebKit, iPad mini sideways, Super Mario World): Y locked by hold and swipe up and saved as [1]; after a reload, Resume showed, and tapping it left Y locked, outlined, pressed (1:1) and noted. After another reload, Start over left no locks and none saved.

**Ratings:** Ease 9. Not yet played by a person.

## Build 44: Bigger games sideways, Math Blaster taps, numbers after a name (`0566810`)

**From the person playing:** "do a thorough review of responsiveness in multiple browsers and sizes for both the web version of the games and the offline or app versions ... keep the game screen as large as possible while keeping the buttons usable"; New Math Blaster Plus "defaults to gamepad. it shouldn't ... when I switched it to touch, touch didn't work at all"; Oregon Trail Deluxe: after writing a name and pressing OK, "anytime I write numbers, it tries to do letters instead".

**Responsive audit:** 12 game types (SNES, NES, Genesis, GBA, Game Gear, PlayStation, two arcade shapes, the menu, and the DOS gamepad, tap and keyboard) at 32 sizes: the 20 browser sizes from the Atlas Rip study plus 12 home-screen app sizes with the notch, status bar and home-indicator margins, in WebKit and Chrome. The before and after grid is in `~/Documents/retro-shelf-study/responsive/`.

**Found:**
- Sideways, the fixed 200-240 px side columns and the bottom pill row kept the game at 38% of the biggest size that fits on an iPhone SE, 45% in the iPhone 16 app, 52-74% on iPads and 23% in iPad Split View.
- Pills (38 px), sideways L and R (40 px), the ☰ button (40 px) and the DOS Shift key were under Apple's 44-point minimum.
- On the DOS gamepad, Shift overlapped KEYBOARD and MENU on phones, and in the iPad app sideways Enter sat under the status bar.

**Change:**
- Sideways, the game is sized first: as tall as the screen unless the side columns would drop below usable controls (a 130 px d-pad on phones, 160 px on iPads). The pills move under the d-pad and buttons, and each column is centred and scaled to fit.
- The game shape comes from the system (GBA 3:2, Game Boy and Game Gear 10:9, arcade from the driver).
- A nearly square window such as iPad Split View takes whichever layout shows the bigger game.
- Pills, L and R, ☰ and Shift are 44 px or more.
- The DOS gamepad uses the same column rules, and the button stack is measured, so Shift stays clear of the pills.
- DOS tap mode keeps the game inside the safe area.
- Educational DOS games from before 1988 now start in touch mode, not the gamepad.
- Taps measure each game's mouse once: New Math Blaster Plus moves its cursor half as far as asked, so every tap landed short. The first tap now measures it (ignoring twinkling stars) and remembers it per game. A game with no cursor stops trying after three taps. The move out of the corner waits 80 ms, as the first tap sometimes stayed in the corner.
- A word ends when you tap (such as OK) or when the game shows a new screen, so numbers written next are read as numbers. Clearly digit-shaped writing also counts as a number mid-word. PLAYER_VERSION 38.

**Checks (WebKit):**
- Game size sideways, as a share of the best fit: iPhone SE web 38% → 68%, iPhone 16 app 45% → 72%, iPads 52-74% → 57-82%. Upright and desktop stay at 92-100%.
- No control is off screen, under a system bar or overlapping another anywhere in the SNES, GBA, arcade or DOS gamepad runs. Every console control is 44 px or more; sideways iPhone Shift is 39-43 px.
- Math Blaster taps at 10%, 50% and 90% across the screen landed there, with a measured scale of 0.5. Oregon Trail Deluxe measured 1, and the 1990 text Oregon Trail (no cursor) none.
- A 7 written straight after a word: "t" on the same screen, 7 on a new screen.

**Ratings:** Fit 8, Ease 8. Not yet played by a person.

## Build 45: Responsive audit follow-ups (`818d4f7`)

**Full audit of build 44:** 12 game types × 32 sizes × WebKit and Chrome (768 cells). The before and after grid is in `~/Documents/retro-shelf-study/responsive/`.
- Median game size went from 83-98% to 98-100% of the biggest that fits. Phones and iPads sideways went from 48-83% to 53-100%, and the smallest from 22-36% to 30-43% (iPad Split View).
- Small-control warnings went from every cell to none.
- Three things remained:
  - With the DOS keyboard open sideways in the iPad home-screen app, the game started under the status bar. The baseline audit had no check for this.
  - Shift was 39-43 px on sideways iPhones.
  - A bug in the audit itself made the open menu look clipped in the baseline. Its fake safe-area CSS overrode the menu's centring. The baseline was rerun with the fix.

**Change:**
- With the keyboard open sideways, the game starts below the safe-area top.
- Shift is 60 px before scaling, so it is 45 px or more on every phone. PLAYER_VERSION 39.

**Checks:** DOS gamepad and keyboard in WebKit and Chrome at all 32 sizes. Across all 768 cells, nothing is off screen, under a system bar, over the game or overlapping, and no control is under 44 px. Sideways game sizes are unchanged. Still a trade-off:
- Split View keeps the smallest games (30-43%), since the controller needs its own strip in a nearly square window.
- Keyboard keys on the smallest upright phones are 28-29 points wide, as before.

**Ratings:** Fit 9, Ease 8. Not yet played by a person.

## Build 46: Bluetooth controllers, locks inside their buttons (d8fa380)

**Change:**
- New `gamepad.js` reads Bluetooth controllers (PS5, Xbox, Switch Pro, 8BitDo) in the browser's standard layout. It is used by the console and DOS players.
- Buttons are mapped by place, as on each console's own pad. On SNES, ✕ is B, ○ is A, □ is Y and △ is X.
- The left stick works as the d-pad.
- Controllers are hidden from EmulatorJS, MAME and js-dos, so their own default layouts never apply and presses never double. EmulatorJS's default would have put ✕ on the SNES A.
- While a controller is in use, the touch controls step aside and the game takes the screen; a touch brings them back. A small MENU stays.
- MENU gains **Swap controller buttons** once a controller has been used. It is remembered per console. PLAYER_VERSION 40.
- **Locked buttons:** the glow and the 🔒 badge are now drawn inside the button, after a person noticed a locked button's glow covering part of the game. Before, the glow sat 3 px outside the button and the badge 10 px past its corner, and the layout didn't count either.
- **Six-button pads:** arcade and Genesis six-button pads have six 62 px buttons, 4 px apart. Before, arcade buttons overlapped and Genesis X Y Z were 39 px on phones.

**Checks:** a fake standard-layout PS5 controller in headless WebKit (iPhone 15 Pro landscape) and Chrome (iPad Pro 11 landscape), across 25 games:
- **Consoles:** SNES, 2× NES, Genesis 3- and 6-button, GBA, Game Boy, Game Boy Color, TurboGrafx-16, Neo Geo Pocket, Lynx, Master System, SG-1000, Game Gear, Atari 2600 and 7800.
- **LCD and arcade:** Tiger Sonic, Metal Slug, Joust, 1943, Marvel Super Heroes (6 buttons).
- **DOS:** Prince of Persia, Oregon Trail Deluxe, Pac-Man, Wolfenstein 3D.

Results:
- Every button reached the intended console button or key.
- The stick moved right.
- No emulator saw the controller.
- MENU stayed on screen and off the game.
- A touch brought the controls back.
- Game picture with a controller:
  - iPad: 810 → 1042 px wide.
  - iPhone sideways: 422 → 457 px (full height).
  - DOS: 440 → 734 px wide on iPhone and the full 1194 × 834 screen on iPad.
- Swap: hidden until a controller was used. Then ✕ became A and □ became X, and the setting was saved.

**Locked-buttons audit:** 11 console and arcade layouts × 32 sizes × WebKit and Chrome, 704 cells, with every face and shoulder button locked. The grid is in `~/Documents/retro-shelf-study/responsive-locks/`.
- **Old lock style:** 28 of 32 SNES cells had a lock glow or badge over the game, off the screen or under the notch.
- **New lock style:** no cell has a problem with the locks.
- **Six-button pads:** the first full run found 64 cells where Marvel Super Heroes' six arcade buttons overlapped. It also found 14 cells warning that the Genesis Street Fighter II X Y Z were under 44 px.
- **Final run:** no issues and no warnings in all 704 cells.

**Not checked:** a real controller on a real iPhone or iPad. iOS has supported the DualSense since 14.5, but no one has tried one with Retro Shelf yet.

**Ratings:** Fun 9, Ease 9, Fit 10 with a controller. Not yet played by a person.

## Build 47: A word reader for joined handwriting (this commit)

**Change:**
- New word reader in `digits.js` that follows the pen's path instead of splitting the writing into letters. It is two two-way LSTM layers (40 and 56 units) with CTC, in the Keras handwriting example's style, trained in plain JavaScript.
- Training: 12,000 steps on words built from UJI Pen writers 1–50's letters (names, dictionary words and random letters, with varied spacing, slant and size). The best check, at step 10,000, is shipped as float32 in `words-model.json` (427 KB). Scripts are in `scripts/words/`.
- **Choosing a reader:** the per-letter reader keeps a word only when no two letters overlap and every letter is read with at least 90% confidence. Anything else goes to the word reader. Number reading is unchanged.
- No ClozeFormHandwriting student data is in the shipped weights. The fine-tune on it improved students' cursive a little (63.5% character error) but did worse on the "Brian" test, so it was left out.
- PLAYER_VERSION 41.

**Checks:** 600 held-out words from UJI writers 51–60, whom no model trained on, in headless WebKit:

| Reader | Words exactly right |
|---|---|
| Letters one at a time (build 46) | 45.0% |
| Word reader alone | 71.3% |
| Both, as shipped | **73.0%** |

- The same 73% held when letters were written 25, 60 or 120 px tall.
- Switching on spacing alone did worse than the word reader alone: 66–69% at most cut-offs.
- The word reader takes about 27 ms per word in WebKit (67 ms at most).
- **Oregon Trail Deluxe, "Brian" written on the name screen** by 12 UJI writers at three spacings: 11 of 12 right at every spacing (spaced, close, touching), against 9, 10 and 7 of 12 in build 46. Writer 1 still gives BRLAN or BLAN. These writers are among the word reader's training writers, so this checks the whole path through the game more than it checks accuracy.
- **Correction:** an earlier note said the word reader fails on spaced letters. That came from reading the saved samples' rows the wrong way round; it fails on one writer, at every spacing.

**Not checked:** a person's handwriting on a real iPhone or iPad.

**Ratings:** Fun 8, Ease 8, Fit 9 for writing names. Not yet played by a person.
