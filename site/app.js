const servicesData = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const statusCountsEl = document.getElementById("status-counts");
const servicesListEl = document.getElementById("services-list");
const statusFilterEl = document.getElementById("status-filter");

const incidentForm = document.getElementById("incident-form");
const serviceSelectEl = document.getElementById("service-select");
const summaryInputEl = document.getElementById("incident-summary");
const serviceErrorEl = document.getElementById("service-error");
const summaryErrorEl = document.getElementById("summary-error");
const confirmationEl = document.getElementById("form-confirmation");

function renderSummaryCounts() {
  const operational = servicesData.filter((s) => s.status === "Operational").length;
  const degraded = servicesData.filter((s) => s.status === "Degraded").length;
  const outage = servicesData.filter((s) => s.status === "Outage").length;

  statusCountsEl.innerHTML = `
    <span class="count-pill operational">${operational} Operational</span>
    <span class="count-pill degraded">${degraded} Degraded</span>
    <span class="count-pill outage">${outage} Outage</span>
  `;
}

function renderServicesList(filterValue) {
  const filtered =
    filterValue === "All"
      ? servicesData
      : servicesData.filter((s) => s.status === filterValue);

  if (filtered.length === 0) {
    servicesListEl.innerHTML = `
      <tr>
        <td colspan="3" class="empty-state">No services match this status.</td>
      </tr>
    `;
    return;
  }

  servicesListEl.innerHTML = filtered
    .map(
      (service) => `
      <tr>
        <td><strong>${service.name}</strong></td>
        <td><span class="badge ${service.status.toLowerCase()}">${service.status}</span></td>
        <td>${service.update}</td>
      </tr>
    `
    )
    .join("");
}

statusFilterEl.addEventListener("change", (event) => {
  renderServicesList(event.target.value);
});

incidentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Clear previous messages
  serviceErrorEl.textContent = "";
  summaryErrorEl.textContent = "";
  confirmationEl.textContent = "";

  const selectedService = serviceSelectEl.value.trim();
  const trimmedSummary = summaryInputEl.value.trim();
  let isValid = true;

  if (!selectedService) {
    serviceErrorEl.textContent = "Please select a valid service.";
    isValid = false;
  }

  if (trimmedSummary.length < 10 || trimmedSummary.length > 120) {
    summaryErrorEl.textContent =
      "Incident summary must be between 10 and 120 characters (excluding leading/trailing spaces).";
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  confirmationEl.textContent = `Demo report accepted for ${selectedService}.`;
});

// Initial render
renderSummaryCounts();
renderServicesList("All");
