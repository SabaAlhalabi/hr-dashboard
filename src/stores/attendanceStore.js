// stores/attendanceStore.js

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAttendanceStore = defineStore('attendance', () => {

  const records = ref([
    { id: 1, employeeId: 1, name: 'Sarah Johnson',  date: '2024-01-15', checkIn: '08:55', checkOut: '17:10', status: 'present' },
    { id: 2, employeeId: 2, name: 'Mohammed Ali',   date: '2024-01-15', checkIn: '09:05', checkOut: '17:00', status: 'present' },
    { id: 3, employeeId: 3, name: 'Emily Clark',    date: '2024-01-15', checkIn: '10:30', checkOut: '17:00', status: 'late'    },
    { id: 4, employeeId: 4, name: 'Khalid Hassan',  date: '2024-01-15', checkIn: '--',    checkOut: '--',    status: 'absent'  },
    { id: 5, employeeId: 5, name: 'Lina Samir',     date: '2024-01-15', checkIn: '08:50', checkOut: '17:05', status: 'present' },
    { id: 6, employeeId: 7, name: 'Nour Khalil',    date: '2024-01-15', checkIn: '08:45', checkOut: '17:00', status: 'present' },
    { id: 7, employeeId: 8, name: 'Anna Brown',     date: '2024-01-15', checkIn: '09:15', checkOut: '17:00', status: 'present' },
    { id: 8, employeeId: 9, name: 'Omar Fares',     date: '2024-01-15', checkIn: '--',    checkOut: '--',    status: 'leave'   },
    { id: 9, employeeId: 10, name: 'Sophie Martin', date: '2024-01-15', checkIn: '08:30', checkOut: '17:30', status: 'present' },
  ])

  const presentCount = computed(() => records.value.filter(r => r.status === 'present').length)
  const absentCount  = computed(() => records.value.filter(r => r.status === 'absent').length)
  const lateCount    = computed(() => records.value.filter(r => r.status === 'late').length)
  const leaveCount   = computed(() => records.value.filter(r => r.status === 'leave').length)

  return { records, presentCount, absentCount, lateCount, leaveCount }
})
