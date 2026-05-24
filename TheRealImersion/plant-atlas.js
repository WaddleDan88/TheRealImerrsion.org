const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const partGrid = document.querySelector("#part-grid");
const plantPhoto = document.querySelector("#plant-photo");
const photoFallback = document.querySelector("#photo-fallback");
const plantImageInput = document.querySelector("#plant-image-input");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);
const PLANT_IMAGE_KEY = "madurositePlantImage";

const plantParts = [
  {
    name: "Roots",
    tag: "foundation",
    hue: 38,
    summary: "Roots anchor the plant and absorb water and dissolved nutrients from the growing medium.",
    details: ["Support plant stability.", "Help regulate water uptake.", "Healthy roots influence overall vigor."],
  },
  {
    name: "Stem",
    tag: "structure",
    hue: 104,
    summary: "The stem is the central support system that moves water, nutrients, and sugars through the plant.",
    details: ["Keeps the canopy upright.", "Connects roots to leaves and flowers.", "Thicker stems often support heavier flower sites."],
  },
  {
    name: "Nodes",
    tag: "branch points",
    hue: 82,
    summary: "Nodes are points where branches, leaves, and flower sites emerge from the stem.",
    details: ["Useful for identifying plant structure.", "Where branching patterns develop.", "Important visual landmarks on the plant."],
  },
  {
    name: "Fan Leaves",
    tag: "solar panels",
    hue: 128,
    summary: "Fan leaves are the large leaves most people recognize. They capture light for photosynthesis.",
    details: ["Help power plant growth.", "Can show visible stress or nutrient issues.", "Not usually the resin-rich part people mean by bud."],
  },
  {
    name: "Sugar Leaves",
    tag: "resin leaves",
    hue: 142,
    summary: "Sugar leaves are smaller leaves near the flower that can collect visible resin.",
    details: ["Often appear frosty near mature flowers.", "May be trimmed from finished flower.", "Can carry aroma and resin depending on the plant."],
  },
  {
    name: "Flowers / Buds",
    tag: "flower clusters",
    hue: 92,
    summary: "Buds are clusters of flower structures and are usually the part harvested for aroma and cannabinoids.",
    details: ["Can contain bracts, pistils, sugar leaves, and trichomes.", "Aroma, density, color, and moisture vary widely.", "Lab testing tells more than looks alone."],
  },
  {
    name: "Pistils",
    tag: "hairs",
    hue: 28,
    summary: "Pistils are hair-like structures that can appear white, orange, red, or brown as flowers mature.",
    details: ["Often visible on buds.", "Color changes can be part of maturation.", "They are not the same as trichomes."],
  },
  {
    name: "Trichomes",
    tag: "resin glands",
    hue: 54,
    summary: "Trichomes are tiny resin glands that can hold cannabinoids, terpenes, and other compounds.",
    details: ["Create the frosty look on flower.", "Strongly tied to aroma and resin content.", "Tiny and best viewed with magnification."],
  },
  {
    name: "Seeds",
    tag: "reproduction",
    hue: 44,
    summary: "Seeds form when pollination occurs. Seeded flower has a different texture and use profile than seedless flower.",
    details: ["Contain plant genetics.", "Can appear inside mature flowers.", "Seed presence can affect final flower quality."],
  },
];

function renderParts() {
  partGrid.innerHTML = plantParts.map((part) => `
    <article class="part-card" style="--hue: ${part.hue}">
      <span>${part.tag}</span>
      <h2>${part.name}</h2>
      <p>${part.summary}</p>
      <ul>
        ${part.details.map((detail) => `<li>${detail}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function showPhoto(src) {
  if (src && plantPhoto.src !== src) {
    plantPhoto.src = src;
  }

  plantPhoto.hidden = false;
  photoFallback.hidden = true;
}

function showFallback() {
  plantPhoto.hidden = true;
  photoFallback.hidden = false;
}

function setupPlantPhoto() {
  const savedImage = localStorage.getItem(PLANT_IMAGE_KEY);

  if (savedImage) {
    showPhoto(savedImage);
    return;
  }

  plantPhoto.addEventListener("load", () => showPhoto(), { once: true });
  plantPhoto.addEventListener("error", showFallback, { once: true });

  if (plantPhoto.complete) {
    if (plantPhoto.naturalWidth > 0) {
      showPhoto();
    } else {
      showFallback();
    }
  }
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  renderParts();
  setupPlantPhoto();
}

plantImageInput.addEventListener("change", () => {
  const file = plantImageInput.files[0];

  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    localStorage.setItem(PLANT_IMAGE_KEY, reader.result);
    showPhoto(reader.result);
  });
  reader.readAsDataURL(file);
});

logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
