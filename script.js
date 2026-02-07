function closeBackbtn() {
  var allElems = document.querySelectorAll(".elam");
  var fullElems = document.querySelectorAll(".fullElem");
  var fullElemsbackbtn = document.querySelectorAll(".fullElem .back");
  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElems[elem.id].style.display = "block";
    });
  });

  fullElemsbackbtn.forEach(function (btn) {
    btn.addEventListener("click", function () {
      fullElems[btn.id].style.display = "none";
    });
  });
}
closeBackbtn();

function ToDolist() {
  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(" #taskTitle");
  let taskDetailsInput = document.querySelector(".addTask form textarea");
  let checkbox = document.querySelector(".mark-imp #check");
  var CurrentTasks = [];

  if (localStorage.getItem("currentTask")) {
    CurrentTasks = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task list is Empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");
    let sum = "";
    CurrentTasks.forEach(function (elem, index) {
      sum += `<div class="Task">
  <details>
    <summary>
      <h5>
        ${elem.task}
        <span class="${elem.imp}">imp</span>
      </h5><button id="${index}">Mark as Completed</button>
    </summary>
    <p class="task-details">${elem.details}</p>
  </details>
</div>
`;
    });
    allTask.innerHTML = sum;
    localStorage.setItem("currentTask", JSON.stringify(CurrentTasks));
    let markCompletedBtns = document.querySelectorAll(".allTask button");

    markCompletedBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        CurrentTasks.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    CurrentTasks.push({
      task: taskInput.value,
      details: taskDetailsInput.value,
      imp: checkbox.checked,
    });

    taskInput.value = "";
    taskDetailsInput.value = "";
    checkbox.checked = false;
    renderTask();
  });
}
ToDolist();
//  Daily planer js
function DailyPlanner() {
  var hours = Array.from({ length: 18 }, function (elem, idx) {
    return `${6 + idx}:00 - ${7 + idx}:00`;
  });
  let dayplandata = JSON.parse(localStorage.getItem("dayPlanner")) || {};
  var dayPlannerdiv = document.querySelector(".day-planner");
  var wholdaysum = "";
  hours.forEach(function (elem, id) {
    let savedata = dayplandata[id] || "";
    wholdaysum += `<div class="day-planner-time">
                <p>${elem}</p>
                <input  id="${id}" type="text" placeholder="...." value="${savedata}">
            </div>`;
  });

  dayPlannerdiv.innerHTML = wholdaysum;
  let dayPlannerinputs = document.querySelectorAll(".day-planner input");
  dayPlannerinputs.forEach(function (elam) {
    elam.addEventListener("input", function () {
      dayplandata[elam.id] = elam.value;
      localStorage.setItem("dayPlanner", JSON.stringify(dayplandata));
    });
  });
}
DailyPlanner();

// motivation
let motivationQuote = document.querySelector(".quote-text");
let motivationAuthor = document.querySelector(".motivation-3 h2");
async function randomQuote() {
  const response = await fetch("https://dummyjson.com/quotes/random");
  let data = await response.json();
  motivationQuote.innerHTML = data.quote;
  motivationAuthor.innerHTML = data.author;
}
randomQuote();

