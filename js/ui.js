/*==========================================================
    TaskFlow - UI Module
==========================================================*/

import { elements, state, renderApplication } from "./main.js";

import {
    getTaskStatistics,
    isTaskOverdue
} from "./taskManager.js";

import {
    saveTasks
} from "./storage.js";

/*==========================================================
    RENDER TASKS
==========================================================*/

export function renderTasks(tasks) {

    elements.taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        li.dataset.id = task.id;

        if (task.completed) {

            li.classList.add("completed");

        }

        if (isTaskOverdue(task)) {

            li.classList.add("overdue");

        }

        if (task.priority === "High") {

            li.classList.add("high-priority");

        }

        li.innerHTML = `

            <input type="checkbox"
                   class="task-check"
                   ${task.completed ? "checked" : ""}>

            <div class="task-content">

                <div class="task-title">
                    ${task.title}
                </div>

                <div class="task-meta">

                    <span class="category">
                        ${task.category}
                    </span>

                    <span class="priority ${task.priority.toLowerCase()}">
                        ${task.priority}
                    </span>

                    ${task.dueDate ? `
                        <span class="due-date">
                            📅 ${task.dueDate}
                        </span>
                    ` : ""}

                    <span class="created-date">
                        🕒 ${task.createdAt}
                    </span>

                </div>

            </div>

            <div class="task-actions">

                <button class="edit-btn">
                    ✏️
                </button>

                <button class="delete-btn">
                    🗑️
                </button>

            </div>

        `;

        elements.taskList.appendChild(li);

    });

}

/*==========================================================
    UPDATE DASHBOARD
==========================================================*/

export function updateDashboard(tasks) {

    const stats = getTaskStatistics();

    elements.totalTasks.textContent = stats.total;

    elements.completedTasks.textContent = stats.completed;

    elements.pendingTasks.textContent = stats.pending;

}

/*==========================================================
    UPDATE PROGRESS BAR
==========================================================*/

export function updateProgressBar(tasks) {

    const stats = getTaskStatistics();

    let percent = 0;

    if (stats.total > 0) {

        percent = Math.round(
            (stats.completed / stats.total) * 100
        );

    }

    elements.progressFill.style.width = `${percent}%`;

    elements.progressPercent.textContent = `${percent}%`;

}

/*==========================================================
    EMPTY STATE
==========================================================*/

export function updateEmptyState(tasks) {

    if (tasks.length === 0) {

        elements.emptyState.classList.remove("hidden");

        elements.taskList.style.display = "none";

    } else {

        elements.emptyState.classList.add("hidden");

        elements.taskList.style.display = "flex";

    }

}

/*==========================================================
    TOAST NOTIFICATION
==========================================================*/

export function showToast(message, type = "info") {

    const toast = elements.toast;

    toast.textContent = message;

    toast.className = "";

    toast.classList.add("show", type);

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}

/*==========================================================
    CHARACTER COUNTER
==========================================================*/

export function updateCharacterCounter(count) {

    elements.characterCount.textContent =
        `${count} / 100`;

}

/*==========================================================
    OPTIONAL: FORCE RE-RENDER
==========================================================*/

export function forceRender() {

    renderApplication();

}

/*==========================================================
    END OF UI MODULE
==========================================================*/