// GLOBAL STATE

let dashboardData = null;
let projects = [];
let customers = [];
let tasks = [];
let bookmarkedProjects = [];

// DOM ELEMENTS

const activityList = document.getElementById("activity-list");
const activityListPage = document.getElementById("activity-list-page");
const projectList = document.getElementById("project-list");
const projectListPage = document.getElementById("project-list-page");
const customerList = document.getElementById("customer-list");
const taskList = document.getElementById("task-list");
const projectModal = document.getElementById("project-modal");
const projectForm = document.getElementById("project-form");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const profileButton = document.getElementById("profile-button");
const profileDropdown = document.getElementById("profile-dropdown");
const createProjectButton = document.getElementById("create-project-button");
const headerCreateProject = document.getElementById("header-create-project");
const projectsPageCreateProject = document.getElementById("projects-page-create-project");
const closeProjectModal = document.getElementById("close-project-modal");
const cancelProject = document.getElementById("cancel-project");
const searchInput = document.getElementById("search-input");
const mobileMenuButton = document.getElementById("mobile-menu-button");
const sidebar = document.querySelector(".sidebar");
const sidebarClose = document.getElementById("sidebar-close");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");
const pageBreadcrumb = document.getElementById("page-breadcrumb");
const pageTitle = document.getElementById("page-title");
const navItems = document.querySelectorAll(".nav-item");

// LOAD DASHBOARD JSON

async function loadDashboardData() {
    try {
        const response = await fetch("data/dashboard.json");

        if (!response.ok) {
            throw new Error(
                `HTTP error: ${response.status}`
            );
        }

        const data = await response.json();
        dashboardData = data;

        projects = data.projects || [];
        customers = data.customers || [];
        tasks = data.tasks || [];

        console.log("Dashboard data loaded successfully:");
        console.log(data);

        loadBookmarks();
        loadSavedProjects();
        renderStatistics(data);
        renderActivities(data.activities || []);
        renderProjects();
        renderCustomers();
        renderTasks();

    } catch (error) {
        console.error("Failed to load dashboard data:",error);
        showToast("Unable to load dashboard data.");}
}



// STATISTICS

function renderStatistics(data) {

    const statistics = data.statistics;

    if (!statistics) {
        return;
    }

    const customersEl = document.getElementById("total-customers");
    const revenue = document.getElementById("total-revenue");
    const activeProjects = document.getElementById("active-projects");
    const pendingTasks = document.getElementById("pending-tasks");
    const customersChange = document.getElementById("customers-change");
    const revenueChange = document.getElementById("revenue-change");
    const projectsChange = document.getElementById("projects-change");
    const tasksChange = document.getElementById("tasks-change");

    if (statistics.customers) {
        customersEl.textContent = Number(statistics.customers.value).toLocaleString();
        customersChange.textContent = statistics.customers.change + " this month";
    }

    if (statistics.revenue) {
        revenue.textContent = (statistics.revenue.currency || "$") + Number(statistics.revenue.value).toLocaleString();
        revenueChange.textContent = statistics.revenue.change + " this month";
    }

    if (statistics.projects) {
        activeProjects.textContent = Number(statistics.projects.value).toLocaleString();
        projectsChange.textContent = statistics.projects.change;
    }

    if (statistics.tasks) {
        pendingTasks.textContent = Number(statistics.tasks.value).toLocaleString();
        tasksChange.textContent = statistics.tasks.change;
    }
}

// RECENT ACTIVITY

function buildActivityItemHTML(activity) {
    const icon = getActivityIcon(activity.type);

    return `
        <div class="activity-item">
            <div class="activity-icon">
                ${icon}
            </div>
            <div class="activity-content">
                <h3>${escapeHTML(activity.title)}</h3>
                <p>${escapeHTML(activity.description)}</p>
                <span>${escapeHTML(activity.time)}</span>
            </div>
        </div>
    `;
}

