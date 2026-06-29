/*==========================================================
    TaskFlow - Task Manager
==========================================================*/

import { state, elements, renderApplication } from "./main.js";

import {
    saveTasks,
    clearTaskStorage,
    generateId
} from "./storage.js";

import {
    showToast
} from "./ui.js";

/*==========================================================
    CREATE TASK
==========================================================*/

export function addTask() {

    const title = elements.taskInput.value.trim();

    const category = elements.category.value;

    const priority = elements.priority.value;

    const dueDate = elements.dueDate.value;

    /* Validation */

    if (title === "") {

        showToast(
            "Please enter a task.",
            "warning"
        );

        elements.taskInput.focus();

        return;

    }

    if (title.length > 100) {

        showToast(
            "Task cannot exceed 100 characters.",
            "warning"
        );

        return;

    }

    /* Task Object */

    const task = {

        id: generateId(),

        title,

        category,

        priority,

        dueDate,

        completed: false,

        createdAt: new Date().toLocaleString()

    };

    /* Update State */

    state.tasks.unshift(task);

    /* Save */

    saveTasks(state.tasks);

    /* Update UI */

    renderApplication();

    /* Reset Form */

    resetForm();

    /* Success */

    showToast(
        "Task added successfully!",
        "success"
    );

}

/*==========================================================
    RESET FORM
==========================================================*/

function resetForm() {

    elements.taskForm.reset();

    elements.characterCount.textContent = "0 / 100";

    elements.taskInput.focus();

}

/*==========================================================
    TOGGLE COMPLETE
==========================================================*/

export function toggleTask(id) {

    const task = state.tasks.find(task => task.id === id);

    if (!task) return;

    task.completed = !task.completed;

    saveTasks(state.tasks);

    renderApplication();

    showToast(

        task.completed
            ? "Task completed!"
            : "Task marked active.",

        "success"

    );

}

/*==========================================================
    FIND TASK
==========================================================*/

function findTask(id) {

    return state.tasks.find(

        task => task.id === id

    );

}

/*==========================================================
    FIND TASK INDEX
==========================================================*/

function findTaskIndex(id) {

    return state.tasks.findIndex(

        task => task.id === id

    );

}

/*==========================================================
    UPDATE TASK
==========================================================*/

export function updateTask(id) {

    const task = findTask(id);

    if (!task) {

        showToast(
            "Task not found.",
            "error"
        );

        return;

    }

    const updatedTitle = prompt(
        "Edit your task:",
        task.title
    );

    if (updatedTitle === null) {

        return;

    }

    const title = updatedTitle.trim();

    if (title === "") {

        showToast(
            "Task cannot be empty.",
            "warning"
        );

        return;

    }

    if (title.length > 100) {

        showToast(
            "Maximum 100 characters allowed.",
            "warning"
        );

        return;

    }

    task.title = title;

    saveTasks(state.tasks);

    renderApplication();

    showToast(
        "Task updated successfully!",
        "success"
    );

}

/*==========================================================
    DELETE TASK
==========================================================*/

export function deleteTask(id) {

    const index = findTaskIndex(id);

    if (index === -1) {

        showToast(
            "Task not found.",
            "error"
        );

        return;

    }

    const confirmDelete = confirm(
        "Delete this task?"
    );

    if (!confirmDelete) {

        return;

    }

    state.tasks.splice(index, 1);

    saveTasks(state.tasks);

    renderApplication();

    showToast(
        "Task deleted successfully!",
        "success"
    );

}

/*==========================================================
    CLEAR COMPLETED TASKS
==========================================================*/

export function clearCompletedTasks() {

    const completedTasks = state.tasks.filter(
        task => task.completed
    );

    if (completedTasks.length === 0) {

        showToast(
            "No completed tasks found.",
            "info"
        );

        return;

    }

    const confirmClear = confirm(
        "Remove all completed tasks?"
    );

    if (!confirmClear) {

        return;

    }

    state.tasks = state.tasks.filter(
        task => !task.completed
    );

    saveTasks(state.tasks);

    renderApplication();

    showToast(
        "Completed tasks removed.",
        "success"
    );

}

/*==========================================================
    DELETE ALL TASKS
==========================================================*/

export function deleteAllTasks() {

    if (state.tasks.length === 0) {

        showToast(
            "Task list is already empty.",
            "info"
        );

        return;

    }

    const confirmDelete = confirm(

        "Delete ALL tasks?\n\nThis action cannot be undone."

    );

    if (!confirmDelete) {

        return;

    }

    state.tasks = [];

    clearTaskStorage();

    renderApplication();

    showToast(
        "All tasks deleted.",
        "success"
    );

}

/*==========================================================
    GET TASK BY ID
==========================================================*/

export function getTask(id) {

    return findTask(id);

}

/*==========================================================
    GET ALL TASKS
==========================================================*/

export function getAllTasks() {

    return [...state.tasks];

}

/*==========================================================
    TASK STATISTICS
==========================================================*/

export function getTaskStatistics() {

    const total = state.tasks.length;

    const completed = state.tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    return {

        total,

        completed,

        pending

    };

}

/*==========================================================
    CHECK OVERDUE
==========================================================*/

export function isTaskOverdue(task) {

    if (!task.dueDate) {

        return false;

    }

    if (task.completed) {

        return false;

    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const due = new Date(task.dueDate);

    return due < today;

}

/*==========================================================
    END OF TASK MANAGER
==========================================================*/