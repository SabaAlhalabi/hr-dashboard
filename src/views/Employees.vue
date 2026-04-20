<template>
  <div>
    <h1 class="page-title">Employees</h1>
    <p class="page-sub">Manage all employees in your organization.</p>

    <!-- Filters -->
    <div class="card filters-card">
      <div class="filters-row">
        <input
          v-model="store.searchQuery"
          type="text"
          placeholder="🔍 Search by name or position..."
          class="filter-input"
        />
        <select v-model="store.filterDept" class="filter-select">
          <option value="all">All Departments</option>
          <option v-for="dept in store.departments" :key="dept" :value="dept">
            {{ dept }}
          </option>
        </select>
        <select v-model="store.filterStatus" class="filter-select">
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="on-leave">On Leave</option>
        </select>
        <button class="btn-add-emp" @click="showForm = !showForm">
          {{ showForm ? '✕ Cancel' : '+ Add Employee' }}
        </button>
      </div>
    </div>

    <!-- Add Employee Form -->
    <div v-if="showForm" class="card form-card">
      <p class="card-title">➕ Add New Employee</p>
      <div class="form-grid">
        <input v-model="newEmp.name"       placeholder="Full Name"  class="form-input" />
        <input v-model="newEmp.position"   placeholder="Position"   class="form-input" />
        <select v-model="newEmp.department" class="form-input">
          <option value="">Select Department</option>
          <option v-for="dept in store.departments" :key="dept" :value="dept">{{ dept }}</option>
        </select>
        <input v-model.number="newEmp.salary" type="number" placeholder="Salary ($)" class="form-input" />
        <input v-model="newEmp.joinDate"   type="date"     class="form-input" />
        <select v-model="newEmp.status" class="form-input">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="on-leave">On Leave</option>
        </select>
      </div>
      <button class="btn-submit" @click="submitEmployee">Save Employee</button>
      <p v-if="formError" class="form-error">{{ formError }}</p>
    </div>

    <!-- Results Count -->
    <p class="results-label">
      Showing <strong>{{ store.filteredEmployees.length }}</strong> of {{ store.totalEmployees }} employees
    </p>

    <!-- Employees Table -->
    <div class="card">
      <table class="data-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Attendance</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="store.filteredEmployees.length === 0">
            <td colspan="7" style="text-align:center; color:var(--text-muted); padding:30px;">
              No employees found.
            </td>
          </tr>
          <tr v-for="emp in store.filteredEmployees" :key="emp.id">
            <td>
              <div class="emp-cell">
                <div class="emp-avatar">{{ initials(emp.name) }}</div>
                <div>
                  <p class="emp-name">{{ emp.name }}</p>
                  <p class="emp-join">Since {{ emp.joinDate }}</p>
                </div>
              </div>
            </td>
            <td>{{ emp.department }}</td>
            <td>{{ emp.position }}</td>
            <td>${{ emp.salary.toLocaleString() }}</td>
            <td>
              <div class="attendance-bar">
                <div class="bar-fill" :style="{ width: emp.attendance + '%', background: attendanceColor(emp.attendance) }"></div>
              </div>
              <span class="attendance-num">{{ emp.attendance }}%</span>
            </td>
            <td>
              <span :class="['badge', statusBadge(emp.status)]">{{ emp.status }}</span>
            </td>
            <td>
              <button class="btn-delete" @click="store.deleteEmployee(emp.id)" title="Delete">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useEmployeeStore } from '../stores/employeeStore'

const store = useEmployeeStore()

const showForm = ref(false)
const formError = ref('')

const newEmp = reactive({
  name: '', position: '', department: '',
  salary: '', joinDate: '', status: 'active'
})

function submitEmployee() {
  if (!newEmp.name || !newEmp.position || !newEmp.department || !newEmp.salary) {
    formError.value = 'Please fill in all required fields.'
    return
  }
  store.addEmployee({ ...newEmp })
  Object.assign(newEmp, { name: '', position: '', department: '', salary: '', joinDate: '', status: 'active' })
  showForm.value = false
  formError.value = ''
}

function initials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function statusBadge(status) {
  return { active: 'badge-success', inactive: 'badge-danger', 'on-leave': 'badge-warning' }[status] || 'badge-primary'
}

function attendanceColor(val) {
  if (val >= 90) return '#16a34a'
  if (val >= 75) return '#d97706'
  return '#dc2626'
}
</script>

<style scoped>
.filters-card { margin-bottom: 16px; padding: 16px 24px; }

.filters-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

.filter-input, .filter-select {
  padding: 9px 14px;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  font-size: 0.88rem;
  outline: none;
  background: white;
  color: var(--text);
}

.filter-input { flex: 1; min-width: 200px; }
.filter-input:focus, .filter-select:focus { border-color: var(--primary); }

.btn-add-emp {
  padding: 9px 18px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  white-space: nowrap;
}

.btn-add-emp:hover { background: var(--primary-dark); }

.form-card { margin-bottom: 16px; }

.form-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 14px;
}

.form-input {
  padding: 9px 14px;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  font-size: 0.88rem;
  outline: none;
}

.form-input:focus { border-color: var(--primary); }

.btn-submit {
  padding: 10px 24px;
  background: var(--success);
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.9rem;
}

.form-error { color: var(--danger); font-size: 0.85rem; margin-top: 8px; }

.results-label { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px; }

.emp-cell { display: flex; align-items: center; gap: 10px; }

.emp-avatar {
  width: 36px; height: 36px;
  background: #dbeafe; color: var(--primary);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem; font-weight: 700; flex-shrink: 0;
}

.emp-name { font-weight: 600; font-size: 0.88rem; }
.emp-join { font-size: 0.75rem; color: var(--text-muted); }

.attendance-bar {
  width: 70px; height: 6px;
  background: #e2e8f0; border-radius: 3px;
  overflow: hidden; margin-bottom: 2px;
}

.bar-fill { height: 100%; border-radius: 3px; transition: width 0.4s; }
.attendance-num { font-size: 0.78rem; color: var(--text-muted); }

.btn-delete {
  background: none; border: none;
  font-size: 1rem; padding: 4px 8px;
  border-radius: 6px;
}
.btn-delete:hover { background: #fee2e2; }
</style>
