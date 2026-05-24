const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const timeline = document.querySelector("#timeline");
const costForm = document.querySelector("#cost-form");
const totalCost = document.querySelector("#total-cost");
const monthlyCost = document.querySelector("#monthly-cost");
const barList = document.querySelector("#bar-list");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);

const steps = [
  {
    label: "Check",
    title: "Confirm eligibility",
    copy: "Look up your state medical cannabis program, qualifying conditions, age rules, caregiver rules, and residency requirements.",
  },
  {
    label: "Gather",
    title: "Collect documents",
    copy: "Prepare ID, proof of residency, medical records, medication lists, and any forms your state portal or clinician requires.",
  },
  {
    label: "Certify",
    title: "Meet a clinician",
    copy: "A qualified provider reviews your condition and decides whether they can certify you under state law.",
  },
  {
    label: "Apply",
    title: "Use the state portal",
    copy: "Submit the certification, application, ID information, caregiver details if needed, and state fee.",
  },
  {
    label: "Wait",
    title: "Watch approval status",
    copy: "Some states approve quickly with a digital card; others take longer or request corrections.",
  },
  {
    label: "Shop",
    title: "Use licensed locations",
    copy: "Bring your active card or registry approval and ID to a licensed dispensary that serves medical patients.",
  },
  {
    label: "Track",
    title: "Know limits",
    copy: "Purchase limits, possession limits, product types, taxes, and public-use rules are state-specific.",
  },
  {
    label: "Renew",
    title: "Plan ahead",
    copy: "Most cards expire. Renewal may require a new clinician visit, updated records, and another state fee.",
  },
];

const costLabels = {
  evaluation: "Doctor or clinic evaluation",
  state: "State application or card fee",
  renewal: "Records, renewal, or follow-up",
  extras: "Caregiver, replacement, or extras",
};

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function renderTimeline() {
  timeline.innerHTML = steps.map((step) => `
    <article class="timeline-step">
      <span>${step.label}</span>
      <strong>${step.title}</strong>
      <p>${step.copy}</p>
    </article>
  `).join("");
}

function getCosts() {
  return Array.from(costForm.querySelectorAll("[data-cost]")).map((input) => ({
    key: input.dataset.cost,
    value: Math.max(0, Number(input.value) || 0),
  }));
}

function updateCost() {
  const costs = getCosts();
  const total = costs.reduce((sum, item) => sum + item.value, 0);
  const max = Math.max(...costs.map((item) => item.value), 1);

  totalCost.textContent = money(total);
  monthlyCost.textContent = `${money(total / 12)} per month equivalent`;
  barList.innerHTML = costs.map((item) => `
    <section class="cost-bar">
      <header>
        <strong>${costLabels[item.key]}</strong>
        <span>${money(item.value)}</span>
      </header>
      <div><span style="--width: ${(item.value / max) * 100}%"></span></div>
    </section>
  `).join("");
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
  renderTimeline();
  updateCost();
}

costForm.addEventListener("input", updateCost);

logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
