(() => {
  const $ = id => document.getElementById(id);
  // Demo-only password. Change this before sharing the project.
  // For a real deployment, move authentication and records to a protected server.
  const DEMO_ADMIN_PASSWORD = "EventHub@123";
  const formatDateTime = value => new Date(value).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"});

  function renderDashboard() {
    const records = window.EventHub.getRegistrations();
    $("dashboardSummary").textContent = records.length + (records.length === 1 ? " registration" : " registrations") + " stored in this browser";
    const body = $("registrationRows");
    body.innerHTML = "";
    if (!records.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5; cell.textContent = "No registrations yet. New registrations will appear here.";
      row.appendChild(cell); body.appendChild(row); return;
    }
    records.forEach(record => {
      const row = document.createElement("tr");
      [record.id,record.name,record.email,record.event,formatDateTime(record.registeredAt)].forEach(value => {
        const cell = document.createElement("td"); cell.textContent = value; row.appendChild(cell);
      });
      body.appendChild(row);
    });
  }

  $("adminLoginForm").addEventListener("submit", event => {
    event.preventDefault();
    if ($("adminPassword").value !== DEMO_ADMIN_PASSWORD) {
      $("loginError").textContent = "Incorrect password. Please try again.";
      return;
    }
    $("loginError").textContent = "";
    $("adminLoginPanel").hidden = true;
    $("adminDashboard").hidden = false;
    $("adminPassword").value = "";
    renderDashboard();
  });
  $("refreshRecords").addEventListener("click", renderDashboard);
  $("adminLogout").addEventListener("click", () => {
    $("adminDashboard").hidden = true;
    $("adminLoginPanel").hidden = false;
  });
  document.addEventListener("eventhub:registrations-updated", () => {
    if (!$("adminDashboard").hidden) renderDashboard();
  });
})();