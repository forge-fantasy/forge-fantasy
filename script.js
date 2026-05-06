function createStarfield() {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let stars = [];
  let shootingStars = [];
  let lastTime = 0;
  let nextShootingStar = 900;

  if (!context) {
    return;
  }

  canvas.className = "starfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  function randomStar() {
    return {
      x: (Math.random() - 0.5) * width,
      y: (Math.random() - 0.5) * height,
      z: Math.random() * width,
      size: 0.8 + Math.random() * 1.9,
      shimmer: Math.random() * Math.PI * 2,
      speed: 0.18 + Math.random() * 0.42
    };
  }

  function resize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    stars = Array.from({ length: Math.min(130, Math.floor(width / 9)) }, randomStar);
  }

  function addShootingStar() {
    shootingStars.push({
      x: Math.random() * width * 0.75,
      y: 40 + Math.random() * height * 0.35,
      length: 120 + Math.random() * 110,
      speed: 8 + Math.random() * 5,
      life: 0,
      maxLife: 42 + Math.random() * 24
    });
  }

  function drawStar(star, time) {
    star.z -= star.speed;

    if (star.z <= 1) {
      Object.assign(star, randomStar(), { z: width });
    }

    const scale = width / star.z;
    const x = star.x * scale + width / 2;
    const y = star.y * scale + height / 2;

    if (x < -20 || x > width + 20 || y < -20 || y > height + 20) {
      Object.assign(star, randomStar(), { z: width });
      return;
    }

    const shimmer = 0.45 + Math.sin(time * 0.004 + star.shimmer) * 0.35;
    const radius = Math.max(0.4, star.size * scale * 0.08);

    context.beginPath();
    context.fillStyle = `rgba(255, 238, 186, ${Math.min(0.95, shimmer)})`;
    context.shadowBlur = 10 + shimmer * 12;
    context.shadowColor = "rgba(236, 199, 115, 0.75)";
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  function drawShootingStars() {
    shootingStars = shootingStars.filter((star) => star.life < star.maxLife);

    shootingStars.forEach((star) => {
      const progress = star.life / star.maxLife;
      const x = star.x + star.speed * star.life;
      const y = star.y + star.speed * star.life * 0.42;
      const opacity = Math.sin(progress * Math.PI);

      context.beginPath();
      context.strokeStyle = `rgba(255, 240, 190, ${opacity})`;
      context.lineWidth = 2;
      context.shadowBlur = 18;
      context.shadowColor = "rgba(213, 162, 83, 0.9)";
      context.moveTo(x, y);
      context.lineTo(x - star.length, y - star.length * 0.42);
      context.stroke();
      star.life += 1;
    });
  }

  function animate(time = 0) {
    const elapsed = time - lastTime;

    lastTime = time;
    context.clearRect(0, 0, width, height);
    context.shadowBlur = 0;
    stars.forEach((star) => drawStar(star, time));

    if (!prefersReducedMotion) {
      nextShootingStar -= elapsed;

      if (nextShootingStar <= 0) {
        addShootingStar();
        nextShootingStar = 1800 + Math.random() * 2400;
      }

      drawShootingStars();
      window.requestAnimationFrame(animate);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  animate();
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function makeName(data) {
  if (!data || data.length === 0) {
    return { name: "" };
  }
  if (Array.isArray(data)) {
    const item = pick(data);
    return {
      name: item.name
    };
  }
  return {
    name: data.first ? `${pick(data.first)}` : ""
  };
}

function setCopyLabel(button, text) {
  if (!button) return;
  const original = button.textContent;
  button.textContent = text;
  window.setTimeout(() => {
    button.textContent = original;
  }, 1400);
}

// Favorites logic
let favorites = JSON.parse(localStorage.getItem('forgeFavorites') || '[]');

function saveFavorite(name) {
  if (!favorites.find(f => f.name === name)) {
    favorites.push({ name });
    localStorage.setItem('forgeFavorites', JSON.stringify(favorites));
  }
}

function removeFavorite(name) {
  favorites = favorites.filter(f => f.name !== name);
  localStorage.setItem('forgeFavorites', JSON.stringify(favorites));
  renderFavorites();
}

// Build Modal UI
function setupFavoritesModal() {
  const modalHTML = `
    <div class="modal-overlay" id="favModal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Saved Names</h2>
          <button class="close-modal" id="closeFavModal">&times;</button>
        </div>
        <div id="favList"></div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  document.getElementById('closeFavModal').addEventListener('click', () => {
    document.getElementById('favModal').classList.remove('active');
  });

  // Close on outside click
  document.getElementById('favModal').addEventListener('click', (e) => {
    if (e.target.id === 'favModal') {
      e.target.classList.remove('active');
    }
  });
  
  // Attach nav buttons
  const navBtns = document.querySelectorAll('.nav-favorites');
  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      renderFavorites();
      document.getElementById('favModal').classList.add('active');
    });
  });
}

function renderFavorites() {
  const list = document.getElementById('favList');
  if (favorites.length === 0) {
    list.innerHTML = '<div class="empty-fav">No saved names yet. Click the ★ Save button to keep your favorites here!</div>';
    return;
  }

  list.innerHTML = favorites.map(fav => `
    <div class="fav-item">
      <div class="fav-name">
        ${fav.name}
        <button class="fav-remove" data-name="${fav.name.replace(/"/g, '&quot;')}">Remove</button>
      </div>
      </div>
  `).reverse().join('');

  list.querySelectorAll('.fav-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      removeFavorite(e.target.dataset.name);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createStarfield();
  setupFavoritesModal();

  const type = document.body.dataset.generator;
  if (!type) return; // Not on a generator page

  const result = document.querySelector("#nameResult");
      const generateButton = document.querySelector("#generateBtn");
  const copyButton = document.querySelector("#copyBtn");
  const saveMainBtn = document.querySelector("#saveBtn");
  const bulkContainer = document.querySelector("#bulkResults");

  if (!result || !generateButton) return;

  let currentData = null;
  let currentMainName = null;

  // Load data dynamically
  fetch(`../data/${type}.json`)
    .then(res => res.json())
    .then(data => {
      currentData = data;
      generate();
    })
    .catch(err => console.error("Error loading generator data", err));

  function generate() {
    if (!currentData) return;

    // Generate main featured name
    currentMainName = makeName(currentData);
    result.textContent = currentMainName.name;

    // Generate 9 bulk names
    if (bulkContainer) {
      const bulkNames = [];
      for (let i = 0; i < 9; i++) {
        bulkNames.push(makeName(currentData));
      }

      bulkContainer.innerHTML = bulkNames.map((n, i) => `
        <div class="bulk-item">
          <div class="bulk-name" id="bulkName${i}" title="Click to view details">${n.name}</div>
          <div class="bulk-actions">
            <button class="secondary" id="bulkCopy${i}">Copy</button>
            <button class="secondary" id="bulkSave${i}">★ Save</button>
          </div>
        </div>
      `).join('');

      // Attach event listeners for bulk names
      bulkNames.forEach((n, i) => {
        document.getElementById(`bulkName${i}`).addEventListener('click', () => {
          currentMainName = n;
          result.textContent = n.name;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        document.getElementById(`bulkCopy${i}`).addEventListener('click', (e) => {
           const text = `Name: ${n.name}`;
           navigator.clipboard.writeText(text).then(() => setCopyLabel(e.target, 'Copied')).catch(() => setCopyLabel(e.target, 'Failed'));
        });
        document.getElementById(`bulkSave${i}`).addEventListener('click', (e) => {
           saveFavorite(n.name);
           setCopyLabel(e.target, 'Saved!');
        });
      });
    }
  }

  generateButton.addEventListener("click", generate);

  copyButton?.addEventListener("click", async (e) => {
    if (!currentMainName) return;
    const text = `Name: ${currentMainName.name}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel(e.target, "Copied");
    } catch {
      setCopyLabel(e.target, "Select to copy");
    }
  });

  saveMainBtn?.addEventListener("click", (e) => {
    if (currentMainName) {
      saveFavorite(currentMainName.name);
      setCopyLabel(e.target, 'Saved!');
    }
  });
});
