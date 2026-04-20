<template>
  <aside class="sidebar">
    <div class="sidebar-logo">
      <span class="logo-icon">⬡</span>
      <span class="logo-text">HRFlow</span>
    </div>

    <nav class="sidebar-nav">
      <p class="nav-section-label">Main Menu</p>

      <RouterLink to="/"           class="nav-item" active-class="nav-active">
        <span class="nav-icon">📊</span> Overview
      </RouterLink>
      <RouterLink to="/employees"  class="nav-item" active-class="nav-active">
        <span class="nav-icon">👥</span> Employees
      </RouterLink>
      <RouterLink to="/attendance" class="nav-item" active-class="nav-active">
        <span class="nav-icon">📅</span> Attendance
      </RouterLink>
      <RouterLink to="/salaries"   class="nav-item" active-class="nav-active">
        <span class="nav-icon">💰</span> Salaries
      </RouterLink>
    </nav>

    <div class="sidebar-footer">
      <div class="user-info">
        <div class="user-avatar">SA</div>
        <div>
          <p class="user-name">Saba Admin</p>
          <p class="user-role">HR Manager</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.sidebar {
  width: 240px;
  min-height: 100vh;
  background: var(--sidebar-bg);
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 8px;
  margin-bottom: 36px;
}

.logo-icon {
  font-size: 1.6rem;
  color: var(--primary);
}

.logo-text {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: white;
  font-weight: 700;
}

.nav-section-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #475569;
  padding: 0 8px;
  margin-bottom: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: 10px;
  color: var(--sidebar-text);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 4px;
  transition: all 0.2s;
}

.nav-item:hover {
  background: #1e293b;
  color: white;
}

.nav-active {
  background: var(--primary) !important;
  color: white !important;
}

.nav-icon { font-size: 1rem; }

.sidebar-footer {
  margin-top: auto;
  border-top: 1px solid #1e293b;
  padding-top: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  background: var(--primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 700;
}

.user-name {
  font-size: 0.85rem;
  color: white;
  font-weight: 600;
}

.user-role {
  font-size: 0.75rem;
  color: var(--sidebar-text);
}
</style>
