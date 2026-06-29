/*==========================================================
    TaskFlow - Utility Functions
==========================================================*/

/*==========================================================
    FORMAT DATE (READABLE)
==========================================================*/

export function formatDate(dateString) {

    if (!dateString) return "";

    const date = new Date(dateString);

    return date.toLocaleDateString("en-IN", {

        day: "2-digit",

        month: "short",

        year: "numeric"

    });

}

/*==========================================================
    FORMAT TIME
==========================================================*/

export function formatTime(dateString) {

    const date = new Date(dateString);

    return date.toLocaleTimeString("en-IN", {

        hour: "2-digit",

        minute: "2-digit"

    });

}

/*==========================================================
    DEBOUNCE FUNCTION (IMPORTANT FOR SEARCH)
==========================================================*/

export function debounce(func, delay = 300) {

    let timer;

    return function (...args) {

        clearTimeout(timer);

        timer = setTimeout(() => {

            func.apply(this, args);

        }, delay);

    };

}

/*==========================================================
    CAPITALIZE TEXT
==========================================================*/

export function capitalize(text) {

    if (!text) return "";

    return text.charAt(0).toUpperCase() + text.slice(1);

}

/*==========================================================
    PRIORITY WEIGHT (for future enhancements)
==========================================================*/

export function getPriorityWeight(priority) {

    switch (priority) {

        case "High":
            return 3;

        case "Medium":
            return 2;

        case "Low":
            return 1;

        default:
            return 0;

    }

}

/*==========================================================
    CHECK IF STRING IS EMPTY
==========================================================*/

export function isEmpty(value) {

    return !value || value.trim().length === 0;

}

/*==========================================================
    GENERATE RANDOM COLOR (future UI enhancement)
==========================================================*/

export function getRandomColor() {

    const colors = [

        "#6366f1",
        "#06b6d4",
        "#22c55e",
        "#f59e0b",
        "#ef4444"

    ];

    return colors[
        Math.floor(Math.random() * colors.length)
    ];

}

/*==========================================================
    LIMIT TEXT LENGTH
==========================================================*/

export function truncateText(text, limit = 50) {

    if (!text) return "";

    return text.length > limit
        ? text.substring(0, limit) + "..."
        : text;

}

/*==========================================================
    CHECK IF DUE DATE IS TODAY
==========================================================*/

export function isToday(dateString) {

    if (!dateString) return false;

    const today = new Date();

    const date = new Date(dateString);

    return (
        today.toDateString() === date.toDateString()
    );

}

/*==========================================================
    CHECK IF DATE IS PAST
==========================================================*/

export function isPastDate(dateString) {

    if (!dateString) return false;

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const date = new Date(dateString);

    return date < today;

}

/*==========================================================
    END OF UTILITIES
==========================================================*/