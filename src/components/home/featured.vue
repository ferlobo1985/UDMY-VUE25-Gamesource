<template>
    <div v-if="articleStore.getHomeArticles">
        <v-row align="center" justify="center" dense class="mt-7 mb-10">
            <v-col cols="12" md="6" v-for="(article,index) in articleStore.getHomeArticles">

                <v-card
                    class="mx-auto"
                    hover
                >
                    <v-card-title>
                        {{ article.title }}
                    </v-card-title>

                     <v-card-subtitle>
                        {{ article.game }}
                    </v-card-subtitle>

                    <v-divider thickness="5" color="info" class="ma-1"/>

                    <v-card-text>{{ article.excerpt }}</v-card-text>

                    <v-card-actions>
                        <v-btn
                            color="info"
                            text="Read"
                            link
                            :to="{name:'article',params:{id:article.id}}"
                        />
                    </v-card-actions>

                </v-card>

            </v-col>
        </v-row>
    </div>
</template>

<script setup>
    /// ARTICLE STORE
    import { useArticleStore } from '@/stores/articles';
    const articleStore = useArticleStore();
</script>