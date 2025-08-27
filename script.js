// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
      themeIcon.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      themeIcon.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeIcon.textContent = "☀️";
  }
}

// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Events filtering
const eventsGrid = document.getElementById("events-grid");
if (eventsGrid) {
  const EVENTS = [
    { title: "Perseid Meteor Shower Watch", date: "2025-08-12", type: "past" },
    { title: "Astrophotography Workshop", date: "2025-09-15", type: "upcoming" },
    { title: "Rocketry 101", date: "2025-10-05", type: "upcoming" },
    { title: "Sky Orientation for Freshers", date: "2025-07-20", type: "past" },
    { title: "Guest Talk: Life on Exoplanets", date: "2025-11-02", type: "upcoming" }
  ];
  function renderEvents(filter) {
    eventsGrid.innerHTML = "";
    EVENTS.filter(e => filter === "all" || e.type === filter)
      .forEach(e => {
        eventsGrid.innerHTML += `
          <div class="rounded-2xl border p-4 shadow">
            <h3 class="font-bold text-lg">${e.title}</h3>
            <p class="text-sm opacity-70">${e.date}</p>
          </div>`;
      });
  }
  renderEvents("all");
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active-tab"));
      btn.classList.add("active-tab");
      renderEvents(btn.dataset.tab);
    });
  });
}
