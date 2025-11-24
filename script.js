// MATRIX EFFECT
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");
canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "abcdefghijklmnopqrstuvwxyz0123456789";
const matrix = letters.split("");
const fontSize = 14;
const columns = canvas.width / fontSize;

let drops = [];
for (let x = 0; x < columns; x++) drops[x] = 1;

function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#0affef";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = matrix[Math.floor(Math.random() * matrix.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 40);

// LOAD DATA.JSON
let categories = {};

fetch("data.json")
  .then(res => res.json())
  .then(data => {
    categories = data;
    renderCategories();
  });

// RENDER
function renderCategories(filter = "") {
  const container = document.getElementById("categoriesContainer");
  container.innerHTML = "";

  for (const category in categories) {
    const items = categories[category].filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase()) ||
      item.desc.toLowerCase().includes(filter.toLowerCase())
    );

    if (items.length === 0) continue;

    const div = document.createElement("div");
    div.className = "category";

    let html = `<h2>${category}</h2>`;

    items.forEach(item => {
      html += `
        <div class="item">
          <h3>${item.name}</h3>
          <a href="${item.link}" target="_blank">Visitar</a>
          <p>${item.desc}</p>
        </div>
      `;
    });

    div.innerHTML = html;
    container.appendChild(div);
  }
}

// SEARCH FILTER
document.getElementById("searchInput").addEventListener("input", (e) => {
  renderCategories(e.target.value);
});
