const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const historyTimeline = document.querySelector("#history-timeline");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);

const eras = [
  {
    year: "Pre-1937",
    label: "Medicines and local bans",
    anti: "States and cities began restricting cannabis amid anxieties about immigration, labor, intoxication, and public order.",
    pro: "Cannabis also existed in medical and industrial contexts, including preparations known to pharmacists and physicians.",
  },
  {
    year: "1937",
    label: "Marihuana Tax Act",
    anti: "Federal policy used tax and registration controls to make legal cannabis activity extremely difficult.",
    pro: "Critics later argued the campaign leaned on fear, stigma, and racialized narratives more than balanced science.",
  },
  {
    year: "1950s",
    label: "Punitive escalation",
    anti: "Federal penalties hardened as marijuana was linked rhetorically to narcotics, crime, and moral danger.",
    pro: "Civil-liberties voices questioned whether punishment matched the actual harms of possession and use.",
  },
  {
    year: "1970",
    label: "Controlled Substances Act",
    anti: "Marijuana entered Schedule I, reinforcing the claim that it had high abuse potential and no accepted medical use under federal law.",
    pro: "Reformers argued the scheduling decision froze research and ignored emerging debates about relative harm.",
  },
  {
    year: "1990s",
    label: "Medical cannabis returns",
    anti: "Opponents warned that medical programs could become a pathway to broad recreational access.",
    pro: "Patients and caregivers pushed medical cannabis into law as a relief, appetite, nausea, pain, and dignity issue.",
  },
  {
    year: "2010s-2020s",
    label: "State legalization era",
    anti: "Public-health critics focused on commercialization, youth access, potency, impaired driving, and mental-health concerns.",
    pro: "Reformers emphasized regulation, lab testing, adult choice, tax revenue, expungement, and ending unequal enforcement.",
  },
];

function renderHistory() {
  historyTimeline.innerHTML = eras.map((era) => `
    <section class="era-row">
      <div class="era-year">
        <strong>${era.year}</strong>
        <p>${era.label}</p>
      </div>
      <div class="era-side anti">
        <span>Anti-weed current</span>
        <strong>Restriction argument</strong>
        <p>${era.anti}</p>
      </div>
      <div class="era-side pro">
        <span>Pro-weed current</span>
        <strong>Reform argument</strong>
        <p>${era.pro}</p>
      </div>
    </section>
  `).join("");
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  renderHistory();
}

logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
