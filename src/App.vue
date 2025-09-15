<template>
  <div class="text-center mt-5" v-if="loading">
    <v-progress-circular
      indeterminate
      color="primary"
    />
  </div>
  <div v-else>
    <Header/>
    <RouterView />
  </div>
</template>

<script setup>
  import Header from '@/components/navigation/header.vue'
  import { firstLoad } from './composables/auth';

  const  { loading } = firstLoad();
</script>

