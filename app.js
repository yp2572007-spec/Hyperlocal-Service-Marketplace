/* ════════════════════════════════════
   NearServe – app.js
   ════════════════════════════════════ */

// ── DATA ──────────────────────────────────
const PROVIDERS = [
  { id: 1, name:"Rahul Verma",    cat:"Plumbing",        loc:"Ahmedabad", rating:4.9, reviews:213, price:"₹299/hr", tags:["Pipe Repair","Leak Fix","Installation"], verified:true },
  { id: 2, name:"Priya Mehta",    cat:"Home Cleaning",   loc:"Mumbai",    rating:4.8, reviews:187, price:"₹399/visit", tags:["Deep Clean","Regular Maid","Eco Products"], verified:true },
  { id: 3, name:"Amit Patel",     cat:"Electrical",      loc:"Ahmedabad", rating:4.7, reviews:142, price:"₹349/hr", tags:["Wiring","Switchboard","Lighting"], verified:true },
  { id: 4, name:"Sunita Rao",     cat:"Tutoring",        loc:"Delhi",     rating:5.0, reviews:89,  price:"₹500/hr", tags:["Math","Science","Board Prep"], verified:true },
  { id: 5, name:"Deepak Joshi",   cat:"Carpentry",       loc:"Pune",      rating:4.6, reviews:76,  price:"₹450/hr", tags:["Furniture","Custom Work","Repair"], verified:false },
  { id: 6, name:"Kavita Singh",   cat:"Painting",        loc:"Bangalore", rating:4.8, reviews:119, price:"₹299/hr", tags:["Interior","Exterior","Waterproof"], verified:true },
  { id: 7, name:"Rajan Nair",     cat:"Appliance Repair",loc:"Chennai",   rating:4.7, reviews:98,  price:"₹399/visit", tags:["AC","Washing Machine","Fridge"], verified:true },
  { id: 8, name:"Meena Tripathi", cat:"Pest Control",    loc:"Hyderabad", rating:4.5, reviews:54,  price:"₹599/visit", tags:["Cockroach","Termite","Rodent"], verified:true },
];

const SERVICE_REQUESTS = [
  { id:"NS-1042", customer:"Ananya Gupta",   service:"Plumbing",      provider:"Rahul Verma",    date:"2025-06-18", status:"Completed" },
  { id:"NS-1041", customer:"Kiran Shah",     service:"Home Cleaning", provider:"Priya Mehta",    date:"2025-06-19", status:"Completed" },
  { id:"NS-1043", customer:"Rohan Desai",    service:"Appliance Repair",provider:"Rajan Nair",   date:"2025-06-20", status:"In Progress" },
  { id:"NS-1044", customer:"Meena Joshi",    service:"Tutoring",      provider:"Sunita Rao",     date:"2025-06-21", status:"Confirmed" },
  { id:"NS-1045", customer:"Vikram Singh",   service:"Electrical",    provider:"Amit Patel",     date:"2025-06-22", status:"In Progress" },
  { id:"NS-1046", customer:"Pooja Sharma",   service:"Painting",      provider:"Kavita Singh",   date:"2025-06-23", status:"Confirmed" },
  { id:"NS-1047", customer:"Ajay Kulkarni",  service:"Carpentry",     provider:"Deepak Joshi",   date:"2025-06-24", status:"Cancelled" },
  { id:"NS-0887", customer:"Priti Nanda",    service:"Pest Control",  provider:"Meena Tripathi", date:"2025-06-15", status:"Completed" },
  { id:"NS-2201", customer:"Suresh Babu",    service:"Electrical",    provider:"Amit Patel",     date:"2025-06-25", status:"Confirmed" },
];

