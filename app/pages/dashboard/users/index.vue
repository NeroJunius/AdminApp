<template>
  <div>
    <h1>Users</h1>
    <div v-for="u in users" :key="u.id">{{ u.name }}</div>
  </div>
</template>

<script setup>
const { data: users } = await useFetch('/api/users')
</script>
