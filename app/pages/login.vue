<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div class="w-full max-w-md bg-white rounded-xl shadow-md p-8">
      <h1 class="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Login
      </h1>

      <form @submit.prevent="submit" class="space-y-5">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input 
            v-model="email" 
            type="email"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input 
            v-model="pass" 
            type="password"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Your password"
          />
        </div>

        <p v-if="error" class="text-sm text-red-600 text-center">{{ error }}</p>

        <button 
          type="submit"
          :disabled="loading"
          :aria-busy="loading"
          class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          <span v-if="loading">Logging in...</span>
          <span v-else>Login</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'auth'
})

import { useAuth } from '~/composables/useAuth'

const { login } = useAuth()

const email = ref('')
const pass = ref('')

const loading = ref(false)
const error = ref('')

const submit = async () => {
  error.value = ''
  loading.value = true
  try {
    const ok = await login(email.value, pass.value)
    if (ok) navigateTo('/dashboard')
    else error.value = 'Invalid credentials. Please try again.'
  } catch (e) {
    error.value = 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
