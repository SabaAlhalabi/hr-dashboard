<template>
  <div>
    <h1 class="page-title">Dashboard Overview</h1>
    <p class="page-sub">Welcome back! Here's what's happening today.</p>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <StatCard
        label="Total Employees"
        :value="store.totalEmployees"
        icon="👥"
        color="#2563eb"
        :sub="`${store.activeEmployees} active`"
      />
      <StatCard
        label="On Leave"
        :value="store.onLeaveEmployees"
        icon="🏖️"
        color="#d97706"
        sub="This month"
      />
      <StatCard
        label="Avg Attendance"
        :value="store.avgAttendance + '%'"
        icon="📅"
        color="#16a34a"
        sub="This month"
      />
      <StatCard
        label="Total Salaries"
        :value="'$' + store.totalSalaries.toLocaleString()"
        icon="💰"
        color="#7c3aed"
        sub="Monthly payroll"
      />
    </div>

    <div class="overview-grid">

      <!-- Department Breakdown -->
      <div class="card">
        <p class="card-title">🏢 Department Breakdown</p>
        <table class="data-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Employees</th>
              <th>Avg Salary</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="dept in store.departmentStats" :key="dept.name">
              <td><strong>{{ dept.name }}</strong></td>
              <td>
                <span class="badge badge-primary">{{ dept.count }}</span>
              </td>
              <td>${{ dept.avgSalary.toLocaleString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Recent Employees -->
      <div class="card">
        <p class="card-title">🆕 Recently Joined</p>
        <table class="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Join Date</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="emp in recentEmployees" :key="emp.id">
              <td>
                <div class="emp-name-cell">
                  <div class="emp-avatar">{{ initials(emp.name) }}</div>
                  {{ emp.name }}
                </div>
              </td>
              <td>{{ emp.position }}</td>
              <td>{{ emp.joinDate }}</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useEmployeeStore } from '../stores/employeeStore'
import StatCard from '../components/StatCard.vue'

const store = useEmployeeStore()

// Get 5 most recently joined employees
const recentEmployees = computed(() =>
  [...store.employees]
    .sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
    .slice(0, 5)
)

function initials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.overview-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.emp-name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.emp-avatar {
  width: 32px;
  height: 32px;
  background: #dbeafe;
  color: var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  flex-shrink: 0;
}

@media (max-width: 1100px) {
  .stats-grid   { grid-template-columns: repeat(2, 1fr); }
  .overview-grid { grid-template-columns: 1fr; }
}
</style>
