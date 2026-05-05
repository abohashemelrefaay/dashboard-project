const API_KEY = "AIzaSyC5mI1iRxc2250hXRfA91dQTRguflawIgE";
const SHEET_ID = "1rSGq8GFEUXs1ID2DRAUs8w0swgZ9QNV85FcsTATzVFI";


// ================= DASHBOARD =================
async function loadDashboard() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Dashboard!A2:G2?key=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.values) return;

  const d = data.values[0];

  document.getElementById("dashboard").innerHTML = `
    <div class="grid">
      <div class="card">Drivers: ${d[0]}</div>
      <div class="card">Bikes: ${d[1]}</div>
      <div class="card">Maintenance: ${d[2]}</div>
      <div class="card">Violations Money: ${d[3]}</div>
      <div class="card">Violations: ${d[4]}</div>
      <div class="card">License Exp: ${d[5]}</div>
      <div class="card">Insurance Exp: ${d[6]}</div>
    </div>
  `;
}


// ================= SEARCH =================
async function search() {

  const plate = document.getElementById("plate").value.trim();

  document.getElementById("status").innerHTML = "Searching...";
  document.getElementById("result").innerHTML = "";

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Master_Data!A:Z?key=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  if (!data.values) return;

  const rows = data.values;

  const result = rows.find((r, i) => i > 0 && r[0] == plate);

  document.getElementById("status").innerHTML = "";

  if (!result) {
    document.getElementById("result").innerHTML = "❌ Not Found";
    return;
  }

  document.getElementById("result").innerHTML = `
    <div class="grid">

      <div class="card">Driver: ${result[2]}</div>
      <div class="card">Bike: ${result[1]}</div>
      <div class="card">Mobile: ${result[3]}</div>
      <div class="card">License: ${result[4]}</div>
      <div class="card">Insurance: ${result[5]}</div>
      <div class="card">Bike Status: ${result[6]}</div>
      <div class="card">Driver Status: ${result[7]}</div>
      <div class="card">Violations: ${result[10]}</div>
      <div class="card">Total: ${result[11]}</div>

    </div>
  `;
}


// auto run dashboard
window.onload = loadDashboard;