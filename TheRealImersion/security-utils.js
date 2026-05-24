(function () {
  const SESSION_KEY = "madurositeSignedInEmail";
  const HASH_KEY = "madurositeEmailHash";
  const SECURITY_MODE_KEY = "madurositeSecurityMode";

  function maskEmail(email) {
    if (!email || !email.includes("@")) {
      return email || "";
    }

    const [name, domain] = email.split("@");
    const safeName = name.length <= 2
      ? `${name[0] || "*"}*`
      : `${name[0]}${"*".repeat(Math.min(name.length - 2, 5))}${name[name.length - 1]}`;

    return `${safeName}@${domain}`;
  }

  async function hashText(value) {
    if (!window.crypto?.subtle) {
      return "";
    }

    const data = new TextEncoder().encode(value);
    const digest = await window.crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  async function saveEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();
    const maskedEmail = maskEmail(normalizedEmail);
    const emailHash = await hashText(normalizedEmail);

    localStorage.setItem(SESSION_KEY, maskedEmail);
    localStorage.setItem(SECURITY_MODE_KEY, emailHash ? "masked-email-with-sha256" : "masked-email");

    if (emailHash) {
      localStorage.setItem(HASH_KEY, emailHash);
    }
  }

  function getAccountLabel() {
    const savedValue = localStorage.getItem(SESSION_KEY);

    if (!savedValue) {
      return "";
    }

    const maskedValue = maskEmail(savedValue);

    if (maskedValue !== savedValue) {
      localStorage.setItem(SESSION_KEY, maskedValue);
      localStorage.setItem(SECURITY_MODE_KEY, "legacy-email-masked");
    }

    return maskedValue;
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(HASH_KEY);
    localStorage.removeItem(SECURITY_MODE_KEY);
  }

  window.realImmersionSecurity = {
    clearSession,
    getAccountLabel,
    hashKey: HASH_KEY,
    maskEmail,
    modeKey: SECURITY_MODE_KEY,
    saveEmail,
    sessionKey: SESSION_KEY,
  };
}());
