RRDDGAMES — SURVIVOR ARENA (BUILD 02)

CONTENTS
  games/survivor-arena/index.html

INSTALLATION
1. Extract this ZIP into the root folder of your RRDDGames website.
2. Keep the folder path exactly as shown above.
3. Add the following entry to your homepage's existing games array:

{
  name: "Survivor Arena",
  category: "Arcade",
  icon: "⚡",
  a: "#5ce7f4",
  b: "#10203d",
  glow: "rgba(70,220,255,.35)",
  path: "games/survivor-arena/index.html"
},

FEATURES
- Four campaign stages with increasing difficulty.
- Five pilot appearances; cosmetic skins unlock as stages are cleared.
- Stage and appearance selections are saved in localStorage.
- Automatic targeting, enemy waves, XP pickups, upgrades and boss encounters.
- A final boss appears at 05:30. Defeat it before 06:00 to clear the stage.
- Keyboard and mobile joystick controls.

CONTROLS
- Move: WASD or arrow keys.
- Pause / resume: P, Escape or the pause button.
- Mobile: virtual joystick and pause button.

NOTES
- This is a self-contained HTML game; no external game engine is required.
- Google Fonts are requested for typography; system fonts are used as fallbacks.
- Progress is stored locally in the browser used to play the game.
