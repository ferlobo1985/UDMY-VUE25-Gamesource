<template>
    <div class="container">
        <HomeCarousel/>
        <Featured/>
    </div>
</template>

<script setup>
    import HomeCarousel from './homeCarousel.vue';
    import Featured from './featured.vue';

    /// ARTICLE STORE
    import { useArticleStore } from '@/stores/articles';
    const articleStore = useArticleStore();

    if(!articleStore.homeArticles){
        articleStore.getArticles(8)
    }

</script>
