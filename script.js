// HTML Elements

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");


// Get today's date

function getToday() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Display current date

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });


// Load tasks

let tasks = JSON.parse(localStorage.getItem("tasks"));


// Sample tasks for first-time users

if (tasks === null) {

    tasks = [
        {
            id: 1,
            text: "Complete Week 2 Internship Project",
            completed: false,
            createdDate: getToday()
        },
        {
            id: 2,
            text: "Practice JavaScript DOM Manipulation",
            completed: false,
            createdDate: getToday()
        },
        {
            id: 3,
            text: "Update Personal Portfolio Website",
            completed: false,
            createdDate: getToday()
        },
        {
            id: 4,
            text: "Upload Project to GitHub",
            completed: true,
            createdDate: getToday()
        },
        {
            id: 5,
            text: "Prepare LinkedIn Project Post",
            completed: true,
            createdDate: getToday()
        }
    ];

    saveTasks();

}


// Add missing date fields to older saved tasks.
// These older tasks are not counted as new today.

tasks.forEach(task => {

    if (!task.createdDate) {
        task.createdDate = "";
    }

});

saveTasks();


// Save tasks

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Chart instances

let pieChart = null;
let barChart = null;


// Initialize Pie Chart

function createPieChart() {

    const ctx = document.getElementById("taskPieChart");

    pieChart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: ["Pending", "Completed"],

            datasets: [{

                data: [0, 0],

                backgroundColor: [
                    "#F0A65A",
                    "#38C9A5"
                ],

                borderColor: "#1B1930",

                borderWidth: 4,

                hoverOffset: 10

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        color: "#D8D4EC",

                        padding: 20,

                        usePointStyle: true

                    }

                }

            }

        }

    });

}


// Initialize Bar Chart

function createBarChart() {

    const ctx = document.getElementById("taskBarChart");

    barChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Pending",
                "Completed",
                "New Today"
            ],

            datasets: [{

                label: "Number of Tasks",

                data: [0, 0, 0],

                backgroundColor: [
                    "#F0A65A",
                    "#38C9A5",
                    "#9B8AFB"
                ],

                borderRadius: 8,

                borderSkipped: false,

                maxBarThickness: 65

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                x: {

                    ticks: {

                        color: "#D8D4EC"

                    },

                    grid: {

                        display: false

                    }

                },

                y: {

                    beginAtZero: true,

                    ticks: {

                        precision: 0,

                        color: "#AAA5C5"

                    },

                    grid: {

                        color: "rgba(170, 165, 197, 0.12)"

                    }

                }

            }

        }

    });

}


// Calculate percentage

function calculatePercentage(value, total) {

    if (total === 0) {
        return 0;
    }

    return Math.round((value / total) * 100);

}


// Update Dashboard and Charts

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    const today = getToday();

    const newTasks = tasks.filter(
        task => task.createdDate === today
    ).length;


    // Percentages

    const pendingPercentage =
        calculatePercentage(pending, total);

    const completedPercentage =
        calculatePercentage(completed, total);

    const newPercentage =
        calculatePercentage(newTasks, total);


    // Update statistic cards

    document.getElementById("totalCount").textContent = total;

    document.getElementById("pendingCount").textContent = pending;

    document.getElementById("completedCount").textContent = completed;

    document.getElementById("newCount").textContent = newTasks;


    document.getElementById("pendingPercent").textContent =
        pendingPercentage + "% of total tasks";

    document.getElementById("completedPercent").textContent =
        completedPercentage + "% of total tasks";

    document.getElementById("newPercent").textContent =
        newPercentage + "% of total tasks";


    // Update Pie Chart

    pieChart.data.datasets[0].data = [
        pending,
        completed
    ];

    pieChart.update();


    // Update Bar Chart

    barChart.data.datasets[0].data = [
        pending,
        completed,
        newTasks
    ];

    barChart.update();

}


// Display Tasks

function displayTasks() {

    pendingTasks.innerHTML = "";

    completedTasks.innerHTML = "";


    tasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        // Task Text

        const span = document.createElement("span");

        span.className = "task-text";

        span.textContent = task.text;


        // Actions

        const actions = document.createElement("div");

        actions.className = "task-actions";


        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {

            const updatedText = prompt("Edit your task:", task.text);

            if (updatedText === null) {
                return;
            }

            if (updatedText.trim() === "") {

                alert("Task cannot be empty!");

                return;

            }

            task.text = updatedText.trim();

            saveTasks();

            displayTasks();

        });


        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {

            if (confirm("Are you sure you want to delete this task?")) {

                tasks = tasks.filter(item => item.id !== task.id);

                saveTasks();

                displayTasks();

            }

        });


        // Append Buttons

        actions.appendChild(editBtn);

        actions.appendChild(deleteBtn);


        // Append Elements

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(actions);


        // Separate Pending and Completed

        if (task.completed) {

            li.classList.add("completed");

            completedTasks.appendChild(li);

        } else {

            pendingTasks.appendChild(li);

        }

    });


    // Empty Messages

    if (!tasks.some(task => !task.completed)) {

        pendingTasks.innerHTML =
            '<li class="empty-message">No pending tasks. Great work!</li>';

    }

    if (!tasks.some(task => task.completed)) {

        completedTasks.innerHTML =
            '<li class="empty-message">No completed tasks yet.</li>';

    }


    // Refresh statistics and charts

    updateDashboard();

}


// Add New Task

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }


    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false,

        createdDate: getToday()

    };


    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

}


// Add Button Event

addTaskBtn.addEventListener("click", addTask);


// Enter Key Event

taskInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        addTask();

    }

});


// Start Application

createPieChart();

createBarChart();

displayTasks();