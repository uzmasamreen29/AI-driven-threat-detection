let totalPackets = 12500;
let normalTraffic = 92;
let threatsDetected = 38;

let trafficData = [200, 400, 350, 600, 800, 750, 900];
let timeLabels = ["10:00", "10:05", "10:10", "10:15", "10:20", "10:25", "10:30"];

let attackData = [15, 10, 8, 5];
let attackLabels = ["DDoS", "Malware", "Port Scan", "Phishing"];

let threatLogs = [
  {time: "10:05", ip: "192.168.0.10", type: "DDoS", conf: "95%"},
  {time: "10:10", ip: "10.0.0.45", type: "Malware", conf: "89%"},
  {time: "10:15", ip: "172.16.0.3", type: "Port Scan", conf: "92%"},
  {time: "10:20", ip: "192.168.0.99", type: "Phishing", conf: "87%"}
];
document.getElementById("totalPackets").innerText = totalPackets;
document.getElementById("normalTraffic").innerText = normalTraffic + "%";
document.getElementById("threatsDetected").innerText = threatsDetected;
new Chart(document.getElementById("trafficChart"), {
  type: "line",
  data: {
    labels: timeLabels,
    datasets: [{
      label: "Packets",
      data: trafficData,
      borderColor: "#007bff",
      fill: false,
      tension: 0.3
    }]
  },
  options: { responsive: true }
});
new Chart(document.getElementById("attackChart"), {
  type: "pie",
  data: {
    labels: attackLabels,
    datasets: [{
      data: attackData,
      backgroundColor: ["#e74c3c", "#f39c12", "#3498db", "#2ecc71"]
    }]
  },
  options: { responsive: true }
});
let table = document.getElementById("threatTable");
threatLogs.forEach(log => {
  let row = `<tr>
    <td>${log.time}</td>
    <td>${log.ip}</td>
    <td>${log.type}</td>
    <td>${log.conf}</td>
  </tr>`;
  table.innerHTML += row;
});

