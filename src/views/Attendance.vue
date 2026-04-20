<template>
  <div>
    <h1 class="page-title">Attendance</h1>
    <p class="page-sub">Track daily employee attendance records.</p>

    <!-- Stats -->
    <div class="att-stats">
      <div class="att-stat-card" style="border-top-color: #16a34a">
        <span class="att-stat-num">{{ attStore.presentCount }}</span>
        <span class="att-stat-label">Present</span>
      </div>
      <div class="att-stat-card" style="border-top-color: #dc2626">
        <span class="att-stat-num">{{ attStore.absentCount }}</span>
        <span class="att-stat-label">Absent</span>
      </div>
      <div class="att-stat-card" style="border-top-color: #d97706">
        <span class="att-stat-num">{{ attStore.lateCount }}</span>
        <span class="att-stat-label">Late</span>
      </div>
      <div class="att-stat-card" style="border-top-color: #7c3aed">
        <span class="att-stat-num">{{ attStore.leaveCount }}</span>
        <span class="att-stat-label">On Leave</span>
      </div>
    </div>

    <!-- Table -->
    <div class="card">
      <p class="card-title">📅 Today's Attendance – January 15, 2024</p>
      <table class="data-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="record in attStore.records" :key="record.id">
            <td>
              <div class="emp-cell">
                <div class="emp-avatar">{{ initials(record.name) }}</div>
                {{ record.name }}
              </div>
            </td>
            <td>{{ record.checkIn }}</td>
            <td>{{ record.checkOut }}</td>
            <td>
              <span :class="['badge', statusBadge(record.status)]">
                {{ record.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useAttendanceStore } from '../stores/attendanceStore'

const attStore = useAttendanceStore()

function initials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function statusBadge(status) {
  const map = { present: 'badge-success', absent: 'badge-danger', late: 'badge-warning', leave: 'badge-purple' }
  return map[status] || 'badge-primary'
}
</script>

<style scoped>
.att-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.att-stat-card {
  background: var(--card-bg);
  border-radius: 14px;
  padding: 20px;
  text-align: center;
  box-shadow: var(--shadow);
  border-top: 4px solid var(--primary);
}

.att-stat-num {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  font-family: var(--font-display);
}

.att-stat-label {
  display: block;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 4px;
}

.emp-cell { display: flex; align-items: center; gap: 10px; }

.emp-avatar {
  width: 32px; height: 32px;
  background: #dbeafe; color: var(--primary);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.72rem; font-weight: 700; flex-shrink: 0;
}
</style>
