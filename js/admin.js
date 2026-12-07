(() => {
  const $ = id => document.getElementById(id);
  let adminPassword = "";
  const formatDateTime = value => value ? new Date(value).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"}) : "—";

  function showRecords(records) {
    $("dashboardSummary").textContent = records.length + (records.length === 1 ? " registration" : " registrations") + " stored in Google Sheets";
    const body = $("registrationRows");
    body.innerHTML = "";
    if (!records.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.textContent = "No registrations yet. New registrations will appear here.";
      row.appendChild(cell);
      body.appendChild(row);
      return;
    }
    records.forEach(record => {
      const row = document.createElement("tr");
      [record.registrationId,record.name,record.email,record.eventTitle,formatDateTime(record.submittedAt)].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value == null ? "" : String(value);
        row.appendChild(cell);
      });
      body.appendChild(row);
    });
  }

  async function loadRecords() {
    $("dashboardSummary").textContent = "Loading registrations…";
    try {
      const result = await window.EventHub.apiRequest({
        action: "getRegistrations",
        password: adminPassword
      });
      showRecords(result.registrations || []);
    } catch (error) {
      $("dashboardSummary").textContent = error.message;
    }
  }

  $("adminLoginForm").addEventListener("submit", async event => {
    event.preventDefault();
    adminPassword = $("adminPassword").value;
    $("loginError").textContent = "";
    const button = $("adminLoginForm").querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const result = await window.EventHub.apiRequest({
        action: "getRegistrations",
        password: adminPassword
      });
      $("adminLoginPanel").hidden = true;
      $("adminDashboard").hidden = false;
      $("adminPassword").value = "";
      showRecords(result.registrations || []);
    } catch (error) {
      adminPassword = "";
      $("loginError").textContent = error.message || "Unable to sign in.";
    } finally {
      button.disabled = false;
    }
  });

  $("refreshRecords").addEventListener("click", loadRecords);
  $("adminLogout").addEventListener("click", () => {
    adminPassword = "";
    $("adminDashboard").hidden = true;
    $("adminLoginPanel").hidden = false;
  });
})();
