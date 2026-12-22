const API = "/api/applications";
const $ = (id) => document.getElementById(id);
const dialog = $("applicationDialog");
let toastTimer;

$("today").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });

function notify(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) {
    let message = "Something went wrong. Please try again.";
    try { const body = await response.json(); message = body.detail || body.message || body.title || message; } catch (_) {}
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

async function loadStats() {
  try {
    const stats = await request(API + "/stats");
    $("totalCount").textContent = stats.total ?? 0;
    $("appliedCount").textContent = stats.applied ?? 0;
    $("interviewCount").textContent = stats.interview ?? 0;
    $("offerCount").textContent = stats.offer ?? 0;
  } catch (error) { notify(error.message); }
}

async function loadApplications() {
  const params = new URLSearchParams();
  if ($("searchInput").value.trim()) params.set("search", $("searchInput").value.trim());
  if ($("statusFilter").value) params.set("status", $("statusFilter").value);
  try {
    const items = await request(API + (params.size ? "?" + params.toString() : ""));
    $("resultCount").textContent = items.length + (items.length === 1 ? " record" : " records");
    const rows = items.map(item => {
      const status = item.status || "Applied";
      return `<tr>
        <td class="company-cell"><strong>${escapeHtml(item.company)}</strong><small>${escapeHtml(item.role)}</small></td>
        <td>${escapeHtml(item.location || "—")}</td>
        <td>${escapeHtml(item.appliedDate || "—")}</td>
        <td><span class="status-pill status-${escapeHtml(status)}">${escapeHtml(status)}</span></td>
        <td class="actions"><button data-edit="${item.id}" aria-label="Edit application">Edit</button><button data-delete="${item.id}" aria-label="Delete application">Delete</button></td>
      </tr>`;
    }).join("");
    $("applicationRows").innerHTML = rows || '<tr><td colspan="5" class="empty">No applications found. Add your first opportunity to get started.</td></tr>';
    $("mobileList").innerHTML = items.map(item => {
      const status = item.status || "Applied";
      return `<article class="application-item"><div class="item-top"><div><strong>${escapeHtml(item.company)}</strong><small>${escapeHtml(item.role)} · ${escapeHtml(item.location || "Location not set")}</small></div><span class="status-pill status-${escapeHtml(status)}">${escapeHtml(status)}</span></div><div class="item-bottom"><small>${escapeHtml(item.appliedDate || "Date not set")}</small><div class="actions"><button data-edit="${item.id}">Edit</button><button data-delete="${item.id}">Delete</button></div></div></article>`;
    }).join("") || '<p class="empty">No applications found. Add your first opportunity to get started.</p>';
  } catch (error) {
    $("applicationRows").innerHTML = '<tr><td colspan="5" class="empty">Could not load applications. Check the server and database connection.</td></tr>';
    notify(error.message);
  }
}

function resetForm() {
  $("applicationForm").reset();
  $("applicationId").value = "";
  $("appliedDate").value = new Date().toISOString().slice(0, 10);
  $("status").value = "Applied";
  $("dialogTitle").textContent = "Add application";
  $("saveButton").textContent = "Save application";
  $("formError").textContent = "";
}

function openNew() {
  resetForm();
  dialog.showModal();
}

async function openEdit(id) {
  try {
    const item = await request(API + "/" + id);
    resetForm();
    $("applicationId").value = item.id;
    ["company", "role", "location", "jobType", "salary", "status", "appliedDate", "recruiterName", "recruiterEmail", "jobUrl", "notes"].forEach(key => {
      $(key).value = item[key] ?? "";
    });
    $("dialogTitle").textContent = "Edit application";
    $("saveButton").textContent = "Update application";
    dialog.showModal();
  } catch (error) { notify(error.message); }
}

async function deleteApplication(id) {
  if (!confirm("Delete this job application? This action cannot be undone.")) return;
  try {
    await request(API + "/" + id, { method: "DELETE" });
    notify("Application deleted");
    await Promise.all([loadApplications(), loadStats()]);
  } catch (error) { notify(error.message); }
}

$("addButton").addEventListener("click", openNew);
$("closeDialog").addEventListener("click", () => dialog.close());
$("cancelButton").addEventListener("click", () => dialog.close());
$("searchInput").addEventListener("input", () => {
  clearTimeout(window.searchDelay);
  window.searchDelay = setTimeout(loadApplications, 250);
});
$("statusFilter").addEventListener("change", loadApplications);

document.addEventListener("click", event => {
  const edit = event.target.closest("[data-edit]");
  const del = event.target.closest("[data-delete]");
  if (edit) openEdit(edit.dataset.edit);
  if (del) deleteApplication(del.dataset.delete);
});

$("applicationForm").addEventListener("submit", async event => {
  event.preventDefault();
  $("formError").textContent = "";
  const id = $("applicationId").value;
  const payload = {};
  ["company", "role", "location", "jobType", "salary", "status", "appliedDate", "recruiterName", "recruiterEmail", "jobUrl", "notes"].forEach(key => {
    const value = $(key).value.trim();
    payload[key] = value || null;
  });
  if (!payload.company || !payload.role) {
    $("formError").textContent = "Company name and job role are required.";
    return;
  }
  $("saveButton").disabled = true;
  try {
    await request(id ? API + "/" + id : API, {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(payload)
    });
    dialog.close();
    notify(id ? "Application updated" : "Application saved");
    await Promise.all([loadApplications(), loadStats()]);
  } catch (error) {
    $("formError").textContent = error.message;
  } finally {
    $("saveButton").disabled = false;
  }
});

loadApplications();
loadStats();