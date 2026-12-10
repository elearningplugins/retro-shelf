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
| 4. Tap mode for point-and-click games; clicks and drags that register | this commit | 8 | 8 | 8 | 9 |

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

## Build 4: Tap mode for point-and-click games; clicks and drags that register (this commit)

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
