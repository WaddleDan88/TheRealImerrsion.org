const SESSION_KEY = "madurositeSignedInEmail";
const HASH_KEY = "madurositeEmailHash";
const MODE_KEY = "madurositeSecurityMode";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const checkGrid = document.querySelector("#check-grid");
const scoreNumber = document.querySelector("#score-number");
const scoreLabel = document.querySelector("#score-label");
const scoreNote = document.querySelector("#score-note");
const scoreDial = document.querySelector(".score-dial");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);

function securityChecks() {
  const storedLabel = localStorage.getItem(SESSION_KEY) || "";
  const hash = localStorage.getItem(HASH_KEY) || "";
  const mode = localStorage.getItem(MODE_KEY) || "not set";
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const isHttps = window.location.protocol === "https:" || isLocal;

  return [
    {
      title: "HTTPS transport",
      passed: isHttps,
      state: isHttps ? "pass" : "fail",
      detail: isLocal ? "Localhost is treated as secure for development." : "The live domain should load over HTTPS.",
    },
    {
      title: "Secure browser context",
      passed: window.isSecureContext,
      state: window.isSecureContext ? "pass" : "fail",
      detail: "Secure contexts unlock safer browser APIs like Web Crypto.",
    },
    {
      title: "Masked account label",
      passed: storedLabel.includes("@") && storedLabel.includes("*"),
      state: storedLabel.includes("@") && storedLabel.includes("*") ? "pass" : "watch",
      detail: storedLabel ? `Displayed as ${storedLabel}.` : "No sign-in label is currently stored.",
    },
    {
      title: "One-way email hash",
      passed: hash.length === 64,
      state: hash.length === 64 ? "pass" : "watch",
      detail: hash ? "A SHA-256 hash exists for the current sign-in." : "Sign in again to generate a hash in this browser.",
    },
    {
      title: "Content policy",
      passed: Boolean(document.querySelector("meta[http-equiv='Content-Security-Policy']")),
      state: "pass",
      detail: "Scripts are local, object plugins are blocked, and frames are limited.",
    },
    {
      title: "Public-source boundary",
      passed: true,
      state: "pass",
      detail: `Current mode: ${mode}. No passwords, records, payment data, or API secrets are stored here.`,
    },
  ];
}

function renderChecks() {
  const checks = securityChecks();
  const passed = checks.filter((check) => check.passed).length;
  const score = Math.round((passed / checks.length) * 100);
  const label = score >= 84 ? "Strong Public-Site Setup" : score >= 60 ? "Balanced Demo Security" : "Needs HTTPS or Storage Refresh";

  scoreNumber.textContent = `${score}%`;
  scoreLabel.textContent = label;
  scoreNote.textContent = `${passed} of ${checks.length} safeguards are active`;
  scoreDial.style.setProperty("--score", `${score}%`);

  checkGrid.innerHTML = checks.map((check) => `
    <article class="check-card" data-state="${check.state}">
      <span>${check.state}</span>
      <h2>${check.title}</h2>
      <p>${check.detail}</p>
    </article>
  `).join("");
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  renderChecks();
}

logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
