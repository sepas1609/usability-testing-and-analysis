const DOCTORS = [
  { id: 1, name: "Dr. Ananya Rao", specialty: "General", gender: "Female", mode: "Video", next: "Tomorrow 9:30 AM" },
  { id: 2, name: "Dr. Priya Nair", specialty: "Dermatology", gender: "Female", mode: "Video", next: "Tomorrow 11:00 AM" },
  { id: 3, name: "Dr. Vikram Mehta", specialty: "Dermatology", gender: "Male", mode: "Clinic", next: "Dec 6, 3:00 PM" },
  { id: 4, name: "Dr. Arjun Sen", specialty: "General", gender: "Male", mode: "Video", next: "Tomorrow 10:15 AM" },
];

let version = "v1";
let selectedSpecialty = "All";
let selectedGender = "All";
let selectedMode = "All";

const phoneEl = document.getElementById("phone");
const searchEl = document.getElementById("doc-search");
const listEl = document.getElementById("doctors-list");
const insEl = document.getElementById("sel-insurance");
const confirmBtn = document.getElementById("btn-confirm-booking");

function showView(id) {
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === id));
  document.querySelectorAll(".bnav").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
}

function renderDoctors() {
  const q = searchEl.value.trim().toLowerCase();
  const filtered = DOCTORS.filter((d) => {
    const matchText =
      !q ||
      d.name.toLowerCase().includes(q) ||
      (version === "v2" && (`${d.gender} ${d.specialty}`).toLowerCase().includes(q));
    const matchSpec = selectedSpecialty === "All" || d.specialty === selectedSpecialty;
    const matchGen = selectedGender === "All" || d.gender === selectedGender;
    const matchMode = selectedMode === "All" || d.mode === selectedMode;
    return matchText && matchSpec && matchGen && matchMode;
  });

  listEl.innerHTML = "";
  if (filtered.length === 0) {
    listEl.innerHTML = `<li class="muted">No matching doctors found.</li>`;
    return;
  }

  filtered.forEach((d) => {
    const li = document.createElement("li");
    li.className = "doc-card";
    li.innerHTML = `
      <div>
        <strong>${d.name}</strong>
        <span class="muted">${d.specialty} • ${d.gender} • ${d.mode}</span>
      </div>
      <button class="btn-primary small book-doc-btn" type="button">Book</button>
    `;
    li.querySelector(".book-doc-btn").addEventListener("click", () => {
      document.getElementById("booking-doc-name").textContent = `Book: ${d.name}`;
      document.getElementById("booking-err").textContent = "";
      document.getElementById("booking-ok").textContent = "";
      syncBookingButton();
      showView("view-booking-form");
    });
    listEl.appendChild(li);
  });
}

function syncBookingButton() {
  if (version === "v1") {
    confirmBtn.disabled = !insEl.value;
    document.getElementById("req-star").classList.add("hidden");
  } else {
    confirmBtn.disabled = false;
    document.getElementById("req-star").classList.remove("hidden");
  }
}

function setVersion(ver) {
  version = ver;
  phoneEl.className = `phone ${ver}`;
  document.getElementById("btn-v1").classList.toggle("active", ver === "v1");
  document.getElementById("btn-v2").classList.toggle("active", ver === "v2");
  syncBookingButton();
  renderDoctors();
  showView("view-book");
}

function init() {
  document.getElementById("btn-v1").addEventListener("click", () => setVersion("v1"));
  document.getElementById("btn-v2").addEventListener("click", () => setVersion("v2"));

  document.getElementById("v1-visits-link").addEventListener("click", () => showView("view-visits"));
  document.getElementById("v1-billing-link").addEventListener("click", () => showView("view-billing"));
  document.querySelectorAll(".bnav").forEach((b) => b.addEventListener("click", () => showView(b.dataset.view)));
  document.getElementById("btn-back-book").addEventListener("click", () => showView("view-book"));

  searchEl.addEventListener("input", renderDoctors);

  document.getElementById("btn-filter-toggle").addEventListener("click", () => {
    document.getElementById("filter-drawer").classList.toggle("hidden");
  });

  document.getElementById("btn-apply-filter").addEventListener("click", () => {
    selectedSpecialty = document.getElementById("sel-specialty").value;
    selectedGender = document.getElementById("sel-gender").value;
    document.getElementById("filter-drawer").classList.add("hidden");
    renderDoctors();
  });

  document.getElementById("quick-chips").addEventListener("click", (e) => {
    const btn = e.target.closest(".qchip");
    if (!btn) return;
    btn.classList.toggle("active");
    const activeChips = [...document.querySelectorAll(".qchip.active")].map((c) => c.dataset.chip);
    selectedSpecialty = activeChips.includes("Dermatology") ? "Dermatology" : "All";
    selectedGender = activeChips.includes("Female") ? "Female" : "All";
    selectedMode = activeChips.includes("Video") ? "Video" : "All";
    renderDoctors();
  });

  document.getElementById("date-grid").addEventListener("click", (e) => {
    const cell = e.target.closest(".date-cell");
    if (!cell) return;
    document.querySelectorAll(".date-cell").forEach((c) => c.classList.toggle("active", c === cell));
  });

  insEl.addEventListener("change", () => {
    document.getElementById("booking-err").textContent = "";
    syncBookingButton();
  });

  confirmBtn.addEventListener("click", () => {
    if (!insEl.value) {
      document.getElementById("booking-err").textContent = "Please select an insurance plan to continue.";
      return;
    }
    document.getElementById("booking-ok").textContent = "Appointment confirmed!";
  });

  document.getElementById("btn-reschedule").addEventListener("click", () => {
    document.getElementById("upcoming-slot").textContent = "Mon, Dec 9 • 2:00 PM";
    document.getElementById("visit-toast").textContent = "Visit rescheduled to Mon 2:00 PM.";
  });

  document.getElementById("v1-pdf-btn").addEventListener("click", () => {
    document.getElementById("billing-toast").textContent = "Downloaded Visit_Summary_Nov18.pdf";
  });

  document.getElementById("v2-pdf-btn").addEventListener("click", () => {
    document.getElementById("visit-toast").textContent = "Downloaded Visit_Summary_Nov18.pdf";
  });

  setVersion("v1");
}

init();
