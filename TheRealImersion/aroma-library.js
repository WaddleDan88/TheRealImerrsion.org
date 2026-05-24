const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const searchInput = document.querySelector("#terpene-search");
const filterButtons = document.querySelectorAll(".filter-button");
const terpeneGrid = document.querySelector("#terpene-grid");
const emptyState = document.querySelector("#empty-state");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);

const terpenes = [
  ["Myrcene", "calm", 92, ["earthy", "mango", "clove", "musk"], "A common cannabis terpene tied to heavy earthy and herbal aromas.", ["Granddaddy Purple", "Blue Dream", "OG Kush"], ["Often described as relaxing in consumer reports.", "Also found in mango, thyme, and lemongrass."]],
  ["Limonene", "bright", 42, ["lemon", "orange peel", "citrus", "clean"], "A sharp citrus terpene that gives some cultivars a lemon-rind scent.", ["Super Lemon Haze", "Wedding Cake", "Do-Si-Dos"], ["Commonly associated with an uplifting aroma profile.", "Also found in citrus fruit peels."]],
  ["Alpha-Pinene", "herbal", 138, ["pine", "forest", "rosemary", "resin"], "A crisp terpene known for fresh pine and evergreen notes.", ["Jack Herer", "Blue Dream", "Dutch Treat"], ["Frequently discussed for clear, fresh scent profiles.", "Also found in pine needles, rosemary, and basil."]],
  ["Beta-Caryophyllene", "spice", 18, ["pepper", "wood", "spice", "clove"], "A peppery terpene studied because it can interact with CB2 receptors.", ["GSC", "Sour Diesel", "Bubba Kush"], ["Creates a warm cracked-pepper edge.", "Also found in black pepper, cloves, and cinnamon."]],
  ["Linalool", "calm", 284, ["lavender", "floral", "soft spice", "sweet"], "A floral terpene best known for lavender-like scent.", ["LA Confidential", "Amnesia Haze", "Lavender"], ["Often connected with calming aroma experiences.", "Also found in lavender, mint, and coriander."]],
  ["Humulene", "herbal", 74, ["hops", "wood", "earth", "herbs"], "A woody, hoppy terpene that can smell dry and herbal.", ["White Widow", "Girl Scout Cookies", "Headband"], ["Gives some flower a beer-hop character.", "Also found in hops, sage, and ginseng."]],
  ["Terpinolene", "bright", 172, ["fresh", "tea tree", "apple", "floral"], "A complex terpene with bright herbal and lightly fruity notes.", ["Jack Herer", "Ghost Train Haze", "Golden Goat"], ["Can smell fresh, sharp, and slightly sweet.", "Also found in tea tree, nutmeg, and apples."]],
  ["Ocimene", "bright", 154, ["sweet herbs", "mint", "citrus", "green"], "A sweet green terpene that adds airy brightness.", ["Strawberry Cough", "Clementine", "Golden Pineapple"], ["Often reads as light, sweet, and fresh.", "Also found in mint, parsley, orchids, and kumquats."]],
  ["Bisabolol", "calm", 52, ["chamomile", "honey", "floral", "soft wood"], "A gentle floral terpene with a chamomile-like character.", ["Harle-Tsu", "ACDC", "Pink Kush"], ["Known for a soft cosmetic-like aroma.", "Also found in chamomile and candeia trees."]],
  ["Geraniol", "bright", 334, ["rose", "fruit", "sweet", "floral"], "A rosy terpene that can smell sweet, floral, and fruity.", ["Afghani", "Amnesia Haze", "Black Cherry Soda"], ["Adds perfume-like floral brightness.", "Also found in roses, geraniums, and lemons."]],
  ["Nerolidol", "calm", 32, ["wood", "jasmine", "tea", "bark"], "A woody floral terpene with a deeper tea-like aroma.", ["Skywalker OG", "Island Sweet Skunk", "Jack Herer"], ["Often smells woody, soft, and slightly tropical.", "Also found in jasmine, tea tree, and ginger."]],
  ["Eucalyptol", "herbal", 184, ["eucalyptus", "mint", "cool", "sharp"], "A cool minty terpene with a clean, sharp scent.", ["Super Silver Haze", "Bubba Kush", "Headband"], ["Usually appears in smaller amounts in cannabis.", "Also found in eucalyptus, bay leaves, and sage."]],
].map(([name, profile, hue, aromas, summary, examples, notes]) => ({ name, profile, hue, aromas, summary, examples, notes }));

function cardTemplate(terpene) {
  return `
    <article class="terpene-card" style="--hue: ${terpene.hue}">
      <span class="profile">${terpene.profile}</span>
      <h2>${terpene.name}</h2>
      <p class="summary">${terpene.summary}</p>
      <div class="chip-row">${terpene.aromas.map((aroma) => `<span class="chip">${aroma}</span>`).join("")}</div>
      <h3>Often Seen In</h3>
      <ul>${terpene.examples.map((example) => `<li>${example}</li>`).join("")}</ul>
      <h3>Specific Notes</h3>
      <ul>${terpene.notes.map((note) => `<li>${note}</li>`).join("")}</ul>
    </article>
  `;
}

function renderCards() {
  const activeFilter = document.querySelector(".filter-button.active").dataset.filter;
  const searchTerm = searchInput.value.trim().toLowerCase();
  const matches = terpenes.filter((terpene) => {
    const text = [terpene.name, terpene.profile, terpene.summary, ...terpene.aromas, ...terpene.examples, ...terpene.notes].join(" ").toLowerCase();
    return (activeFilter === "all" || terpene.profile === activeFilter) && text.includes(searchTerm);
  });

  terpeneGrid.innerHTML = matches.map(cardTemplate).join("");
  emptyState.hidden = matches.length > 0;
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  renderCards();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderCards();
  });
});

searchInput.addEventListener("input", renderCards);
logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
