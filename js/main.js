/*==========================================================
    TaskFlow - Main Entry Point
==========================================================*/

import {
    loadTasks,
    saveTasks,
    applySavedTheme,
    toggleTheme
} from "./storage.js";

import {
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    clearCompletedTasks,
    deleteAllTasks
} from "./taskManager.js";

import {
    renderTasks,
    updateDashboard,
    updateProgressBar,
    updateEmptyState,
    updateCharacterCounter
} from "./ui.js";

import {
    applyFilters
} from "./filter.js";

/*==========================================================
    APPLICATION STATE
==========================================================*/

export const state = {

    tasks: [],

    filter: "all",

    search: "",

    sort: "newest"

};

/*==========================================================
    DOM ELEMENTS
==========================================================*/

export const elements = {

    taskForm: document.getElementById("taskForm"),

    taskInput: document.getElementById("taskInput"),

    category: document.getElementById("category"),

    priority: document.getElementById("priority"),

    dueDate: document.getElementById("dueDate"),

    taskList: document.getElementById("taskList"),

    searchInput: document.getElementById("searchInput"),

    sortTasks: document.getElementById("sortTasks"),

    filterButtons: document.querySelectorAll(".filter-btn"),

    totalTasks: document.getElementById("totalTasks"),

    completedTasks: document.getElementById("completedTasks"),

    pendingTasks: document.getElementById("pendingTasks"),

    progressFill: document.getElementById("progressFill"),

    progressPercent: document.getElementById("progressPercent"),

    characterCount: document.getElementById("characterCount"),

    emptyState: document.getElementById("emptyState"),

    clearCompleted: document.getElementById("clearCompleted"),

    deleteAll: document.getElementById("deleteAll"),

    toast: document.getElementById("toast"),

    themeBtn: document.getElementById("themeBtn")

};

/*==========================================================
    INITIALIZE APPLICATION
==========================================================*/

function init() {

    applySavedTheme();

    state.tasks = loadTasks();

    updateThemeIcon();

    renderApplication();

    registerEvents();

}

/*==========================================================
    RENDER APPLICATION
==========================================================*/

export function renderApplication() {

    const filteredTasks = applyFilters(state);

    renderTasks(filteredTasks);

    updateDashboard(state.tasks);

    updateProgressBar(state.tasks);

    updateEmptyState(filteredTasks);

}

/*==========================================================
    SAVE + RENDER
==========================================================*/

export function refreshApplication() {

    saveTasks(state.tasks);

    renderApplication();

}

/*==========================================================
    REGISTER EVENTS
==========================================================*/

function registerEvents() {

    elements.taskForm.addEventListener(
        "submit",
        handleAddTask
    );

    elements.searchInput.addEventListener(
        "input",
        handleSearch
    );

    elements.sortTasks.addEventListener(
        "change",
        handleSort
    );

    elements.taskInput.addEventListener(
        "input",
        handleCharacterCounter
    );

    elements.filterButtons.forEach(button => {

        button.addEventListener(
            "click",
            handleFilter
        );

    });

    elements.clearCompleted.addEventListener(
        "click",
        handleClearCompleted
    );

    elements.deleteAll.addEventListener(
        "click",
        handleDeleteAll
    );

    elements.themeBtn.addEventListener(
        "click",
        handleThemeToggle
    );

    elements.taskList.addEventListener(
        "click",
        handleTaskActions
    );

    elements.taskList.addEventListener(
        "change",
        handleCheckbox
    );

}

/*==========================================================
    ADD TASK
==========================================================*/

function handleAddTask(event) {

    event.preventDefault();

    addTask();

}

/*==========================================================
    SEARCH
==========================================================*/

function handleSearch(event) {

    state.search = event.target.value.trim();

    renderApplication();

}

/*==========================================================
    SORT
==========================================================*/

function handleSort(event) {

    state.sort = event.target.value;

    renderApplication();

}

/*==========================================================
    FILTER
==========================================================*/

function handleFilter(event) {

    elements.filterButtons.forEach(button => {

        button.classList.remove("active");

    });

    event.target.classList.add("active");

    state.filter = event.target.dataset.filter;

    renderApplication();

}

/*==========================================================
    CHARACTER COUNTER
==========================================================*/

function handleCharacterCounter() {

    updateCharacterCounter(

        elements.taskInput.value.length

    );

}

/*==========================================================
    CLEAR COMPLETED
==========================================================*/

function handleClearCompleted() {

    clearCompletedTasks();

}

/*==========================================================
    DELETE ALL
==========================================================*/

function handleDeleteAll() {

    deleteAllTasks();

}

/*==========================================================
    THEME
==========================================================*/

function handleThemeToggle() {

    toggleTheme(elements.themeBtn);

    updateThemeIcon();

}

function updateThemeIcon() {

    if (document.body.classList.contains("dark")) {

        elements.themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        elements.themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

}

/*==========================================================
    TASK BUTTONS
==========================================================*/

function handleTaskActions(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const task = button.closest(".task");

    if (!task) return;

    const id = Number(task.dataset.id);

    if (button.classList.contains("edit-btn")) {

        updateTask(id);

    }

    if (button.classList.contains("delete-btn")) {

        deleteTask(id);

    }

}

/*==========================================================
    CHECKBOX
==========================================================*/

function handleCheckbox(event) {

    if (!event.target.classList.contains("task-check")) return;

    const task = event.target.closest(".task");

    toggleTask(

        Number(task.dataset.id)

    );

}

/*==========================================================
    SAVE BEFORE EXIT
==========================================================*/

window.addEventListener("beforeunload", () => {

    saveTasks(state.tasks);

});

/*==========================================================
    START
==========================================================*/

init();