function renderActivityInto(container, activities) {
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (!activities || activities.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                No recent activity found.
            </div>
        `;
        return;
    }

    activities.forEach(activity => {
        container.insertAdjacentHTML("beforeend", buildActivityItemHTML(activity));
    });
}

function renderActivities(activities) {
    // Dashboard summary panel: latest 5 only.
    renderActivityInto(activityList, activities.slice(0, 5));

    // Full "Activity" page: everything.
    renderActivityInto(activityListPage, activities);
}

// ACTIVITY ICONS

function getActivityIcon(type) {
    const icons = {
        customer: "C",
        project: "P",
        task: "T",
        payment: "$",
        system: "S"
    };
    return icons[type] || "•";
}

// PROJECTS

function buildProjectItemHTML(project) {
    const isBookmarked = bookmarkedProjects.includes(Number(project.id));
    const statusClass = String(project.status).toLowerCase();

    return `
        <div
            class="project-item"
            data-project-id="${project.id}"
        >

            <div class="project-info">
                <h3>${escapeHTML(project.name)}</h3>
                <p>${escapeHTML(project.description)}
                </p>${project.client
                        ? `
                        <small>
                            Client:${escapeHTML(project.client)}
                        </small>
                        `
                        : ""
                }
            </div>

            <div class="project-actions">
                <span class="project-status ${statusClass}">
                    ${escapeHTML(project.status)}
                </span>

                <button class="bookmark-button ${
                            isBookmarked
                                ? "bookmarked"
                                : ""
                        }
                    "
                    type="button"
                    data-project-id="${project.id}"
                    aria-label="Bookmark project"
                >
                    ${
                        isBookmarked
                            ? "★"
                            : "☆"
                    }
                </button>
            </div>
        </div>
    `;
}

function renderProjectsInto(container, projectsToRender) {
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (projectsToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                No projects found.
            </div>
        `;
        return;
    }

    projectsToRender.forEach(project => {
        container.insertAdjacentHTML("beforeend", buildProjectItemHTML(project));
    });
}

function renderProjects(searchTerm = "") {
    let filteredProjects = projects;

    if (searchTerm.trim()) {
        const search = searchTerm.toLowerCase().trim();

        filteredProjects = projects.filter(project => {
            return (
                project.name.toLowerCase().includes(search) ||
                project.description.toLowerCase().includes(search) ||
                project.status.toLowerCase().includes(search)
            );
        });
    }

    // Dashboard summary panel: latest 5 only.
    renderProjectsInto(projectList, filteredProjects.slice(0, 5));

    // Full "Projects" page: everything that matches.
    renderProjectsInto(projectListPage, filteredProjects);
}

// BOOKMARKS (delegated on both the dashboard summary list and the full Projects page list)

function handleProjectListClick(event) {
    const button = event.target.closest(".bookmark-button");

    if (!button) {
        return;
    }

    const projectId = Number(button.dataset.projectId);
    toggleBookmark(projectId);
}

if (projectList) {
    projectList.addEventListener("click", handleProjectListClick);
}

if (projectListPage) {
    projectListPage.addEventListener("click", handleProjectListClick);
}

function toggleBookmark(
    projectId
) {
    const index =
        bookmarkedProjects.indexOf(
            projectId
        );

    if (index === -1) {
        bookmarkedProjects.push(
            projectId
        );

        showToast(
            "Project bookmarked."
        );

    } else {
        bookmarkedProjects.splice(
            index,
            1
        );

        showToast(
            "Bookmark removed."
        );
    }

    saveBookmarks();
    renderProjects(searchInput ? searchInput.value : "");
}

function saveBookmarks() {
    localStorage.setItem("webflex-bookmarks",
        JSON.stringify(bookmarkedProjects)
    );
}

function loadBookmarks() {
    const saved = localStorage.getItem("webflex-bookmarks");

    if (!saved) {
        return;
    }
    try {
        bookmarkedProjects = JSON.parse(saved);
    } catch {
        bookmarkedProjects = [];
    }
}



// PROJECT LOCAL STORAGE

function saveProjects() {
    localStorage.setItem("webflex-projects",JSON.stringify(projects));
}

