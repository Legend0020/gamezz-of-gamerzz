
const games = [
  {
    title: "Neon Racer",
    category: "Racing",
    description: "Dodge traffic, master the road and chase your high score.",
    folder: "games/neon-racer/",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    tag: "PLAYABLE NOW"
  },
  {
    title: "Star Catcher",
    category: "Arcade",
    description: "Catch shining stars and test your reflexes in this arcade challenge.",
    folder: "games/star-catcher/",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
    tag: "PLAYABLE NOW"
  },
  {
    title: "Memory Match",
    category: "Puzzle",
    description: "Flip the cards, find matching pairs and sharpen your memory.",
    folder: "games/memory-match/",
    image: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=900&q=80",
    tag: "PLAYABLE NOW"
  },
  {
    title: "Spend the Billionaire's Money",
    category: "Arcade",
    description: "Spend a fictional $700 billion fortune on cars, mansions, jets, islands and more!",
    folder: "games/spend-the-billionaire/",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    tag: "PLAYABLE NOW"
  },
  {
    title: "Supermarket Tycoon",
    category: "Arcade",
    description: "Stock shelves, set prices, hire staff and build your own supermarket empire.",
    folder: "games/supermarket-tycoon/",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
    tag: "NEW GAME"
  }
];

const grid = document.querySelector("#game-grid");
const search = document.querySelector("#game-search");
const empty = document.querySelector("#empty-state");
let activeCategory = "All";

function renderGames() {
  const term = search.value.trim().toLowerCase();
  const visible = games.filter(game =>
    (activeCategory === "All" || game.category === activeCategory) &&
    (game.title.toLowerCase().includes(term) ||
     game.description.toLowerCase().includes(term))
  );

  grid.innerHTML = visible.map(game => `
    <article class="game-card">
      <div class="game-art">
        <img src="${game.image}" alt="${game.title} game artwork" loading="lazy"
             onerror="this.style.display='none'">
        <span class="game-art-tag">${game.category.toUpperCase()}</span>
      </div>
      <div class="game-info">
        <div class="game-meta"><span>${game.category.toUpperCase()}</span><span>● ${game.tag}</span></div>
        <h3>${game.title}</h3>
        <p>${game.description}</p>
        <a class="play-link" href="${game.folder}index.html">PLAY GAME <span>↗</span></a>
      </div>
    </article>
  `).join("");
  empty.hidden = visible.length !== 0;
}

search.addEventListener("input", renderGames);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderGames();
  });
});

document.querySelectorAll("[data-pick-category]").forEach(tile => {
  tile.addEventListener("click", () => {
    const category = tile.dataset.pickCategory;
    document.querySelectorAll(".filter").forEach(button => {
      button.classList.toggle("active", button.dataset.category === category);
    });
    activeCategory = category;
    renderGames();
  });
});

const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.addEventListener("keydown", event => {
  if (event.key === "/" && document.activeElement !== search) {
    event.preventDefault();
    search.focus();
  }
});

document.querySelector("#game-count").textContent = String(games.length).padStart(2, "0");
document.querySelector("#year").textContent = new Date().getFullYear();
renderGames();
