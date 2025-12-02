<template>
  <header class="navbar">
    <button @click="logout">Logout</button>
  </header>
</template>

<script setup>
const { logout } = useAuth()
</script>