// pomodoro timer
(function pomodoro() {
  const display = document.querySelector(".pomo-timer h1");
  const startBtn = document.querySelector(".start-timer");
  const pauseBtn = document.querySelector(".pause-timer");
  const resetBtn = document.querySelector(".Reset-timer");
  const sessionLabel = document.querySelector(".pomo-timer .session-label");

  if (!display || !startBtn || !pauseBtn || !resetBtn) return;

  let sessionSeconds = 25 * 60;
  let remaining = sessionSeconds;
  let intervalId = null;

  if (sessionLabel) {
    sessionLabel.classList.remove("completed");
    sessionLabel.textContent = "Work Session";
  }
  function formatTime(sec) {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = Math.floor(sec % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateDisplay() {
    display.textContent = formatTime(remaining);
  }

  function startTimer() {
    if (intervalId) return; // already running
    intervalId = setInterval(() => {
      if (remaining <= 0) {
        clearInterval(intervalId);
        intervalId = null;
        remaining = 0;
        updateDisplay();
        // mark session complete
        if (sessionLabel) {
          sessionLabel.classList.add("completed");
          sessionLabel.textContent = "Session Complete";
        }
        // simple notification
        try {
          new Notification("Pomodoro", { body: "Time is up!" });
        } catch (e) {}
        return;
      }
      remaining -= 1;
      updateDisplay();
    }, 1000);
  }

  function pauseTimer() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function resetTimer() {
    pauseTimer();
    remaining = sessionSeconds;
    updateDisplay();
    if (sessionLabel) {
      sessionLabel.classList.remove("completed");
      sessionLabel.textContent = "Work Session";
    }
  }

  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);

  // initialize
  updateDisplay();
})();

// Daily Goals functionality
(function DailyGoals() {
  const listEl = document.querySelector(".goals-list");
  const inputEl = document.querySelector(".goal-input");
  const addBtn = document.querySelector(".add-goal-btn");
  const STORAGE_KEY = "dailyGoals_v1";

  if (!listEl || !inputEl || !addBtn) return;

  let goals = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  }

  function render() {
    listEl.innerHTML = "";
    goals.forEach((g, idx) => {
      const li = document.createElement("li");
      li.className = g.completed ? "completed" : "";

      const left = document.createElement("div");
      left.className = "goal-left";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!g.completed;
      cb.addEventListener("change", () => {
        goals[idx].completed = cb.checked;
        save();
        render();
      });

      const span = document.createElement("div");
      span.className = "goal-text";
      span.textContent = g.text;

      left.appendChild(cb);
      left.appendChild(span);

      const remove = document.createElement("button");
      remove.className = "goal-remove";
      remove.textContent = "✕";
      remove.addEventListener("click", () => {
        goals.splice(idx, 1);
        save();
        render();
      });

      li.appendChild(left);
      li.appendChild(remove);
      listEl.appendChild(li);
    });
  }

  addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const val = inputEl.value.trim();
    if (!val) return;
    goals.unshift({ text: val, completed: false });
    inputEl.value = "";
    save();
    render();
  });

  render();
})();

let apiKey = "792cd4fa80f24108986142016260602";
let city = "meerut";
let header1Date = document.querySelector(".header-1 h1");
let header1yers = document.querySelector(".header-1 h2");
let temp = document.querySelector(".temp");
let wedher = document.querySelector(".wedher");
let pre = document.querySelector(".pre");
let humi = document.querySelector(".humi");
let wind = document.querySelector(".Wind");

let data = null;
async function weatherAPICall() {
  let res = await fetch(
    `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`,
  );
  data = await res.json();

  temp.innerHTML = `${data.current.temp_c} °C`;
  wind.innerHTML = ` Wind : ${data.current.wind_kph} km/h`;
  humi.innerHTML = ` Humidity : ${data.current.humidity} %`;
  pre.innerHTML = ` Pressure : ${data.current.pressure_mb} mb`;
  wedher.innerHTML = ` ${data.current.condition.text}`;
}
weatherAPICall();
let date = null;
function timeDate() {
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  date = new Date();
  let hours = date.getHours();
  hours = hours % 12 || 12;
  let ampm = hours >= 12 ? "PM" : "AM";
  header1Date.innerHTML = `${daysOfWeek[date.getDay()]} ${hours}:${date.getMinutes()} ${ampm}`;
  header1yers.innerHTML = `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}
setInterval(() => {
  timeDate();
}, 1000);

let rootElemnt = document.documentElement;
var theme = document.querySelector(".thime");
let flag = 0;
theme.addEventListener("click", function () {
  if (flag == 0) {
    rootElemnt.style.setProperty("--pri", "#30364F");
    rootElemnt.style.setProperty("--sec", "#ACBAC4");
    rootElemnt.style.setProperty("--tri1", "#E1D9BC");
    rootElemnt.style.setProperty("--tri2", "#F0F0DB");
    flag = 1;
  } else if (flag == 1) {
    rootElemnt.style.setProperty("--pri", "#f8f4e1");
    rootElemnt.style.setProperty("--sec", "#4e1f00");
    rootElemnt.style.setProperty("--tri1", "#feba17");
    rootElemnt.style.setProperty("--tri2", "#74512d");
    flag = 2;
  } else if (flag == 2) {
    rootElemnt.style.setProperty("--pri", "#FBF9D1");
    rootElemnt.style.setProperty("--sec", "#E6CFA9");
    rootElemnt.style.setProperty("--tri1", "#C1856D");
    rootElemnt.style.setProperty("--tri2", "#9A3F3F");
    flag = 0;
  }
});
