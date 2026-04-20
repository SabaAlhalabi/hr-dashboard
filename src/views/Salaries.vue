<template>
  <div>
    <h1 class="page-title">Salaries</h1>
    <p class="page-sub">Monthly payroll overview for all employees.</p>

    <!-- Summary Cards -->
    <div class="sal-stats">
      <div class="sal-stat-card">
        <span class="sal-label">Total Monthly Payroll</span>
        <span class="sal-value">${{ store.totalSalaries.toLocaleString() }}</span>
      </div>
      <div class="sal-stat-card">
        <span class="sal-label">Average Salary</span>
        <span class="sal-value">${{ avgSalary.toLocaleString() }}</span>
      </div>
      <div class="sal-stat-card">
        <span class="sal-label">Highest Salary</span>
        <span class="sal-value">${{ highestSalary.toLocaleString() }}</span>
      </div>
      <div class="sal-stat-card">
        <span class="sal-label">Lowest Salary</span>
        <span class="sal-value">${{ lowestSalary.toLocaleString() }}</span>
      </div>
    </div>

    <!-- Salary Table -->
    <div class="card">
      <div class="table-header">
        <p class="card-title">💰 Payroll Details</p>
        <select v-model="filterDept" class="dept-filter">
          <option value="all">All Departments</option>
          <option v-for="dept in store.departments" :key="dept" :value="dept">{{ dept }}</option>
        </select>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Position</th>
            <th>Base Salary</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in filteredBySalaryDept" :key="emp.id">
            <td>
              <div class="emp-cell">
                <div class="emp-avatar">{{ initials(emp.name) }}</div>
                {{ emp.name }}
              </div>
            </td>
            <td>{{ emp.department }}</td>
            <td>{{ emp.position }}</td>
            <td>
              <strong>${{ emp.salary.toLocaleString() }}</strong>
            </td>
            <td>
              <span :class="['badge', emp.status === 'active' ? 'badge-success' : 'badge-warning']">
                {{ emp.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useEmployeeStore } from '../stores/employeeStore'

const store = useEmployeeStore()
const filterDept = ref('all')

const avgSalary = computed(() =>
  Math.round(store.totalSalaries / store.totalEmployees)
)

const highestSalary = computed(() =>
  Math.max(...store.employees.map(e => e.salary))
)

const lowestSalary = computed(() =>
  Math.min(...store.employees.map(e => e.salary))
)

const filteredBySalaryDept = computed(() =>
  filterDept.value === 'all'
    ? store.employees
    : store.employees.filter(e => e.department === filterDept.value)
)

function initials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}
</script>

<style scoped>
.sal-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.sal-stat-card {
  background: var(--card-bg);
  border-radius: 14px;
  padding: 20px 24px;
  box-shadow: var(--shadow);
  border-left: 4px solid var(--primary);
}

.sal-label {
  display: block;
  font-size: 0.78rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.sal-value {
  display: block;
  font-size: 1.6rem;
  font-weight: 700;
  font-family: var(--font-display);
  color: var(--text);
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.table-header .card-title { margin-bottom: 0; }

.dept-filter {
  padding: 8px 12px;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  font-size: 0.85rem;
  outline: none;
  background: white;
}

.dept-filter:focus { border-color: var(--primary); }

.emp-cell { display: flex; align-items: center; gap: 10px; }

.emp-avatar {
  width: 32px; height: 32px;
  background: #dbeafe; color: var(--primary);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.72rem; font-weight: 700; flex-shrink: 0;
}
</style>
