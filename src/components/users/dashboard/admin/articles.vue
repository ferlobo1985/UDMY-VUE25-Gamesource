<template>
   Show all articles
</template>

<script setup>
   import {ref} from 'vue';
   // ARTICLE STORE
   import { useArticleStore } from '@/stores/articles';
   const articleStore = useArticleStore()
   // ROUTER
   import { useRoute } from 'vue-router';
   const route = useRoute();

   const loading = ref(false);

   // GET FIRST ARTICLES
   if(!articleStore.adminArticles || route.query.reload){
      loading.value = true;
      articleStore.adminGetArticles(4)
      .finally(()=>{
          loading.value = false;
      })
   }

</script>