<template>
  <div>
    <h1>User Detail</h1>
    <p>ID: {{ id }}</p>
  </div>
</template>

<script setup>
const route = useRoute()
const id = route.params.id
</script>
