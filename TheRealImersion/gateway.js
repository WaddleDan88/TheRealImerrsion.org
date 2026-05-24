const signinForm = document.querySelector("#signin-form");
const emailInput = document.querySelector("#email");
const privacyCheck = document.querySelector("#privacy-check");
const signinMessage = document.querySelector("#signin-message");
const SESSION_KEY = "madurositeSignedInEmail";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY)) {
  window.location.href = "immersion-hub.html";
}

signinForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim().toLowerCase();

  if (!isValidEmail(email)) {
    signinMessage.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  if (!privacyCheck.checked) {
    signinMessage.textContent = "Please confirm the educational notice first.";
    privacyCheck.focus();
    return;
  }

  signinMessage.textContent = "Securing local sign-in...";

  if (window.realImmersionSecurity) {
    await window.realImmersionSecurity.saveEmail(email);
  } else {
    localStorage.setItem(SESSION_KEY, email.replace(/^(.).+(@.+)$/, "$1*****$2"));
  }

  window.location.href = "immersion-hub.html";
});
