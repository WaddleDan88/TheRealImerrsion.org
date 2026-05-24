const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const leafField = document.querySelector("#leaf-field");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);
const accentDots = [
  { top: "10%", size: "16px", duration: "24s", delay: "-3s", angle: "-14deg", opacity: "0.5", float: "28px", color: "#82bd72" },
  { top: "24%", size: "9px", duration: "18s", delay: "-9s", angle: "18deg", opacity: "0.42", float: "-18px", color: "#d9a65f" },
  { top: "44%", size: "22px", duration: "29s", delay: "-15s", angle: "8deg", opacity: "0.32", float: "34px", color: "#5b2b72" },
  { top: "66%", size: "13px", duration: "22s", delay: "-6s", angle: "-24deg", opacity: "0.44", float: "-26px", color: "#9b6ad6" },
  { top: "82%", size: "18px", duration: "26s", delay: "-12s", angle: "22deg", opacity: "0.36", float: "22px", color: "#5f9c52" },
];

function createAccentDots() {
  accentDots.forEach((dot) => {
    const element = document.createElement("span");
    element.className = "guide-dot";
    Object.entries(dot).forEach(([key, value]) => element.style.setProperty(`--${key}`, value));
    leafField.appendChild(element);
  });
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  createAccentDots();
}

logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
