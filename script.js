// ===== I TUOI ARTICOLI =====
// Per aggiungere un articolo copia un blocco { ... } e cambia i dati.
// "id": solo lettere minuscole, numeri e trattini, diverso per ogni articolo.
// "date": formato AAAA-MM-GG.
const POSTS = [
  {
    id: "benvenuto",
    title: "Benvenuto nel mio blog",
    date: "2026-12-07",
    summary: "Il primo articolo del mio nuovo blog creato con HTML, CSS e JavaScript.",
    content: `
      <p>Questo è il primo articolo del mio blog, pubblicato con <strong>GitHub Pages</strong>.</p>
      <h2>Cosa troverai qui</h2>
      <ul>
        <li>Articoli su ciò che mi appassiona</li>
        <li>Guide e appunti</li>
        <li>Riflessioni personali</li>
      </ul>
      <p>A presto!</p>
    `
  }
];

// ===== DA QUI IN GIÙ NON SERVE MODIFICARE =====

function formatDate(iso) {
  const parts = iso.split("-");
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

function sortedPosts() {
  return POSTS.slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });
}

function renderList(filter) {
  const list = document.getElementById("post-list");
  if (!list) return;

  const text = (filter || "").toLowerCase().trim();
  const posts = sortedPosts().filter(function (p) {
    return (p.title + " " + p.summary).toLowerCase().includes(text);
  });

  list.innerHTML = "";

  if (posts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Nessun articolo trovato.";
    list.appendChild(empty);
    return;
  }

  posts.forEach(function (p) {
    const card = document.createElement("div");
    card.className = "post-card";

    const h2 = document.createElement("h2");
    const link = document.createElement("a");
    link.href = "post.html?id=" + encodeURIComponent(p.id);
    link.textContent = p.title;
    h2.appendChild(link);

    const date = document.createElement("span");
    date.className = "date";
    date.textContent = formatDate(p.date);

    const summary = document.createElement("p");
    summary.textContent = p.summary;

    card.appendChild(h2);
    card.appendChild(date);
    card.appendChild(summary);
    list.appendChild(card);
  });
}

function renderPost() {
  const article = document.getElementById("post");
  if (!article) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const post = POSTS.find(function (p) {
    return p.id === id;
  });

  if (!post) {
    article.innerHTML = "<h1>Articolo non trovato</h1><p>L'articolo che cerchi non esiste.</p>";
    document.title = "Articolo non trovato - Il mio blog";
    return;
  }

  document.title = post.title + " - Il mio blog";

  const h1 = document.createElement("h1");
  h1.textContent = post.title;

  const date = document.createElement("span");
  date.className = "date";
  date.textContent = formatDate(post.date);

  const body = document.createElement("div");
  body.innerHTML = post.content;

  article.appendChild(h1);
  article.appendChild(date);
  article.appendChild(body);
}

document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  renderList("");
  renderPost();

  const search = document.getElementById("search");
  if (search) {
    search.addEventListener("input", function () {
      renderList(search.value);
    });
  }
});
