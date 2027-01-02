const games = [
  { name: "Dino Dash", category: "Arcade", icon: "🦖", a: "#0b7391", b: "#10203d", glow: "rgba(40,220,255,.35)", path: "games/dino-dash/dino-dash.html" },
  { name: "Snake Evolution", category: "Arcade", icon: "🐍", a: "#126b65", b: "#10243b", glow: "rgba(66,255,190,.3)", path: "games/snake-evolution/snake-evolution.html" },
  { name: "Brick Breaker", category: "Arcade", icon: "🧱", a: "#754b9a", b: "#14213d", glow: "rgba(197,111,255,.3)", path: "games/brick-breaker/brick-breaker.html" },
  { name: "Number Merge", category: "Puzzle", icon: "🔢", a: "#236a9c", b: "#16203c", glow: "rgba(75,191,255,.35)", path: "games/number-merge/number-merge.html" },
  { name: "Blockbound", category: "Adventure", icon: "🪓", a: "#555b75", b: "#101c32", glow: "rgba(190,202,255,.25)", path: "games/blockbound/blockbound.html" },
  { name: "Warehouse Master", category: "Puzzle", icon: "📦", a: "#8a653d", b: "#1a243b", glow: "rgba(255,190,100,.28)", path: "#" },
  { name: "Mini Racer", category: "Sports", icon: "🏎️", a: "#a13d51", b: "#18213b", glow: "rgba(255,91,123,.3)", path: "#" },
  { name: "Street Basketball", category: "Sports", icon: "🏀", a: "#9b5a26", b: "#1b2338", glow: "rgba(255,170,75,.3)", path: "games/street-basketball/street-basketball.html" },
  { name: "Penalty Champion", category: "Sports", icon: "⚽", a: "#27785e", b: "#13233b", glow: "rgba(84,255,184,.25)", path: "games/penalty-champion/penalty-champion.html" },
  { name: "Pixel Quest", category: "Adventure", icon: "🗡️", a: "#4e4d9b", b: "#101a35", glow: "rgba(135,135,255,.32)", path: "#" },
  { name: "Dungeon Explorer", category: "Adventure", icon: "🛡️", a: "#70523e", b: "#151e34", glow: "rgba(255,174,105,.28)", path: "#" },
  { name: "Physics Playground", category: "Simulation", icon: "⚛️", a: "#087b9a", b: "#111d39", glow: "rgba(40,220,255,.32)", path: "#" },
  { name: "Angry Trucks", category: "Arcade", icon: "🚚", a: "#b94b36", b: "#33213c", glow: "rgba(255,110,75,.35)", path: "games/angry-trucks/angry-trucks.html" },
  { name: "Ultimate Fighters", category: "Arcade", icon: "🥊", a: "#a52c45", b: "#17152f", glow: "rgba(255,65,100,.4",path: "games/ultimate-fighters/ultimate-fighters.html" },
  { name: "Survivor Arena", category: "Arcade", icon: "⚡", a: "#247c9f", b: "#101b39", glow: "rgba(92,231,244,.36)", path: "https://rrddgames-ultimate-fighters-v9.surepartridge2049.chatgpt.site/play", online: "https://rrddgames-ultimate-fighters-v9.surepartridge2049.chatgpt.site/play£online" }
];

const grid = document.querySelector("#game-grid");
const search = document.querySelector("#game-search");
const empty = document.querySelector("#empty-state");
const count = document.querySelector("#game-count");
let activeCategory = "All";

function renderGames() {
  const term = search.value.trim().toLowerCase();
  const visible = games.filter(game =>
    (activeCategory === "All" || game.category === activeCategory) &&
    game.name.toLowerCase().includes(term)
  );

  grid.innerHTML = visible.map(game => `
    ${game.online ? '<div style="position:relative">' : ''}

    <a class="game-card" href="${game.path}" aria-label="Open ${game.name}">
      <div class="game-art" style="--art-a:${game.a};--art-b:${game.b};--glow:${game.glow}">
        <span class="game-icon" aria-hidden="true">${game.icon}</span>
      </div>
      <p class="game-name">${game.name}</p>
      <p class="game-category">${game.category}</p>
    </a>

    ${game.online ? `
      <a href="${game.online}" style="
        position:absolute;
        top:8px;
        right:8px;
        z-index:2;
        background:#071322;
        color:#84edff;
        border:1px solid #35dafb;
        border-radius:7px;
        font:700 12px Arial;
        text-decoration:none;
        padding:10px 9px;">
        ONLINE 1v1 ↗
      </a>
    </div>` : ''}
  `).join("");

  empty.hidden = visible.length !== 0;
  count.textContent = `${visible.length} ${visible.length === 1 ? "GAME" : "GAMES"}`;
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderGames();
  });
});

search.addEventListener("input", renderGames);
renderGames();