const TRACKING_DATA = {
  "NS-1042": { status:"Completed",   steps:[
    { label:"Booking Confirmed",  time:"Jun 18, 9:00 AM",  done:true  },
    { label:"Provider En Route",  time:"Jun 18, 10:15 AM", done:true  },
    { label:"Service In Progress",time:"Jun 18, 10:45 AM", done:true  },
    { label:"Service Completed",  time:"Jun 18, 12:30 PM", done:true  },
  ], provider:"Rahul Verma", cat:"Plumbing", phone:"+91 98001 23456" },
  "NS-0887": { status:"Completed",   steps:[
    { label:"Booking Confirmed",  time:"Jun 15, 8:00 AM",  done:true  },
    { label:"Provider En Route",  time:"Jun 15, 9:00 AM",  done:true  },
    { label:"Service In Progress",time:"Jun 15, 9:30 AM",  done:true  },
    { label:"Service Completed",  time:"Jun 15, 11:00 AM", done:true  },
  ], provider:"Meena Tripathi", cat:"Pest Control", phone:"+91 97002 34567" },
  "NS-2201": { status:"Confirmed",   steps:[
    { label:"Booking Confirmed",  time:"Jun 25, 8:00 AM",  done:true  },
    { label:"Provider En Route",  time:"Scheduled 10:00 AM",done:false, active:true },
    { label:"Service In Progress",time:"Awaiting arrival", done:false  },
    { label:"Service Completed",  time:"Pending",          done:false  },
  ], provider:"Amit Patel", cat:"Electrical", phone:"+91 96003 45678" },
};

let currentRating = 0;
let filteredRequests = [...SERVICE_REQUESTS];

// ── INIT ──────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderProviders(PROVIDERS);
  renderRequestsTable(SERVICE_REQUESTS);
  renderProvidersTable(PROVIDERS);
  renderAnalytics();
  setTodayMin();

  // Navbar scroll
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });

  // Hamburger
  document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.toggle("open");
  });
});

function setTodayMin() {
  const d = document.getElementById("bDate");
  if (d) d.min = new Date().toISOString().split("T")[0];
}

// ── SEARCH ────────────────────────────────
function handleSearch() {
  const query = document.getElementById("searchInput").value.trim();
  const loc   = document.getElementById("locationInput").value.trim();
  if (!query && !loc) { showToast("Please enter a service or location 🔍"); return; }

  let results = PROVIDERS;
  if (query) results = results.filter(p =>
    p.cat.toLowerCase().includes(query.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );
  if (loc) results = results.filter(p => p.loc.toLowerCase().includes(loc.toLowerCase()));

  if (results.length === 0) { showToast("No providers found. Try a different search."); return; }

  renderProviders(results);
  document.querySelector("#providers").scrollIntoView({ behavior: "smooth" });
  showToast(`Found ${results.length} provider${results.length !== 1 ? "s" : ""} 🎉`);
}

// ── CATEGORIES ────────────────────────────
function filterCategories() {
  const q = document.getElementById("catSearch").value.toLowerCase();
  document.querySelectorAll(".cat-card").forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(q) ? "" : "none";
  });
}

function filterByLocation() {
  const loc = document.getElementById("locationFilter").value;
  if (!loc) { renderProviders(PROVIDERS); return; }
  const filtered = PROVIDERS.filter(p => p.loc === loc);
  renderProviders(filtered);
  document.querySelector("#providers").scrollIntoView({ behavior:"smooth" });
  showToast(`Showing providers in ${loc}`);
}

function showProviders(cat) {
  const filtered = PROVIDERS.filter(p => p.cat === cat);
  renderProviders(filtered.length ? filtered : PROVIDERS);
  document.querySelector("#providers").scrollIntoView({ behavior:"smooth" });
  showToast(`Showing ${cat} providers`);
}

// ── PROVIDERS RENDER ─────────────────────
function renderProviders(list) {
  const grid = document.getElementById("providersGrid");
  grid.innerHTML = list.map(p => `
    <div class="provider-card">
      <div class="provider-head">
        <div class="provider-avatar">${p.name[0]}</div>
        <div>
          <div class="provider-name">${p.name} ${p.verified ? '<span title="Verified" style="color:#60A5FA;font-size:.75rem;">✔ Verified</span>' : ""}</div>
          <div class="provider-cat">${p.cat}</div>
        </div>
      </div>
      <div class="provider-rating">
        <span class="stars">${renderStars(p.rating)}</span>
        <span class="rating-val">${p.rating}</span>
        <span class="reviews-count">(${p.reviews} reviews)</span>
      </div>
      <div class="provider-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="provider-meta">
        <span class="provider-loc">📍 ${p.loc}</span>
        <span class="provider-price">${p.price}</span>
      </div>
      <div class="provider-actions">
        <button class="btn-book" onclick="bookProvider('${p.name}','${p.cat}')">Book Now</button>
        <button class="btn-contact" onclick="contactProvider('${p.name}','${p.cat}')">Contact</button>
      </div>
    </div>
  `).join("");
}

