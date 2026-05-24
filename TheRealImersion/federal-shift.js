const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const timeline = document.querySelector("#shift-timeline");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);

const federalSteps = [
  {
    tag: "Science",
    title: "Medical and public-health review",
    copy: "Federal scheduling considers medical use, abuse potential, safety, dependence, and public-health risk.",
  },
  {
    tag: "Proposal",
    title: "Notice and public record",
    copy: "A proposed rule or notice creates a public record where agencies, advocates, opponents, researchers, and businesses respond.",
  },
  {
    tag: "Hearing",
    title: "Formal evidence process",
    copy: "When required, administrative hearings let parties challenge evidence and build a more detailed record.",
  },
  {
    tag: "Final",
    title: "Final rule and controls",
    copy: "A final rule states what is moving, what schedule applies, and what federal controls remain.",
  },
  {
    tag: "After",
    title: "State and market follow-through",
    copy: "Patients, clinicians, dispensaries, researchers, and state agencies still have to follow the rules that apply to them.",
  },
];

function renderTimeline() {
  timeline.innerHTML = federalSteps.map((step) => `
    <article>
      <span>${step.tag}</span>
      <strong>${step.title}</strong>
      <p>${step.copy}</p>
    </article>
  `).join("");
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  renderTimeline();
}

logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
