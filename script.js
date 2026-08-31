let editingIndex = "";
function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  console.log(event.target);
  const formData = new FormData(form);
  const newTask = Object.fromEntries(formData.entries());
  console.log(newTask);
  let existingData = localStorage.getItem("obj") || "[]";
  const existingTasks = JSON.parse(existingData);
  if (editingIndex !== "") {
    existingTasks[editingIndex] = newTask;
    editingIndex = "";
  } else {
    existingTasks.push(newTask);
  }
  localStorage.setItem("obj", JSON.stringify(existingTasks));
  if (newTask.state === "to-do") {
    showPanel("panel-todo");
  } else if (newTask.state === "in-progress") {
    showPanel("panel-progress");
  } else if (newTask.state === "completed") {
    showPanel("panel-completed");
  }
  form.reset();
}
function setData() {}

function GetData() {
  let data = localStorage.getItem("obj") || "[]";
  console.log(data);
  const tasks = JSON.parse(data);
  let todoDiv = document.querySelector(".AllData-todo");
  let inProgress = document.querySelector(".AllData-progress");
  let completed = document.querySelector(".AllData-completed");
  todoDiv.innerHTML = "";
  inProgress.innerHTML = "";
  completed.innerHTML = "";
  for (let [index, task] of tasks.entries()) {
    let dataDiv = document.createElement("div");
    dataDiv.id = index;
    dataDiv.classList.add("dataDiv");
    const htmlstring = `
        <p class="titleTag">${task.title}</p>
        <p class="descriptionTag">${task.description}</p>
        <p class="dateTag">${task.date}<button class="update-btn">Update</button><button class="change-state-btn">Change State</button></p>`;
    if (task.state === "to-do") {
      dataDiv.innerHTML = htmlstring;
      todoDiv.appendChild(dataDiv);
    } else if (task.state === "in-progress") {
      dataDiv.innerHTML = htmlstring;
      inProgress.appendChild(dataDiv);
    } else if (task.state === "completed") {
      dataDiv.innerHTML = htmlstring;
      completed.appendChild(dataDiv);
    }
    let changeStateBtn = dataDiv.querySelector(".change-state-btn");
    changeStateBtn.addEventListener("click", function () {
      let existing = dataDiv.querySelector(".state-change");
      if (existing) {
        existing.remove();
        return;
      }
      let stateChange = document.createElement("div");
      stateChange.classList.add("state-change");
      const htmlstring2 = `<p>State</p>
            <select id="stateChanges" name="stateChanges" class="stateChanges-${index}">
              <option value="">Please select a state</option>
              <option value="to-do">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>`;
      stateChange.innerHTML = htmlstring2;
      dataDiv.appendChild(stateChange);
      let ind = index;
      let stateChanges = document.querySelector(`.stateChanges-${ind}`);
      stateChanges.addEventListener("change", function (event) {
        let newstate = event.target.value;
        console.log(tasks[index].state);
        tasks[index].state = newstate;
        stateChanges.classList.add("hidden");
        if (newstate === "to-do") {
          dataDiv.innerHTML = htmlstring;
          todoDiv.appendChild(dataDiv);
        } else if (newstate === "in-progress") {
          dataDiv.innerHTML = htmlstring;
          inProgress.appendChild(dataDiv);
        } else if (newstate === "completed") {
          dataDiv.innerHTML = htmlstring;
          completed.appendChild(dataDiv);
        }
        console.log(newstate);
      });
    });
    let updateBtn = dataDiv.querySelector(".update-btn");
    updateBtn.addEventListener("click", function () {
      document.getElementById("title").value = task.title;
      document.getElementById("description").value = task.description;
      document.getElementById("date").value = task.date;
      document.getElementById("state").value = task.state;
      editingIndex = index;
      showPanel("panel-create");
    });
  }
}
const sidebar = document.querySelector(".sidebar");
const menuToggle = document.getElementById("menuToggle");
const menuItems = document.querySelectorAll(".menu-item");

menuToggle.addEventListener("click", function () {
  sidebar.classList.toggle("closed");
});

for (let i = 0; i < menuItems.length; i++) {
  menuItems[i].addEventListener("click", function () {
    for (let j = 0; j < menuItems.length; j++) {
      menuItems[j].classList.remove("active");
    }
    menuItems[i].classList.add("active");
  });
}

function showPanel(id) {
  let allPanels = document.querySelectorAll(".panel");
  for (let i = 0; i < allPanels.length; i++) {
    allPanels[i].classList.remove("active");
  }
  document.getElementById(id).classList.add("active");
}
