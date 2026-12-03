const DOCTORS = [
  { id: 1, name: "Dr. Ananya Rao", specialty: "General", gender: "Female", mode: "Video", next: "Tomorrow 9:30 AM" },
  { id: 2, name: "Dr. Priya Nair", specialty: "Dermatology", gender: "Female", mode: "Video", next: "Tomorrow 11:00 AM" },
  { id: 3, name: "Dr. Vikram Mehta", specialty: "Dermatology", gender: "Male", mode: "Clinic", next: "Dec 6, 3:00 PM" },
  { id: 4, name: "Dr. Arjun Sen", specialty: "General", gender: "Male", mode: "Video", next: "Tomorrow 10:15 AM" },
];

const upcomingVisits = [
  { id: 101, doctor: "Dr. Ananya Rao (General)", slot: "Fri, Dec 5 • 10:00 AM" },
];

let version = "v1";
let selectedSpecialty = "All";
let selectedGender = "All";
let selectedMode = "All";
let activeBookingDoc = DOCTORS[0];
let selectedDate = "Sat, Dec 6";
let selectedSlot = "09:30 AM";
let patientEmail = null;

const phoneEl = document.getElementById("phone");
const searchEl = document.getElementById("doc-search");
const listEl = document.getElementById("doctors-list");
const insEl = document.getElementById("sel-insurance");
const confirmBtn = document.getElementById("btn-confirm-booking");
const modalBackdrop = document.getElementById("qm-modal-backdrop");

function showView(id) {
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === id));
  document.querySelectorAll(".bnav").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
}

function openQmModal(title, html) {
  document.getElementById("qm-modal-title").textContent = title;
  document.getElementById("qm-modal-body").innerHTML = html;
  modalBackdrop.classList.remove("hidden");
}

function closeQmModal() {
  modalBackdrop.classList.add("hidden");
}

function renderDoctors() {
  const q = searchEl.value.trim().toLowerCase();
  const filtered = DOCTORS.filter((d) => {
    const matchText =
      !q ||
      d.name.toLowerCase().includes(q) ||
      (version === "v2" && (`${d.gender} ${d.specialty} ${d.mode}`).toLowerCase().includes(q));
    const matchSpec = selectedSpecialty === "All" || d.specialty === selectedSpecialty;
    const matchGen = selectedGender === "All" || d.gender === selectedGender;
    const matchMode = selectedMode === "All" || d.mode === selectedMode;
    return matchText && matchSpec && matchGen && matchMode;
  });

  listEl.innerHTML = "";
  if (filtered.length === 0) {
    listEl.innerHTML = `
      <li class="visit-card">
        <p class="muted">No matching doctors found.</p>
        <button id="btn-clear-filters" class="btn-secondary" type="button">Clear Filters</button>
      </li>
    `;
    document.getElementById("btn-clear-filters").addEventListener("click", () => {
      searchEl.value = "";
      selectedSpecialty = "All";
      selectedGender = "All";
      selectedMode = "All";
      document.querySelectorAll(".qchip").forEach((c) => c.classList.remove("active"));
      renderDoctors();
    });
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
      activeBookingDoc = d;
      document.getElementById("booking-doc-name").textContent = `Book: ${d.name}`;
      document.getElementById("booking-err").textContent = "";
      document.getElementById("booking-ok").textContent = "";
      syncBookingButton();
      showView("view-booking-form");
    });
    listEl.appendChild(li);
  });
}

function renderUpcomingVisits() {
  const container = document.getElementById("upcoming-visits-list");
  container.innerHTML = "";
  upcomingVisits.forEach((v) => {
    const card = document.createElement("div");
    card.className = "visit-card";
    card.innerHTML = `
      <div class="visit-top">
        <strong>${v.doctor}</strong>
        <span class="pill upcoming">Upcoming</span>
      </div>
      <p class="muted">${v.slot}</p>
      <button class="btn-secondary resched-btn" type="button">Reschedule</button>
    `;
    card.querySelector(".resched-btn").addEventListener("click", () => {
      openQmModal(
        "Reschedule Visit",
        `
          <p class="muted">Select a new slot for ${v.doctor}:</p>
          <select id="resched-select" style="padding:10px;border-radius:8px;border:1px solid #cbd5e1;">
            <option value="Mon, Dec 8 • 02:00 PM">Mon, Dec 8 • 02:00 PM</option>
            <option value="Tue, Dec 9 • 10:30 AM">Tue, Dec 9 • 10:30 AM</option>
          </select>
          <button id="resched-confirm" class="btn-primary" type="button">Confirm New Time</button>
        `
      );
      document.getElementById("resched-confirm").addEventListener("click", () => {
        v.slot = document.getElementById("resched-select").value;
        closeQmModal();
        renderUpcomingVisits();
        document.getElementById("visit-toast").textContent = `Rescheduled to ${v.slot}.`;
      });
    });
    container.appendChild(card);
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

  document.getElementById("v1-book-link").addEventListener("click", () => showView("view-book"));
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
    selectedDate = cell.dataset.date;
    document.querySelectorAll(".date-cell").forEach((c) => c.classList.toggle("active", c === cell));
  });

  document.getElementById("slot-grid").addEventListener("click", (e) => {
    const cell = e.target.closest(".slot-cell");
    if (!cell) return;
    selectedSlot = cell.dataset.slot;
    document.querySelectorAll(".slot-cell").forEach((c) => c.classList.toggle("active", c === cell));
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
    upcomingVisits.unshift({
      id: Date.now(),
      doctor: `${activeBookingDoc.name} (${activeBookingDoc.specialty})`,
      slot: `${selectedDate} • ${selectedSlot}`,
    });
    renderUpcomingVisits();
    document.getElementById("booking-ok").textContent = "Appointment confirmed & added to My Visits!";
  });

  const showPdfPreview = () => {
    openQmModal(
      "Visit_Summary_Nov18.pdf",
      `<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:12px;">
         <strong>QuickMed Clinical Summary</strong>
         <p class="muted" style="margin-top:6px;">Patient: ${patientEmail || "Guest"}<br>Clinician: Dr. Priya Nair (Dermatology)<br>Rx: Topical Cream • Follow-up in 4 weeks</p>
       </div>`
    );
  };

  document.getElementById("v1-pdf-btn").addEventListener("click", showPdfPreview);
  document.getElementById("v2-pdf-btn").addEventListener("click", showPdfPreview);
  document.getElementById("qm-modal-close").addEventListener("click", closeQmModal);

  document.getElementById("btn-patient-signin").addEventListener("click", () => {
    const em = document.getElementById("patient-email").value.trim();
    const pw = document.getElementById("patient-pass").value.trim();
    if (!em.includes("@") || pw.length < 4) {
      document.getElementById("auth-err").textContent = "Enter a valid email and password (4+ chars).";
      return;
    }
    patientEmail = em;
    document.getElementById("auth-err").textContent = "";
    document.getElementById("auth-card").classList.add("hidden");
    document.getElementById("signed-in-card").classList.remove("hidden");
    document.getElementById("signed-in-email").textContent = em;
    const chip = document.getElementById("v2-auth-chip");
    chip.textContent = "Signed In";
    chip.classList.add("signed-in");
  });

  document.getElementById("btn-patient-signout").addEventListener("click", () => {
    patientEmail = null;
    document.getElementById("auth-card").classList.remove("hidden");
    document.getElementById("signed-in-card").classList.add("hidden");
    const chip = document.getElementById("v2-auth-chip");
    chip.textContent = "Guest";
    chip.classList.remove("signed-in");
  });

  renderUpcomingVisits();
  setVersion("v1");
}

init();
