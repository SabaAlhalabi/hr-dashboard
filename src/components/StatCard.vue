<template>
  <div class="stat-card" :style="{ borderTopColor: color }">
    <div class="stat-icon" :style="{ background: color + '20', color: color }">
      {{ icon }}
    </div>
    <div class="stat-info">
      <p class="stat-label">{{ label }}</p>
      <p class="stat-value">{{ value }}</p>
      <p v-if="sub" class="stat-sub">{{ sub }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number],
  icon:  String,
  color: { type: String, default: '#2563eb' },
  sub:   String
})
</script>

<style scoped>
.stat-card {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 20px;
  box-shadow: var(--shadow);
  border-top: 4px solid var(--primary);
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.stat-label {
  font-size: 0.78rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

.stat-value {
  font-size: 1.7rem;
  font-weight: 700;
  font-family: var(--font-display);
  color: var(--text);
  line-height: 1.2;
  margin-top: 2px;
}

.stat-sub {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: 2px;
}
</style>
