(() => {
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "eventhub_registrations";
  const themeKey = "eventhub_theme";
  const formatDate = (value) => new Date(value + "T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
  const getRegistrations = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; } };
  const saveRegistrations = (records) => localStorage.setItem(STORAGE_KEY, JSON.stringify(records));

  function renderEvents() {
    const query = $("eventSearch").value.trim().toLowerCase();
    const category = $("categoryFilter").value;
    const events = window.EVENTS.filter(event => (category === "all" || event.category === category) && (event.title + " " + event.description + " " + event.location).toLowerCase().includes(query));
    $("eventCount").textContent = events.length + (events.length === 1 ? " EVENT" : " EVENTS");
    $("eventGrid").innerHTML = "";
    if (!events.length) { $("eventGrid").innerHTML = '<div class="empty-state">No events match your search. Try another keyword.</div>'; return; }
    events.forEach(event => {
      const article = document.createElement("article");
      article.className = "event-card";
      article.innerHTML = '<div class="event-visual visual-' + event.visual + '"><span class="visual-tag">' + event.category.toUpperCase() + '</span><span class="visual-symbol" aria-hidden="true">' + event.symbol + '</span></div><div class="event-content"><div class="event-meta"><span class="category-pill">' + event.category + '</span><span>' + formatDate(event.date) + ' · ' + event.time + '</span></div><h3></h3><p></p><div class="event-bottom"><span>⌖ ' + event.location + '</span><button type="button" data-event="' + event.id + '">Register →</button></div></div>';
      article.querySelector("h3").textContent = event.title;
      article.querySelector(".event-content p").textContent = event.description;
      $("eventGrid").appendChild(article);
    });
  }

  function populateEventOptions() {
    const select = $("selectedEvent");
    window.EVENTS.forEach(event => {
      const option = document.createElement("option");
      option.value = event.id;
      option.textContent = event.title + " — " + formatDate(event.date);
      select.appendChild(option);
    });
  }

  function setError(id, message) { $(id).textContent = message || ""; }
  function validateForm(data) {
    let valid = true;
    setError("nameError", data.name.length < 2 ? "Please enter your full name." : "");
    setError("emailError", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? "Enter a valid email address." : "");
    setError("phoneError", data.phone.replace(/\D/g,"").length < 10 ? "Enter a valid phone number." : "");
    setError("eventError", !window.EVENTS.some(event => event.id === data.eventId) ? "Please choose an event." : "");
    valid = data.name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) && data.phone.replace(/\D/g,"").length >= 10 && window.EVENTS.some(event => event.id === data.eventId) && $("consent").checked;
    return valid;
  }

  function makeRegistrationId() {
    return "EVT-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2,6).toUpperCase();
  }

  $("registrationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = {name:$("fullName").value.trim(), email:$("email").value.trim(), phone:$("phone").value.trim(), eventId:$("selectedEvent").value};
    if (!validateForm(data)) return;
    const chosen = window.EVENTS.find(item => item.id === data.eventId);
    const record = {id:makeRegistrationId(), name:data.name, email:data.email, phone:data.phone, event:chosen.title, eventId:chosen.id, registeredAt:new Date().toISOString()};
    const records = getRegistrations();
    records.unshift(record);
    saveRegistrations(records);
    $("successMessage").textContent = "Your registration ID is " + record.id + ". Keep it for your records.";
    $("registrationSuccess").hidden = false;
    $("registrationForm").querySelectorAll(".form-grid,.check-field,.submit-btn,.form-footnote").forEach(el => el.hidden = true);
    $("registrationForm").reset();
    document.dispatchEvent(new CustomEvent("eventhub:registrations-updated"));
  });

  $("registerAnother").addEventListener("click", () => {
    $("registrationSuccess").hidden = true;
    $("registrationForm").querySelectorAll(".form-grid,.check-field,.submit-btn,.form-footnote").forEach(el => el.hidden = false);
    $("registrationForm").scrollIntoView({behavior:"smooth",block:"center"});
  });
  $("eventGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-event]");
    if (button) { $("selectedEvent").value = button.dataset.event; $("register").scrollIntoView({behavior:"smooth"}); }
  });
  $("eventSearch").addEventListener("input", renderEvents);
  $("categoryFilter").addEventListener("change", renderEvents);
  $("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const theme = document.body.classList.contains("dark-theme") ? "dark" : "light";
    localStorage.setItem(themeKey, theme);
    $("themeToggle").innerHTML = theme === "dark" ? "☀ <span>Theme</span>" : "☾ <span>Theme</span>";
  });
  if (localStorage.getItem(themeKey) === "dark") { document.body.classList.add("dark-theme"); $("themeToggle").innerHTML = "☀ <span>Theme</span>"; }
  $("menuToggle").addEventListener("click", () => {
    const open = $("navLinks").classList.toggle("open");
    $("menuToggle").setAttribute("aria-expanded", String(open));
  });
  $("navLinks").addEventListener("click", event => { if (event.target.closest("a")) $("navLinks").classList.remove("open"); });
  $("year").textContent = new Date().getFullYear();
  populateEventOptions();
  renderEvents();
  window.EventHub = {getRegistrations};
})();