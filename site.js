"use strict";

document.documentElement.classList.add("js");

const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");
const groups = document.querySelectorAll(".group");

function applyFilter(filter) {
  let shown = 0;
  for (const card of cards) {
    const match = filter === "all" || card.dataset.tags.split(" ").includes(filter);
    card.hidden = !match;
    if (match) shown++;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector(".card:not([hidden])");
  }
  for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.filter === filter));
  document.getElementById("empty").hidden = shown > 0;
  document.getElementById("count").textContent = `${shown} projects shown`;
}

for (const b of buttons) b.addEventListener("click", () => applyFilter(b.dataset.filter));

// A tap turns a box over on screens without hover; links still work as links.
for (const card of cards) {
  card.addEventListener("click", (e) => {
    if (!e.target.closest("a")) card.classList.toggle("flipped");
  });
}

// Refresh star counts from GitHub; the numbers in the page are the fallback.
fetch("https://api.github.com/users/mottipython/repos?per_page=100", {
  headers: { Accept: "application/vnd.github+json" },
  referrerPolicy: "no-referrer",
  credentials: "omit",
})
  .then((r) => (r.ok ? r.json() : []))
  .then((repos) => {
    const stars = new Map(repos.map((r) => [r.name, r.stargazers_count]));
    for (const card of cards) {
      const n = stars.get(card.dataset.repo);
      const el = card.querySelector("[data-stars]");
      if (!el || typeof n !== "number") continue;
      el.textContent = `★ ${n}`;
      el.hidden = n === 0;
    }
  })
  .catch(() => {});
