const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const bookingBackdrop = document.querySelector("[data-booking-backdrop]");
const bookingDialog = bookingBackdrop?.querySelector("[role='dialog']");
const bookingForm = document.querySelector("[data-booking-form]");
const bookingSuccess = document.querySelector("[data-booking-success]");
let lastFocusedElement = null;

const closeMenu = () => {
  header?.classList.remove("is-open");
  nav?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
  if (menuToggle) menuToggle.textContent = "☰";
};

menuToggle?.addEventListener("click", () => {
  const isOpen = !nav?.classList.contains("is-open");
  header?.classList.toggle("is-open", isOpen);
  nav?.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav?.addEventListener("click", (event) => {
  if (event.target.closest("a") || event.target.closest("button")) closeMenu();
});

const resetBookingState = () => {
  bookingForm?.reset();
  if (bookingForm) bookingForm.hidden = false;
  if (bookingSuccess) bookingSuccess.hidden = true;
};

const openBooking = (event) => {
  lastFocusedElement = event?.currentTarget || document.activeElement;
  const requestedService = event?.currentTarget?.dataset?.service;
  closeMenu();
  resetBookingState();
  const serviceSelect = bookingForm?.querySelector("select[name='service']");
  if (requestedService && serviceSelect) serviceSelect.value = requestedService;
  if (!bookingBackdrop) return;
  bookingBackdrop.hidden = false;
  document.body.classList.add("is-locked");
  window.setTimeout(() => serviceSelect?.focus(), 0);
};

const closeBooking = () => {
  if (!bookingBackdrop) return;
  bookingBackdrop.hidden = true;
  document.body.classList.remove("is-locked");
  lastFocusedElement?.focus?.();
};

document.querySelectorAll("[data-open-booking]").forEach((button) => button.addEventListener("click", openBooking));
document.querySelectorAll("[data-service-card]").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("button, a")) return;
    openBooking({ currentTarget: card });
  });

  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openBooking({ currentTarget: card });
  });
});
document.querySelector("[data-close-booking]")?.addEventListener("click", closeBooking);

bookingBackdrop?.addEventListener("click", (event) => {
  if (event.target === bookingBackdrop) closeBooking();
});

bookingDialog?.addEventListener("click", (event) => event.stopPropagation());

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  bookingForm.hidden = true;
  if (bookingSuccess) bookingSuccess.hidden = false;
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeMenu();
  if (bookingBackdrop && !bookingBackdrop.hidden) closeBooking();
});
