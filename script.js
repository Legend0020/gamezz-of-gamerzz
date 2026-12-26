
const games = [
  {
    title: "Neon Racer",
    category: "Racing",
    description: "Dodge traffic and become a racing champion!",
    folder: "games/neon-racer/",
    symbol: "🏎️",
    tag: "PLAYABLE NOW"
  },
  {
    title: "Star Catcher",
    category: "Arcade",
    description: "Catch stars and avoid meteors!",
    folder: "games/star-catcher/",
    symbol: "🌟",
    tag: "PLAYABLE NOW"
  },
  {
    title: "Memory Match",
    category: "Puzzle",
    description: "Find all matching pairs!",
    folder: "games/memory-match/",
    symbol: "🧠",
    tag: "PLAYABLE NOW"
  }
];

const grid = document.querySelector("#game-grid");
const search = document.querySelector("#game-search");
const empty = document.querySelector("#empty-state");
let activeCategory = "All";

function renderGames() {
  const term = search.value.trim().toLowerCase();

  const visible = games.filter(game =>
    (activeCategory === "All" ||
     game.category === activeCategory) &&
    (game.title.toLowerCase().includes(term) ||
     game.description.toLowerCase().includes(term))
  );

  grid.innerHTML = visible.map(game => `
    <article class="game-card">
      <div class="game-art ${game.category === "Arcade" || game.category === "Puzzle" ? "arcade" : ""}">
        <span class="art-symbol">${game.symbol}</span>
      </div>
      <div class="game-info">
        <div class="game-meta">
          <span>${game.category.toUpperCase()}</span>
          <span>${game.tag}</span>
        </div>
        <h3>${game.title}</h3>
        <p>${game.description}</p>
        <a class="play-link"
           href="${game.folder}index.html">
           PLAY GAME <span>↗</span>
        </a>
      </div>
    </article>
  `).join("");

  empty.hidden = visible.length !== 0;
}

search.addEventListener("input", renderGames);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")
      .classList.remove("active");

    button.classList.add("active");
    activeCategory = button.dataset.category;

    renderGames();
  });
});

document.querySelector("#game-count").textContent =
  String(games.length).padStart(2, "0");

document.querySelector("#year").textContent =
  new Date().getFullYear();

renderGames();
