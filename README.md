# 🖥️ NovaCore - WebFlex Pro

> 🌐 **Live Demo:** [ahmad123-uet.github.io/webflex-pro-dashboard](https://ahmad123-uet.github.io/webflex-pro-dashboard/)
> 🔗 **Repository:** [github.com/ahmad123-UET/webflex-pro-dashboard](https://github.com/ahmad123-UET/webflex-pro-dashboard)

Fully-responsive, framework-less business management dashboard developed using pure HTML5, CSS3 and Vanilla JavaScript. Developed as part of a capstone project during the TechSkillHub Frontend Development Virtual Internship, WebFlex Pro offers an enterprise-level UI experience through dynamic data rendering, dark/light mode theme switching, CRUD style project management and local storage using no third-party frameworks at all.

---

## Main Dashboard

![WebFlex Pro Screenshot](https://github.com/user-attachments/assets/83becd8f-af05-4675-88c0-25481feb5b18)

---

## ✨ Features

- 📊 **Live Statistics Cards** — Total Customers, Revenue, Active Projects, Pending Tasks rendered dynamically from JSON
- 🌙 **Dark / Light Theme Toggle** — persisted across sessions via localStorage
- 📁 **Project Management** — Create, bookmark, search, and filter projects with real-time updates
- 🔖 **Bookmark System** — Bookmark projects with one click; state persisted in localStorage
- ✅ **Form Validation** — Client-side validation with descriptive error messages before project creation
- 📤 **JSON Data Export** — Download current dashboard data as a `.json` file instantly
- 🔔 **Notifications Panel** — Dropdown notification center with activity feed
- 👤 **Profile Dropdown** — User profile panel with keyboard and click-outside support
- 📱 **Fully Responsive** — Optimized for desktop, tablet, and mobile with off-canvas sidebar on small screens
- ♿ **Accessibility First** — ARIA labels, `inert` modal attribute, focus management, WCAG AA contrast compliance
- 🎨 **UI Component Library** — Showcases buttons, badges, alerts, and form field styles
- 🍞 **Toast Notifications** — Central feedback system used across all user interactions
- ⚡ **90+ Lighthouse Score** — Confirmed in Performance, Accessibility, Best Practices & SEO

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Markup | HTML5 (Semantic) | Structure — `header`, `nav`, `main`, `aside`, `footer`, `section` |
| Styling | CSS3 — Custom Properties, Grid, Flexbox | Full theming system, layouts, responsive design |
| Logic | Vanilla JavaScript | DOM rendering, async fetch, event handling, validation |
| Data | Local JSON (`data/dashboard.json`) | Mock backend — statistics, projects, customers, tasks |
| Persistence | Web Storage API (localStorage) | Theme, bookmarks, and user-created projects |

---

## 📂 Project Structure

```
WebFlex Pro/
├── index.html          
├── style.css           
├── app.js              
└── data/
    └── dashboard.json  
```

---

## 🚀 Getting Started

No installation or build tools required.

1. Clone the repository:
   ```bash
   git clone https://github.com/ahmad123-UET/webflex-pro-dashboard.git
   ```
2. Open `index.html` in any modern browser

Or explore it instantly via the **[Live Demo](https://ahmad123-uet.github.io/webflex-pro-dashboard/)**.

---

## 🎯 How to Use

| Action | How |
|---|---|
| Toggle theme | Click the 🌙 / ☀️ icon in the navbar |
| Create a project | Click **+ New Project** → fill the form → Submit |
| Bookmark a project | Click the bookmark icon on any project card |
| Search projects | Type in the search box — results filter in real time |
| Export data | Click the **Export** button in the page header |
| Mobile navigation | Tap the ☰ hamburger icon to open the sidebar |

---

## 📚 Key Learnings

- Building a complete multi-section dashboard layout using CSS Grid and Flexbox
- Managing application state across multiple components without a framework
- Implementing a full theming system using CSS custom properties
- Using `fetch()` and `async/await` for local JSON data loading
- Persisting user preferences and data using the localStorage API
- Writing accessible, semantic HTML following WCAG standards
- Applying client-side form validation and meaningful error feedback

---

## 🔮 Future Enhancements

- Customers and Tasks dedicated views (data already in `dashboard.json`)
- Real backend integration with authentication
- Migrate to mobile-first (min-width) media query methodology
- Automated testing suite (unit + e2e)
- Formatted CSV/PDF export option

---

## 🏢 Internship Context

This project was developed as the **capstone deliverable** for the **TechSkillHub Frontend Development Virtual Internship** (15 Days — 07 Aug 2026 to 22 Aug 2026).

| Detail | Info |
|---|---|
| Intern | Hafiz Muhammad Ahmad Khan |
| Intern ID | TSH/1483C8AF |
| Domain | Frontend Development |
| Organization | TechSkillHub |
| Mode | Virtual / Work From Home |

---

## ⚠️ Disclaimer

This project was built for **educational and internship purposes**. All dashboard data is mock/static — there is no real backend, authentication, or live database.
