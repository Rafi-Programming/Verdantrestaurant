// Reveal content as it enters the viewport.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealElements.forEach(element => revealObserver.observe(element));
} else revealElements.forEach(element => element.classList.add("visible"));

// Demo form validates locally and clearly says no request is sent or confirmed.
const reservationForm = document.querySelector("#reservation-form");
if (reservationForm) {
  const dateField = document.querySelector("#date");
  const now = new Date();
  dateField.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  reservationForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!reservationForm.reportValidity()) return;
    document.querySelector("#form-message").textContent = "Details checked. This demo is not connected to a reservation service, so nothing has been sent or confirmed. Please contact the restaurant to check availability.";
  });
}