function renderStars(r) {
  const full = Math.floor(r), half = r % 1 >= 0.5;
  let s = "★".repeat(full);
  if (half) s += "☆";
  return s;
}

function bookProvider(name, cat) {
  document.getElementById("bProvider").value = name;
  document.getElementById("bCategory").value = cat;
  document.querySelector("#booking").scrollIntoView({ behavior:"smooth" });
  showToast(`${name} selected – complete your booking below`);
}

function contactProvider(name, cat) {
  const m = document.getElementById("modalContent");
  m.innerHTML = `
    <h3 style="font-family:var(--font-display);font-size:1.3rem;font-weight:800;margin-bottom:6px;">${name}</h3>
    <p style="color:var(--ink-soft);font-size:.85rem;margin-bottom:20px;">${cat} Provider</p>
    <a href="tel:+919876500000" class="btn-primary" style="display:block;text-align:center;margin-bottom:10px;">📞 Call Provider</a>
    <a href="https://wa.me/919876500000" target="_blank" class="btn-outline" style="display:block;text-align:center;">💬 WhatsApp</a>
    <p style="color:var(--ink-soft);font-size:.78rem;text-align:center;margin-top:12px;">Response typically within 15 minutes</p>
  `;
  openModal();
}

// ── BOOKING ───────────────────────────────
function submitBooking(e) {
  e.preventDefault();
  const id = "NS-" + Math.floor(1000 + Math.random() * 9000);
  showModal(`
    <div style="text-align:center">
      <div style="font-size:3rem;margin-bottom:16px;">🎉</div>
      <h3 style="font-family:var(--font-display);font-size:1.4rem;font-weight:800;margin-bottom:8px;">Booking Confirmed!</h3>
      <p style="color:var(--ink-soft);margin-bottom:20px;">Your booking ID is</p>
      <div style="background:var(--accent-lite);padding:14px 24px;border-radius:10px;margin-bottom:20px;">
        <strong style="font-size:1.6rem;color:var(--accent);font-family:var(--font-display);">${id}</strong>
      </div>
      <p style="color:var(--ink-soft);font-size:.88rem;margin-bottom:20px;">Provider will confirm within 2 hours. Track your request using this ID.</p>
      <button class="btn-primary btn-wide" onclick="demoTrack('${id}');closeModal();document.getElementById('tracking').scrollIntoView({behavior:'smooth'})">Track This Booking →</button>
    </div>
  `);
  e.target.reset();
}

// ── TRACKING ──────────────────────────────
function trackOrder() {
  const id = document.getElementById("trackId").value.trim().toUpperCase();
  if (!id) { showToast("Please enter a booking ID"); return; }
  displayTracking(id);
}

function demoTrack(id) {
  document.getElementById("trackId").value = id;
  displayTracking(id);
}

function displayTracking(id) {
  const data = TRACKING_DATA[id];
  const result = document.getElementById("trackResult");
  document.getElementById("trackIdDisplay").textContent = id;

  if (!data) {
    result.style.display = "block";
    result.innerHTML = `
      <div style="text-align:center;padding:32px 0;">
        <div style="font-size:3rem;margin-bottom:12px;">🔍</div>
        <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:8px;">Booking Not Found</h3>
        <p style="color:var(--ink-soft);">Check the ID and try again, or try a demo ID below.</p>
      </div>`;
    return;
  }

  const statusClass = {
    Confirmed:"badge-confirmed", "In Progress":"badge-progress",
    Completed:"badge-completed", Cancelled:"badge-cancelled"
  }[data.status] || "badge-confirmed";

  const timeline = data.steps.map(step => `
    <div class="timeline-step">
      <div class="tl-dot ${step.done ? "done" : step.active ? "active" : "pending"}"></div>
      <div class="tl-text">
        <strong style="color:${step.done ? "var(--green)" : step.active ? "var(--accent)" : "var(--ink-soft)"}">${step.label}</strong>
        <span>${step.time}</span>
      </div>
    </div>
  `).join("");

  result.style.display = "block";
  result.innerHTML = `
    <div class="track-header">
      <div>
        <p class="track-label">Booking ID</p>
        <h3 style="font-family:var(--font-display);font-size:1.3rem;font-weight:800;">${id}</h3>
      </div>
      <span class="track-badge ${statusClass}">${data.status}</span>
    </div>
    <div class="track-timeline">${timeline}</div>
    <div class="track-provider-card">
      <div class="provider-avatar" style="background:linear-gradient(135deg,var(--accent),#60A5FA);width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:1.1rem;">${data.provider[0]}</div>
      <div style="flex:1">
        <strong style="display:block;font-size:.9rem;">${data.provider}</strong>
        <span style="font-size:.78rem;color:var(--ink-soft);">${data.cat}</span>
      </div>
      <a href="tel:${data.phone}" class="btn-primary" style="font-size:.82rem;padding:8px 14px;">📞 Call</a>
    </div>
  `;
}

