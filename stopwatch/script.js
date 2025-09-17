let startTime, updatedTime, difference = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;
let lastLapTime = 0;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function formatTime(ms) {
  let milliseconds = Math.floor(ms % 1000).toString().padStart(3, "0");
  let totalSeconds = Math.floor(ms / 1000);
  let hours = Math.floor(totalSeconds / 3600).toString().padStart(2, "0");
  let minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, "0");
  let seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function updateDisplay() {
  updatedTime = Date.now() - startTime + difference;
  display.innerText = formatTime(updatedTime);
}

function startTimer() {
  if (!isRunning) {
    startTime = Date.now();
    timerInterval = setInterval(updateDisplay, 10);
    isRunning = true;
  }
}

function pauseTimer() {
  if (isRunning) {
    clearInterval(timerInterval);
    difference += Date.now() - startTime;
    isRunning = false;
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  startTime = 0;
  updatedTime = 0;
  difference = 0;
  display.innerText = "00:00:00.000";
  laps.innerHTML = "";
  lapCount = 0;
  lastLapTime = 0;
}

function recordLap() {
  if (isRunning) {
    lapCount++;
    let currentLapTime = Date.now() - startTime + difference;
    let lapDuration = currentLapTime - lastLapTime;
    lastLapTime = currentLapTime;

    let li = document.createElement("li");
    li.innerHTML = `<span>Lap ${lapCount}</span> <span>${formatTime(currentLapTime)} (+${formatTime(lapDuration)})</span>`;
    laps.appendChild(li);
  }
}

function clearLaps() {
  laps.innerHTML = "";
  lapCount = 0;
  lastLapTime = 0;
}

// Event listeners
document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);
document.getElementById("lap").addEventListener("click", recordLap);
document.getElementById("clearLaps").addEventListener("click", clearLaps);

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") isRunning ? pauseTimer() : startTimer();
  if (e.key.toLowerCase() === "r") resetTimer();
  if (e.key.toLowerCase() === "l") recordLap();
});
