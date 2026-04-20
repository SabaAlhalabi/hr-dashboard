import { createRouter, createWebHistory } from 'vue-router'
import Overview   from '../views/Overview.vue'
import Employees  from '../views/Employees.vue'
import Attendance from '../views/Attendance.vue'
import Salaries   from '../views/Salaries.vue'

const routes = [
  { path: '/',           component: Overview   },
  { path: '/employees',  component: Employees  },
  { path: '/attendance', component: Attendance },
  { path: '/salaries',   component: Salaries   },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
