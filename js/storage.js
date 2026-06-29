/*==========================================================
    TaskFlow - Local Storage Module
==========================================================*/

const TASK_STORAGE_KEY = "taskflow_tasks";

const THEME_STORAGE_KEY = "taskflow_theme";

/*==========================================================
    LOAD TASKS
==========================================================*/

export function loadTasks() {

    try {

        const storedTasks = localStorage.getItem(
            TASK_STORAGE_KEY
        );

        if (!storedTasks) {

            return [];

        }

        return JSON.parse(storedTasks);

    }

    catch (error) {

        console.error(
            "Failed to load tasks:",
            error
        );

        return [];

    }

}

/*==========================================================
    SAVE TASKS
==========================================================*/

export function saveTasks(tasks) {

    try {

        localStorage.setItem(

            TASK_STORAGE_KEY,

            JSON.stringify(tasks)

        );

    }

    catch (error) {

        console.error(

            "Failed to save tasks:",

            error

        );

    }

}

/*==========================================================
    CLEAR TASK STORAGE
==========================================================*/

export function clearTaskStorage() {

    localStorage.removeItem(

        TASK_STORAGE_KEY

    );

}

/*==========================================================
    SAVE THEME
==========================================================*/

export function saveTheme(theme) {

    try {

        localStorage.setItem(

            THEME_STORAGE_KEY,

            theme

        );

    }

    catch (error) {

        console.error(

            "Failed to save theme:",

            error

        );

    }

}

/*==========================================================
    LOAD THEME
==========================================================*/

export function loadTheme() {

    return (

        localStorage.getItem(

            THEME_STORAGE_KEY

        ) || "light"

    );

}

/*==========================================================
    APPLY SAVED THEME
==========================================================*/

export function applySavedTheme() {

    const theme = loadTheme();

    if (theme === "dark") {

        document.body.classList.add(

            "dark"

        );

    }

}

/*==========================================================
    TOGGLE THEME
==========================================================*/

export function toggleTheme(button) {

    document.body.classList.toggle(

        "dark"

    );

    const darkMode =

        document.body.classList.contains(

            "dark"

        );

    saveTheme(

        darkMode ? "dark" : "light"

    );

    if (button) {

        button.innerHTML = darkMode

            ? '<i class="fa-solid fa-sun"></i>'

            : '<i class="fa-solid fa-moon"></i>';

    }

}

/*==========================================================
    GENERATE UNIQUE ID
==========================================================*/

export function generateId() {

    return Date.now();

}