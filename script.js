// Mock data for workshop demo.
// This prototype does not connect to a real database or real machine data.
const machines = [
  {
    machine_id: "MC-001",
    machine_name: "Hydraulic Press A",
    area: "Line 1",
    status: "Running",
    vibration_level: "2.1 mm/s",
    temperature: "62 C",
    last_maintenance_date: "2026-05-18",
    risk_level: "Low",
    recommended_action: "Continue normal monitoring"
  },
  {
    machine_id: "MC-002",
    machine_name: "CNC Lathe B",
    area: "Machine Shop",
    status: "Warning",
    vibration_level: "5.8 mm/s",
    temperature: "78 C",
    last_maintenance_date: "2026-04-30",
    risk_level: "High",
    recommended_action: "Inspect spindle bearing today"
  },
  {
    machine_id: "MC-003",
    machine_name: "Conveyor Motor 1",
    area: "Packing",
    status: "Running",
    vibration_level: "3.0 mm/s",
    temperature: "59 C",
    last_maintenance_date: "2026-05-10",
    risk_level: "Low",
    recommended_action: "Check belt tension next round"
  },
  {
    machine_id: "MC-004",
    machine_name: "Air Compressor X",
    area: "Utility",
    status: "Warning",
    vibration_level: "4.9 mm/s",
    temperature: "84 C",
    last_maintenance_date: "2026-03-22",
    risk_level: "Medium",
    recommended_action: "Clean filter and review pressure trend"
  },
  {
    machine_id: "MC-005",
    machine_name: "Cooling Pump P2",
    area: "Utility",
    status: "Stopped",
    vibration_level: "0.0 mm/s",
    temperature: "41 C",
    last_maintenance_date: "2026-05-01",
    risk_level: "High",
    recommended_action: "Check power supply before restart"
  },
  {
    machine_id: "MC-006",
    machine_name: "Mixer Tank M1",
    area: "Process Area",
    status: "Running",
    vibration_level: "3.7 mm/s",
    temperature: "68 C",
    last_maintenance_date: "2026-05-25",
    risk_level: "Medium",
    recommended_action: "Inspect motor coupling this week"
  },
  {
    machine_id: "MC-007",
    machine_name: "Robot Arm R3",
    area: "Assembly",
    status: "Running",
    vibration_level: "2.4 mm/s",
    temperature: "55 C",
    last_maintenance_date: "2026-05-28",
    risk_level: "Low",
    recommended_action: "No urgent action required"
  },
  {
    machine_id: "MC-008",
    machine_name: "Packaging Sealer S1",
    area: "Packing",
    status: "Warning",
    vibration_level: "4.5 mm/s",
    temperature: "76 C",
    last_maintenance_date: "2026-04-12",
    risk_level: "Medium",
    recommended_action: "Inspect heater plate and sensor"
  },
  {
    machine_id: "MC-009",
    machine_name: "Generator G1",
    area: "Power Room",
    status: "Stopped",
    vibration_level: "0.0 mm/s",
    temperature: "39 C",
    last_maintenance_date: "2026-02-19",
    risk_level: "High",
    recommended_action: "Schedule full maintenance before use"
  },
  {
    machine_id: "MC-010",
    machine_name: "Water Pump W4",
    area: "Cooling Zone",
    status: "Running",
    vibration_level: "2.9 mm/s",
    temperature: "57 C",
    last_maintenance_date: "2026-05-20",
    risk_level: "Low",
    recommended_action: "Continue routine inspection"
  }
];

const statusFilter = document.getElementById("statusFilter");
const riskFilter = document.getElementById("riskFilter");
const tableBody = document.getElementById("machineTableBody");

// Count machines by a field name, such as "status" or "risk_level".
function countBy(fieldName, data) {
  return data.reduce((summary, machine) => {
    const key = machine[fieldName];
    summary[key] = (summary[key] || 0) + 1;
    return summary;
  }, {});
}

function updateSummaryCards(data) {
  const statusCounts = countBy("status", data);
  const riskCounts = countBy("risk_level", data);

  document.getElementById("totalMachines").textContent = data.length;
  document.getElementById("runningMachines").textContent = statusCounts.Running || 0;
  document.getElementById("warningMachines").textContent = statusCounts.Warning || 0;
  document.getElementById("stoppedMachines").textContent = statusCounts.Stopped || 0;
  document.getElementById("highRiskMachines").textContent = riskCounts.High || 0;
}

function createBadge(text, type) {
  return `<span class="badge ${type}-${text.toLowerCase()}">${text}</span>`;
}

function renderTable(data) {
  tableBody.innerHTML = data.map((machine) => `
    <tr>
      <td>${machine.machine_id}</td>
      <td>${machine.machine_name}</td>
      <td>${machine.area}</td>
      <td>${createBadge(machine.status, "status")}</td>
      <td>${machine.vibration_level}</td>
      <td>${machine.temperature}</td>
      <td>${machine.last_maintenance_date}</td>
      <td>${createBadge(machine.risk_level, "risk")}</td>
      <td class="action-cell">${machine.recommended_action}</td>
    </tr>
  `).join("");

  document.getElementById("tableCount").textContent = `Showing ${data.length} machines`;
}

function renderStatusChart(data) {
  const chart = document.getElementById("statusChart");
  const statusCounts = countBy("status", data);
  const chartItems = ["Running", "Warning", "Stopped"];
  const maxCount = Math.max(...chartItems.map((status) => statusCounts[status] || 0), 1);

  chart.innerHTML = chartItems.map((status) => {
    const count = statusCounts[status] || 0;
    const width = (count / maxCount) * 100;

    return `
      <div class="bar-row">
        <span class="bar-label">${status}</span>
        <div class="bar-track">
          <div class="bar-fill ${status.toLowerCase()}" style="width: ${width}%"></div>
        </div>
        <span class="bar-value">${count}</span>
      </div>
    `;
  }).join("");
}

function getFilteredMachines() {
  const selectedStatus = statusFilter.value;
  const selectedRisk = riskFilter.value;

  return machines.filter((machine) => {
    const matchesStatus = selectedStatus === "All" || machine.status === selectedStatus;
    const matchesRisk = selectedRisk === "All" || machine.risk_level === selectedRisk;
    return matchesStatus && matchesRisk;
  });
}

function renderDashboard() {
  const filteredMachines = getFilteredMachines();

  // Keep summary and chart as the overall factory view.
  updateSummaryCards(machines);
  renderStatusChart(machines);
  renderTable(filteredMachines);
}

// Re-render the dashboard when the user changes a filter.
statusFilter.addEventListener("change", renderDashboard);
riskFilter.addEventListener("change", renderDashboard);

renderDashboard();
