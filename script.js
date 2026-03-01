// 🌙 Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
}

// 📊 Project Data (Sample Dataset)
let commits = 12;
let files = 4;
let hours = 6;

// 🔢 Animated Counter Function
function animateValue(id, end, duration) {
  let start = 0;
  let range = end - start;
  let stepTime = Math.abs(Math.floor(duration / range));
  let current = start;

  let timer = setInterval(() => {
    current++;
    document.getElementById(id).innerText = current;
    if (current === end) clearInterval(timer);
  }, stepTime);
}

animateValue("commits", commits, 1000);
animateValue("files", files, 800);
animateValue("hours", hours, 900);

// 📈 Data Statistics Calculations
let total = commits + files + hours;

let commitPercent = ((commits / total) * 100).toFixed(1);
let filePercent = ((files / total) * 100).toFixed(1);
let hourPercent = ((hours / total) * 100).toFixed(1);

let average = (total / 3).toFixed(2);

// Display Statistics
document.getElementById("percentage").innerText =
  `Commits: ${commitPercent}% | Files: ${filePercent}% | Hours: ${hourPercent}%`;

document.getElementById("average").innerText =
  `Average (Mean) Value: ${average}`;

// 📊 Chart.js Visualization
const ctx = document.getElementById("statsChart");

new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Commits", "Files", "Hours"],
    datasets: [{
      label: "Project Data Statistics",
      data: [commits, files, hours],
      backgroundColor: ["#2c7be5", "#00d97e", "#f6c343"]
    }]
  }
});