function loadSavedProjects() {
    const saved = localStorage.getItem("webflex-projects");

    if (!saved) {
        return;
    }

    try {
        const savedProjects = JSON.parse(saved);

        if (
            Array.isArray(savedProjects)
        ) {
            projects = savedProjects;
        }
    } catch {
        console.log("No valid saved projects found.");
    }
}

// CUSTOMERS

function buildCustomerItemHTML(customer) {
    const statusClass = String(customer.status).toLowerCase();

    return `
        <div class="project-item" data-customer-id="${customer.id}">
            <div class="project-info">
                <h3>${escapeHTML(customer.name)}</h3>
                <p>${escapeHTML(customer.email)}</p>
                <small>${escapeHTML(customer.company)} &middot; Joined ${escapeHTML(customer.joinedDate)}</small>
            </div>

            <div class="project-actions">
                <span class="project-status ${statusClass}">
                    ${escapeHTML(customer.status)}
                </span>
            </div>
        </div>
    `;
}

function renderCustomers() {
    if (!customerList) {
        return;
    }

    customerList.innerHTML = "";

    if (customers.length === 0) {
        customerList.innerHTML = `
            <div class="empty-state">
                No customers found.
            </div>
        `;
        return;
    }

    customers.forEach(customer => {
        customerList.insertAdjacentHTML("beforeend", buildCustomerItemHTML(customer));
    });
}

// TASKS

function buildTaskItemHTML(task) {
    const statusClass = String(task.status).toLowerCase().replace(/\s+/g, "-");

    return `
        <div class="project-item" data-task-id="${task.id}">
            <div class="project-info">
                <h3>${escapeHTML(task.title)}</h3>
                <p>${escapeHTML(task.project)} &middot; ${escapeHTML(task.priority)} priority</p>
                <small>Due ${escapeHTML(task.dueDate)}</small>
            </div>

            <div class="project-actions">
                <span class="project-status ${statusClass}">
                    ${escapeHTML(task.status)}
                </span>
            </div>
        </div>
    `;
}

