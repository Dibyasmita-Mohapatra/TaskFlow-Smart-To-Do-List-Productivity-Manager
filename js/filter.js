/*==========================================================
    TaskFlow - Filter Module
==========================================================*/

/*==========================================================
    APPLY ALL FILTERS
==========================================================*/

export function applyFilters(state) {

    let tasks = [...state.tasks];

    tasks = filterByStatus(
        tasks,
        state.filter
    );

    tasks = filterBySearch(
        tasks,
        state.search
    );

    tasks = sortTaskList(
        tasks,
        state.sort
    );

    return tasks;

}

/*==========================================================
    FILTER STATUS
==========================================================*/

function filterByStatus(tasks, filter) {

    switch (filter) {

        case "active":

            return tasks.filter(task => !task.completed);

        case "completed":

            return tasks.filter(task => task.completed);

        default:

            return tasks;

    }

}

/*==========================================================
    SEARCH
==========================================================*/

function filterBySearch(tasks, searchText) {

    if (!searchText.trim()) {

        return tasks;

    }

    const keyword = searchText
        .trim()
        .toLowerCase();

    return tasks.filter(task => {

        return (

            task.title
                .toLowerCase()
                .includes(keyword)

            ||

            task.category
                .toLowerCase()
                .includes(keyword)

            ||

            task.priority
                .toLowerCase()
                .includes(keyword)

        );

    });

}

/*==========================================================
    SORT
==========================================================*/

function sortTaskList(tasks, sortType) {

    const sorted = [...tasks];

    switch (sortType) {

        case "oldest":

            sorted.sort(

                (a, b) => a.id - b.id

            );

            break;

        case "alphabet":

            sorted.sort((a, b) =>

                a.title.localeCompare(b.title)

            );

            break;

        case "priority":

            sorted.sort(

                comparePriority

            );

            break;

        case "dueDate":

            sorted.sort(

                compareDueDate

            );

            break;

        case "newest":

        default:

            sorted.sort(

                (a, b) => b.id - a.id

            );

    }

    return sorted;

}

/*==========================================================
    PRIORITY SORT
==========================================================*/

function comparePriority(a, b) {

    const priorityRank = {

        High: 3,

        Medium: 2,

        Low: 1

    };

    return (

        priorityRank[b.priority]

        -

        priorityRank[a.priority]

    );

}

/*==========================================================
    DUE DATE SORT
==========================================================*/

function compareDueDate(a, b) {

    if (!a.dueDate && !b.dueDate) {

        return 0;

    }

    if (!a.dueDate) {

        return 1;

    }

    if (!b.dueDate) {

        return -1;

    }

    return (

        new Date(a.dueDate)

        -

        new Date(b.dueDate)

    );

}

/*==========================================================
    SEARCH HELPER
==========================================================*/

export function searchTasks(tasks, keyword) {

    return filterBySearch(

        tasks,

        keyword

    );

}

/*==========================================================
    SORT HELPER
==========================================================*/

export function sortTasks(tasks, sortType) {

    return sortTaskList(

        tasks,

        sortType

    );

}

/*==========================================================
    FILTER HELPER
==========================================================*/

export function filterTasks(tasks, filter) {

    return filterByStatus(

        tasks,

        filter

    );

}

/*==========================================================
    RESET FILTER STATE
==========================================================*/

export function resetFilters(state) {

    state.filter = "all";

    state.search = "";

    state.sort = "newest";

}

/*==========================================================
    END OF MODULE
==========================================================*/