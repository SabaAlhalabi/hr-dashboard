// stores/employeeStore.js
// Pinia store using Composition API style (setup store)

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useEmployeeStore = defineStore('employees', () => {

  // ── State ──────────────────────────────────────────
  const employees = ref([
    { id: 1,  name: 'Sarah Johnson',   department: 'Engineering',  position: 'Senior Developer',  salary: 5800, status: 'active',   joinDate: '2020-03-15', attendance: 96 },
    { id: 2,  name: 'Mohammed Ali',    department: 'Design',       position: 'UI/UX Designer',    salary: 4500, status: 'active',   joinDate: '2021-06-01', attendance: 92 },
    { id: 3,  name: 'Emily Clark',     department: 'Marketing',    position: 'Marketing Manager', salary: 5200, status: 'active',   joinDate: '2019-11-20', attendance: 88 },
    { id: 4,  name: 'Khalid Hassan',   department: 'Engineering',  position: 'Junior Developer',  salary: 3200, status: 'active',   joinDate: '2022-09-10', attendance: 95 },
    { id: 5,  name: 'Lina Samir',      department: 'HR',           position: 'HR Specialist',     salary: 3800, status: 'active',   joinDate: '2021-02-14', attendance: 91 },
    { id: 6,  name: 'James Wilson',    department: 'Finance',      position: 'Accountant',        salary: 4200, status: 'inactive', joinDate: '2020-07-30', attendance: 70 },
    { id: 7,  name: 'Nour Khalil',     department: 'Engineering',  position: 'DevOps Engineer',   salary: 5500, status: 'active',   joinDate: '2021-04-05', attendance: 98 },
    { id: 8,  name: 'Anna Brown',      department: 'Design',       position: 'Graphic Designer',  salary: 3600, status: 'active',   joinDate: '2022-01-18', attendance: 89 },
    { id: 9,  name: 'Omar Fares',      department: 'Marketing',    position: 'SEO Specialist',    salary: 3400, status: 'on-leave', joinDate: '2023-03-01', attendance: 75 },
    { id: 10, name: 'Sophie Martin',   department: 'Finance',      position: 'Finance Manager',   salary: 6000, status: 'active',   joinDate: '2018-09-12', attendance: 94 },
  ])

  const searchQuery    = ref('')
  const filterDept     = ref('all')
  const filterStatus   = ref('all')

  // ── Computed ────────────────────────────────────────
  const totalEmployees = computed(() => employees.value.length)

  const activeEmployees = computed(() =>
    employees.value.filter(e => e.status === 'active').length
  )

  const onLeaveEmployees = computed(() =>
    employees.value.filter(e => e.status === 'on-leave').length
  )

  const totalSalaries = computed(() =>
    employees.value.reduce((sum, e) => sum + e.salary, 0)
  )

  const avgAttendance = computed(() => {
    const total = employees.value.reduce((sum, e) => sum + e.attendance, 0)
    return Math.round(total / employees.value.length)
  })

  const departments = computed(() => {
    const depts = [...new Set(employees.value.map(e => e.department))]
    return depts
  })

  const filteredEmployees = computed(() => {
    return employees.value.filter(emp => {
      const matchSearch = emp.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          emp.position.toLowerCase().includes(searchQuery.value.toLowerCase())
      const matchDept   = filterDept.value   === 'all' || emp.department === filterDept.value
      const matchStatus = filterStatus.value === 'all' || emp.status     === filterStatus.value
      return matchSearch && matchDept && matchStatus
    })
  })

  const departmentStats = computed(() => {
    const stats = {}
    employees.value.forEach(e => {
      if (!stats[e.department]) {
        stats[e.department] = { count: 0, totalSalary: 0 }
      }
      stats[e.department].count++
      stats[e.department].totalSalary += e.salary
    })
    return Object.entries(stats).map(([name, data]) => ({
      name,
      count: data.count,
      avgSalary: Math.round(data.totalSalary / data.count)
    }))
  })

  // ── Actions ─────────────────────────────────────────
  function addEmployee(employee) {
    const newEmp = {
      ...employee,
      id: Date.now(),
      attendance: 100
    }
    employees.value.push(newEmp)
  }

  function deleteEmployee(id) {
    employees.value = employees.value.filter(e => e.id !== id)
  }

  function updateStatus(id, status) {
    const emp = employees.value.find(e => e.id === id)
    if (emp) emp.status = status
  }

  return {
    // state
    employees,
    searchQuery,
    filterDept,
    filterStatus,
    // computed
    totalEmployees,
    activeEmployees,
    onLeaveEmployees,
    totalSalaries,
    avgAttendance,
    departments,
    filteredEmployees,
    departmentStats,
    // actions
    addEmployee,
    deleteEmployee,
    updateStatus
  }
})