// ── RATINGS ───────────────────────────────
function setRating(n) {
  currentRating = n;
  const spans = document.querySelectorAll("#starSelect span");
  spans.forEach((s, i) => s.classList.toggle("lit", i < n));
}

function submitReview() {
  if (!currentRating) { showToast("Please select a star rating"); return; }
  const name    = document.getElementById("rName").value.trim();
  const service = document.getElementById("rService").value.trim();
  const text    = document.getElementById("rReview").value.trim();
  if (!name || !text) { showToast("Please fill in your name and review"); return; }

  const card = document.createElement("div");
  card.className = "review-card";
  card.innerHTML = `
    <div class="review-stars">${"★".repeat(currentRating)}${"☆".repeat(5-currentRating)}</div>
    <p>"${text}"</p>
    <div class="reviewer">
      <div class="avatar">${name[0].toUpperCase()}</div>
      <div><strong>${name}</strong><span>${service || "Service"} – Just now</span></div>
    </div>
  `;
  document.querySelector(".reviews-grid").prepend(card);

  document.getElementById("rName").value = "";
  document.getElementById("rService").value = "";
  document.getElementById("rReview").value = "";
  setRating(0);
  showToast("Review submitted! Thank you 🙏");
}

// ── ADMIN ─────────────────────────────────
function adminLogin() {
  const u = document.getElementById("adminUser").value;
  const p = document.getElementById("adminPass").value;
  if (u === "admin" && p === "nearserve123") {
    document.getElementById("adminLogin").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    showToast("Welcome back, Admin 👋");
  } else {
    showToast("Invalid credentials. Try admin / nearserve123");
  }
}

function adminLogout() {
  document.getElementById("adminLogin").style.display = "flex";
  document.getElementById("adminPanel").style.display = "none";
  document.getElementById("adminUser").value = "";
  document.getElementById("adminPass").value = "";
}

function switchTab(tab, btn) {
  document.querySelectorAll(".tab-pane").forEach(p => p.style.display = "none");
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("tab-" + tab).style.display = "block";
  btn.classList.add("active");
}

