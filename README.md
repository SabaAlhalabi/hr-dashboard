# HRFlow – HR Dashboard

A full-featured Human Resources dashboard built with Vue.js 3, Pinia, and Vue Router. This project demonstrates intermediate-to-advanced Vue.js skills including Composition API, state management with Pinia, and multi-page routing.

---

## Features

- **Overview Page** – Key stats, department breakdown, recently joined employees
- **Employees Page** – Full employee list with search, filter by department/status, add/delete employees
- **Attendance Page** – Daily attendance tracking with present/absent/late/on-leave status
- **Salaries Page** – Payroll overview with summary stats and department filter
- **Persistent Sidebar** – Navigation with active route highlighting

---

## Vue.js Concepts Used

| Concept | Where Used |
|---------|-----------|
| Composition API (`setup`) | All views and components |
| `ref` & `reactive` | Local component state |
| `computed` | Filtered lists, salary stats, attendance counts |
| `defineProps` | StatCard component receives label, value, icon, color |
| Pinia Store | `employeeStore` and `attendanceStore` manage global state |
| Vue Router | 4 pages: Overview, Employees, Attendance, Salaries |
| `RouterLink` & `RouterView` | Navigation and page rendering |

---

## Tech Stack

- **Vue.js 3** (Composition API)
- **Pinia** (state management)
- **Vue Router 4** (multi-page navigation)
- **Vite** (build tool)
- **CSS3** (scoped styles per component)

---

## Project Structure

```
hr-dashboard/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.js              # App entry – registers Pinia and Vue Router
    ├── App.vue              # Root layout with Sidebar and RouterView
    ├── router/
    │   └── index.js         # Route definitions
    ├── stores/
    │   ├── employeeStore.js # Pinia store – employees state and actions
    │   └── attendanceStore.js # Pinia store – attendance records
    ├── components/
    │   ├── Sidebar.vue      # Navigation sidebar
    │   └── StatCard.vue     # Reusable statistics card
    ├── views/
    │   ├── Overview.vue     # Dashboard home page
    │   ├── Employees.vue    # Employee management page
    │   ├── Attendance.vue   # Attendance tracking page
    │   └── Salaries.vue     # Payroll page
    └── assets/
        └── style.css        # Global CSS variables and shared styles
```

---

## Installation & Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/hr-dashboard.git
cd hr-dashboard

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

---

## Author

**Saba Alhalabi**  
Frontend Web Developer  
Vue.js 3 · Pinia · Vue Router · Composition API
