const SESSION_KEY = "madurositeSignedInEmail";
const accountEmail = document.querySelector("#account-email");
const logoutButton = document.querySelector("#logout-button");
const locationForm = document.querySelector("#location-form");
const areaInput = document.querySelector("#area-input");
const useLocationButton = document.querySelector("#use-location-button");
const mapsButtons = document.querySelectorAll(".maps-button");
const statusMessage = document.querySelector("#status-message");
const doctorMap = document.querySelector("#doctor-map");
const dispensaryMap = document.querySelector("#dispensary-map");
const savedEmail = window.realImmersionSecurity?.getAccountLabel() || localStorage.getItem(SESSION_KEY);
let searchArea = "";

function mapUrl(searchType, area) {
  const query = encodeURIComponent(`${searchType} near ${area}`);
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

function openGoogleMapsSearch(searchType) {
  const area = searchArea || areaInput.value.trim();
  if (!area) {
    statusMessage.textContent = "Type an area or use your browser location first.";
    areaInput.focus();
    return;
  }
  const query = encodeURIComponent(`${searchType} near ${area}`);
  window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank", "noopener");
}

function updateMapPreviews(area) {
  doctorMap.src = mapUrl("medical marijuana doctor", area);
  dispensaryMap.src = mapUrl("marijuana dispensary", area);
}

function useTypedArea() {
  const typedArea = areaInput.value.trim();
  if (!typedArea) {
    statusMessage.textContent = "Please enter a city, state, or ZIP code.";
    areaInput.focus();
    return;
  }
  searchArea = typedArea;
  updateMapPreviews(searchArea);
  statusMessage.textContent = `Search area set to ${typedArea}.`;
}

function useBrowserLocation() {
  if (!navigator.geolocation) {
    statusMessage.textContent = "Geolocation is not available in this browser.";
    return;
  }
  statusMessage.textContent = "Requesting location permission...";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      searchArea = `${position.coords.latitude},${position.coords.longitude}`;
      areaInput.value = "Current location";
      updateMapPreviews(searchArea);
      statusMessage.textContent = "Location ready. Choose a map search below.";
    },
    () => {
      statusMessage.textContent = "Location permission was blocked. Type your city or ZIP instead.";
    },
    { enableHighAccuracy: false, maximumAge: 300000, timeout: 10000 },
  );
}

if (!savedEmail) {
  window.location.href = "index.html";
} else {
  accountEmail.textContent = savedEmail;
}

locationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  useTypedArea();
});
useLocationButton.addEventListener("click", useBrowserLocation);
mapsButtons.forEach((button) => button.addEventListener("click", () => openGoogleMapsSearch(button.dataset.search)));
logoutButton.addEventListener("click", () => {
  window.realImmersionSecurity?.clearSession();
  localStorage.removeItem(SESSION_KEY);
  window.location.href = "index.html";
});