function renderRequestsTable(data) {
  const statusClass = {
    "Confirmed":"s-confirmed","In Progress":"s-progress",
    "Completed":"s-completed","Cancelled":"s-cancelled"
  };
  document.getElementById("requestsBody").innerHTML = data.map(r => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td>${r.customer}</td>
      <td>${r.service}</td>
      <td>${r.provider}</td>
      <td>${r.date}</td>
      <td><span class="status-pill ${statusClass[r.status] || ""}">${r.status}</span></td>
      <td class="action-btns">
        <button title="View" onclick="viewRequest('${r.id}')">👁</button>
        <button title="Edit" onclick="showToast('Edit: ${r.id}')">✏️</button>
        <button title="Delete" onclick="showToast('Deleted: ${r.id}')">🗑</button>
      </td>
    </tr>
  `).join("");
}

function renderProvidersTable(data) {
  document.getElementById("providersBody").innerHTML = data.map(p => `
    <tr>
      <td>${p.name}</td>
      <td>${p.cat}</td>
      <td>${p.loc}</td>
      <td>⭐ ${p.rating}</td>
      <td><span class="status-pill s-completed">${p.verified ? "Verified" : "Pending"}</span></td>
      <td class="action-btns">
        <button title="Edit" onclick="showToast('Edit: ${p.name}')">✏️</button>
        <button title="Remove" onclick="showToast('Removed: ${p.name}')">🗑</button>
      </td>
    </tr>
  `).join("");
}

function filterTable(q) {
  const filtered = SERVICE_REQUESTS.filter(r =>
    Object.values(r).some(v => v.toLowerCase().includes(q.toLowerCase()))
  );
  renderRequestsTable(filtered);
}

function filterByStatus(status) {
  const filtered = status
    ? SERVICE_REQUESTS.filter(r => r.status === status)
    : SERVICE_REQUESTS;
  renderRequestsTable(filtered);
}

function viewRequest(id) {
  const r = SERVICE_REQUESTS.find(x => x.id === id);
  if (!r) return;
  showModal(`
    <h3 style="font-family:var(--font-display);font-size:1.3rem;font-weight:800;margin-bottom:20px;">Request Details</h3>
    <div style="display:grid;gap:12px;font-size:.9rem;">
      <div><strong>ID:</strong> ${r.id}</div>
      <div><strong>Customer:</strong> ${r.customer}</div>
      <div><strong>Service:</strong> ${r.service}</div>
      <div><strong>Provider:</strong> ${r.provider}</div>
      <div><strong>Date:</strong> ${r.date}</div>
      <div><strong>Status:</strong> ${r.status}</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px;">
      <button class="btn-primary" onclick="showToast('Status updated');closeModal()">Mark Completed</button>
      <button class="btn-outline" onclick="closeModal()">Close</button>
    </div>
  `);
}

function openAddProvider() {
  showModal(`
    <h3 style="font-family:var(--font-display);font-size:1.2rem;font-weight:800;margin-bottom:20px;">Add New Provider</h3>
    <div style="display:flex;flex-direction:column;gap:12px;">
      <input placeholder="Full Name" style="padding:11px 14px;border:2px solid #EDEEF2;border-radius:8px;font-size:.9rem;" />
      <select style="padding:11px 14px;border:2px solid #EDEEF2;border-radius:8px;font-size:.9rem;">
        <option>Plumbing</option><option>Electrical</option><option>Home Cleaning</option>
        <option>Tutoring</option><option>Carpentry</option><option>Painting</option>
        <option>Appliance Repair</option><option>Pest Control</option><option>Beauty & Wellness</option>
      </select>
      <input placeholder="Location" style="padding:11px 14px;border:2px solid #EDEEF2;border-radius:8px;font-size:.9rem;" />
      <input placeholder="Phone Number" style="padding:11px 14px;border:2px solid #EDEEF2;border-radius:8px;font-size:.9rem;" />
      <button class="btn-primary btn-wide" onclick="showToast('Provider added successfully!');closeModal()">Add Provider</button>
    </div>
  `);
}

function renderAnalytics() {
  const catData = [
    { label:"Cleaning",  val:215, pct:85 },
    { label:"Plumbing",  val:142, pct:56 },
    { label:"Tutoring",  val:187, pct:74 },
    { label:"Electrical",val:98,  pct:39 },
    { label:"Painting",  val:109, pct:43 },
  ];
  document.getElementById("categoryChart").innerHTML = catData.map(c => `
    <div class="bar-row">
      <span class="bar-label">${c.label}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${c.pct}%"></div></div>
      <span class="bar-val">${c.val}</span>
    </div>
  `).join("");

  const weekData = [40, 62, 55, 78, 91, 85, 103];
  const days     = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const maxV     = Math.max(...weekData);
  document.getElementById("weekChart").innerHTML = `
    <div class="week-bars">
      ${weekData.map(v => `<div class="week-bar" style="height:${(v/maxV)*90}px" title="${v} bookings"></div>`).join("")}
    </div>
    <div class="week-labels">${days.map(d => `<span>${d}</span>`).join("")}</div>
  `;
}

// ── CONTACT ───────────────────────────────
function submitContact(e) {
  e.preventDefault();
  showToast("Message sent! We'll get back to you within 24 hours 📩");
  e.target.reset();
}

// ── MODAL ─────────────────────────────────
function openModal() {
  document.getElementById("modalOverlay").classList.add("open");
  document.getElementById("providerModal").classList.add("open");
}
function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.getElementById("providerModal").classList.remove("open");
}
function showModal(html) {
  document.getElementById("modalContent").innerHTML = html;
  openModal();
}

// ── TOAST ─────────────────────────────────
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3200);
}

// ── KEYBOARD ──────────────────────────────
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
  if (e.key === "Enter" && document.activeElement.id === "searchInput") handleSearch();
  if (e.key === "Enter" && document.activeElement.id === "trackId") trackOrder();
});