function renderTasks() {
    if (!taskList) {
        return;
    }

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                No tasks found.
            </div>
        `;
        return;
    }

    tasks.forEach(task => {
        taskList.insertAdjacentHTML("beforeend", buildTaskItemHTML(task));
    });
}



// PROJECT MODAL


function openProjectModal() {
    if (!projectModal) {
        return;
    }

    projectModal.classList.add(
        "active"
    );

    projectModal.setAttribute(
        "aria-hidden",
        "false"
    );

    projectModal.removeAttribute(
        "inert"
    );

    document.body.style.overflow = "hidden";
    document.getElementById("project-name").focus();
}

function closeModal() {
    if (!projectModal) {
        return;
    }

    projectModal.classList.remove(
        "active"
    );

    projectModal.setAttribute(
        "aria-hidden",
        "true"
    );

    projectModal.setAttribute(
        "inert",
        ""
    );

    document.body.style.overflow ="";
    projectForm.reset();
    clearFormErrors();
}

/* Open */

createProjectButton.addEventListener(
    "click",
    openProjectModal
);

headerCreateProject.addEventListener(
    "click",
    openProjectModal
);

if (projectsPageCreateProject) {
    projectsPageCreateProject.addEventListener(
        "click",
        openProjectModal
    );
}

/* Close */

closeProjectModal.addEventListener(
    "click",
    closeModal
);

cancelProject.addEventListener(
    "click",
    closeModal
);

/* Click outside */

projectModal.addEventListener(
    "click",
    event => {
        if (
            event.target ===
            projectModal
        ) {
            closeModal();
        }
    }
);

/* Escape key */

document.addEventListener(
    "keydown",
    event => {
        if (
            event.key === "Escape" &&
            projectModal.classList.contains(
                "active"
            )
        ) {
            closeModal();
        }
    }
);



// FORM VALIDATION

projectForm.addEventListener(
    "submit",
    event => {
        event.preventDefault();
        clearFormErrors();
        const name = document.getElementById("project-name").value.trim();
        const description = document.getElementById("project-description").value.trim();
        const client = document.getElementById("project-client").value.trim();
        const status = document.getElementById("project-status").value;

        let valid = true;

        if (!name) {
            showFormError(
                "project-name-error",
                "Project name is required."
            );
            valid = false;
        } else if (
            name.length < 3
        ) {
            showFormError(
                "project-name-error",
                "Use at least 3 characters."
            );
            valid = false;
        }

        if (!description) {
            showFormError(
                "project-description-error",
                "Description is required."
            );
            valid = false;
        }

        if (!client) {
            showFormError(
                "project-client-error",
                "Client name is required."
            );
            valid = false;
        }

        if (!status) {
            showFormError(
                "project-status-error",
                "Please select a status."
            );
            valid = false;
        }

        if (!valid) {
            showToast(
                "Please fix the form errors."
            );
            return;
        }

        createProject({
            name,
            description,
            client,
            status
        });
    }
);

// FORM ERRORS


function showFormError(
    id,
    message
) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = message;
    }
}

function clearFormErrors() {
    document.querySelectorAll(".form-error").forEach(element => {
                element.textContent = "";
            }
        );
}

// CREATE PROJECT


function createProject(
    projectData
) {
    const newProject = {
        id: Date.now(),
        name: projectData.name,
        description: projectData.description,
        client: projectData.client,
        status: projectData.status,
        progress: 0,
        dueDate: "Not assigned",
        teamMembers: 1
    };

    projects.unshift(
        newProject
    );

    saveProjects();
    renderProjects(searchInput ? searchInput.value : "");
    updateProjectStatistics();
    closeModal();

    showToast(
        "Project created successfully."
    );
}

// UPDATE PROJECT STATISTICS

function updateProjectStatistics() {
    const activeProjects = projects.filter(project =>
                project.status === "Active"
        ).length;

    const activeProjectsElement = document.getElementById(
            "active-projects"
        );

    if (activeProjectsElement) {
        activeProjectsElement.textContent = activeProjects.toLocaleString();
    }
}


// THEME

function initializeTheme() {
    const savedTheme = localStorage.getItem("webflex-theme");

    if (savedTheme === "dark") {
        document.body.classList.add(
            "dark-theme"
        );
    }

    updateThemeIcon();
}

function toggleTheme() {
    document.body.classList.toggle("dark-theme");

    const dark = document.body.classList.contains("dark-theme");

    localStorage.setItem("webflex-theme",
        dark
            ? "dark"
            : "light"
    );

    updateThemeIcon();
}

function updateThemeIcon() {
    const dark =
        document.body.classList.contains("dark-theme");

    if (themeIcon) {
        themeIcon.textContent =
            dark
                ? "☀"
                : "☾";
    }
}


themeToggle.addEventListener(
    "click",
    toggleTheme
);

// NOTIFICATIONS

const notificationButton = document.getElementById("notification-button");
const notificationPanel = document.getElementById("notification-panel");

if (notificationButton && notificationPanel) {
    notificationButton.addEventListener("click", function (event) {
        event.stopPropagation();
        notificationPanel.classList.toggle("show");
    });

    document.addEventListener("click", function (event) {
        if (!notificationPanel.contains(event.target)) {
            notificationPanel.classList.remove("show");
        }
    });
}

/* ========================================
   PROFILE DROPDOWN
======================================== */

profileButton.addEventListener(
    "click",
    event => {
        event.stopPropagation();
        profileDropdown.classList.toggle("active");
    }
);


document.addEventListener(
    "click",
    event => {
        if (
            !profileDropdown.contains(event.target) &&
            !profileButton.contains(event.target)
        ) {
            profileDropdown.classList.remove("active");
        }
    }
);

// SEARCH

if (searchInput) {
    searchInput.addEventListener(
        "input",
        event => {
            renderProjects(event.target.value);
        }
    );
}

// MOBILE SIDEBAR

function openMobileSidebar() {
    sidebar.classList.add("mobile-open");
    if (sidebarOverlay) {
        sidebarOverlay.classList.add("show");
    }
}

function closeMobileSidebar() {
    sidebar.classList.remove("mobile-open");
    if (sidebarOverlay) {
        sidebarOverlay.classList.remove("show");
    }
}

mobileMenuButton.addEventListener(
    "click",
    openMobileSidebar
);

if (sidebarClose) {
    sidebarClose.addEventListener(
        "click",
        closeMobileSidebar
    );
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener(
        "click",
        closeMobileSidebar
    );
}

/* ========================================
   PAGE NAVIGATION
   Every sidebar link (and any button that says it will
   "take you" somewhere) routes through switchPage(), which
   shows the matching .page section and hides the rest.
======================================== */

const pageInfo = {
    dashboard: { breadcrumb: "Dashboard", title: "Overview" },
    projects: { breadcrumb: "Projects", title: "All Projects" },
    customers: { breadcrumb: "Customers", title: "All Customers" },
    tasks: { breadcrumb: "Tasks", title: "All Tasks" },
    activity: { breadcrumb: "Activity", title: "Recent Activity" },
    forms: { breadcrumb: "Forms", title: "Form Example" },
    components: { breadcrumb: "Components", title: "Component Library" }
};

function switchPage(pageId) {
    const targetPage = document.getElementById("page-" + pageId);

    // Unknown page id: don't break the app, just stay put.
    if (!targetPage) {
        console.warn(`No page found for "${pageId}".`);
        return;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    targetPage.classList.add("active");

    navItems.forEach(item => {
        item.classList.toggle("active", item.dataset.page === pageId);
    });

    const info = pageInfo[pageId];

    if (info) {
        if (pageBreadcrumb) {
            pageBreadcrumb.textContent = info.breadcrumb;
        }
        if (pageTitle) {
            pageTitle.textContent = info.title;
        }
    }

    document.querySelector(".main-content").scrollTo?.({ top: 0 });
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMobileSidebar();
}

// Sidebar nav links

navItems.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        const targetPageId = link.dataset.page || "dashboard";
        switchPage(targetPageId);
    });
});

// Stat cards that redirect to a page (Customers / Projects / Tasks)

document.querySelectorAll("[data-goto]").forEach(element => {
    element.addEventListener("click", () => {
        switchPage(element.dataset.goto);
    });
});

// QUICK ACTIONS

document.getElementById("add-customer-button").addEventListener(
        "click",
        () => {
            switchPage("customers");
        }
    );

document.getElementById("open-forms-button").addEventListener(
        "click",
        () => {
            switchPage("forms");
        }
    );

document.getElementById("components-button").addEventListener(
        "click",
        () => {
            switchPage("components");
        }
    );

// VIEW ALL BUTTONS

document.getElementById("view-projects-button").addEventListener(
        "click",
        () => {
            switchPage("projects");
        }
    );

document.getElementById("view-activity-button").addEventListener(
        "click",
        () => {
            switchPage("activity");
        }
    );

// EXPORT

document.getElementById("export-button").addEventListener(
        "click",
        () => {
            if (!dashboardData) {
                showToast("Dashboard data is not ready.");
                return;
            }

            const data = JSON.stringify(dashboardData,null,2);
            const blob = new Blob([data],
                    {
                        type: "application/json"
                    }
                );
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "webflex-dashboard.json";
            link.click();
            URL.revokeObjectURL(url);
            showToast("Dashboard data exported.");
        }
    );

// LOGOUT

function logout() {
    showToast("Logout functionality is for demonstration.");
}

const logoutButton = document.getElementById("logout-button");
const dropdownLogout = document.getElementById("dropdown-logout");

if (logoutButton) {
    logoutButton.addEventListener(
        "click",
        logout
    );
}

if (dropdownLogout) {
    dropdownLogout.addEventListener(
        "click",
        logout
    );
}



// TOAST

let toastTimer;

function showToast(message) {
    if (!toast) {
        return;
    }

    toastMessage.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);

    toastTimer = setTimeout(
        () => {
            toast.classList.remove("show");
        },
        2500
    );
}

// HTML SECURITY HELPER

function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}

// START APPLICATION

initializeTheme();
switchPage("dashboard");
loadDashboardData();