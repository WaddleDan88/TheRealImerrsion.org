const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const fallingField = document.querySelector("#falling-field");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);

const fallingItems = [
  { type: "paper", left: "6%", width: "92px", duration: "18s", delay: "-2s", angle: "-12deg", drift: "38px", opacity: "0.72" },
  { type: "dot", left: "18%", width: "16px", duration: "23s", delay: "-11s", angle: "24deg", drift: "-42px", opacity: "0.72", color: "#7fbf6b" },
  { type: "paper", left: "31%", width: "118px", duration: "20s", delay: "-7s", angle: "14deg", drift: "52px", opacity: "0.66" },
  { type: "paper", left: "48%", width: "86px", duration: "25s", delay: "-15s", angle: "-28deg", drift: "-32px", opacity: "0.54" },
  { type: "dot", left: "58%", width: "12px", duration: "17s", delay: "-6s", angle: "8deg", drift: "34px", opacity: "0.68", color: "#d99656" },
  { type: "dot", left: "66%", width: "20px", duration: "21s", delay: "-4s", angle: "-8deg", drift: "44px", opacity: "0.62", color: "#5b2b72" },
  { type: "paper", left: "76%", width: "126px", duration: "24s", delay: "-13s", angle: "20deg", drift: "-54px", opacity: "0.62" },
  { type: "dot", left: "84%", width: "14px", duration: "22s", delay: "-16s", angle: "18deg", drift: "-38px", opacity: "0.66", color: "#9b6ad6" },
  { type: "paper", left: "90%", width: "96px", duration: "19s", delay: "-9s", angle: "-18deg", drift: "28px", opacity: "0.58" },
];

function createFallingVisuals() {
  fallingItems.forEach((item) => {
    const element = document.createElement("span");
    element.className = "falling-piece";
    element.innerHTML = item.type === "dot"
      ? '<span class="dot-drop"></span>'
      : '<span class="paper">ZIG ZAG</span>';

    Object.entries(item).forEach(([property, value]) => {
      if (property !== "type") {
        element.style.setProperty(`--${property}`, value);
      }
    });

    fallingField.appendChild(element);
  });
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  createFallingVisuals();
}

logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
