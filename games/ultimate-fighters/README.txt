RRDDGames — Ultimate Fighters

INSTALLATION
1. Copy the entire "ultimate-fighters" folder into your existing RRDDGames/games/ folder.
2. Make sure the HTML file is at:
   games/ultimate-fighters/ultimate-fighters.html
3. Add this object to the end of the existing `games` array in your main JavaScript:

  {
    name: "Ultimate Fighters",
    category: "Arcade",
    icon: "🥊",
    a: "#a52c45",
    b: "#17152f",
    glow: "rgba(255,65,100,.4)",
    path: "games/ultimate-fighters/ultimate-fighters.html"
  }

CONTROLS — PLAYER 1
A / D = move left / right
W = jump
S = crouch
I = block
J = punch
K = kick
L = special attack (requires 35% energy; at 100% it becomes an ultimate)

CONTROLS — PLAYER 2 (VERSUS)
Arrow keys = move / jump / crouch
0 = block
1 = punch
2 = kick
3 = special attack

NOTES
- The game is self-contained and uses Canvas drawing; no image or audio files are required.
- Sound effects are synthesised in the browser and can be toggled off.
- The top-right MAIN GAMES link returns to ../../index.html.
- Three arenas are included. Their props can be broken by projectiles.
