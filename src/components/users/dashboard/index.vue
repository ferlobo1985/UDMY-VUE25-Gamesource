<template>
    <div class="container-fluid">
        <div class="row">

            <nav
                id="sidebarMenu"
                class="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse"
            >
                <div class="position-sticky pt-3">
                    <ul class="nav flex-column">
                        <li class="nav-item">
                            <RouterLink class="nav-link" :to="{name:'dashboard'}">
                                <v-icon icon="mdi-view-dashboard"/>
                                Dashboard
                            </RouterLink>
                        </li>
                        <li class="nav-item">
                            <RouterLink class="nav-link" :to="{name:'user_profile'}">
                                <v-icon icon="mdi-account"/>
                                Profile
                            </RouterLink>
                        </li>
                        <li class="nav-item" v-if="userStore.user.isAdmin">
                            <RouterLink class="nav-link" :to="{name:'admin_articles'}">
                                <v-icon icon="mdi-note-outline"/>
                                Articles
                            </RouterLink>
                        </li>
                        <li class="nav-item" v-if="userStore.user.isAdmin">
                            <RouterLink class="nav-link" :to="{name:'admin_add'}">
                                <v-icon icon="mdi-note-edit-outline"/>
                                Add articles
                            </RouterLink>
                        </li>
                    </ul>
                </div>
            </nav>
            <main
                id="admin_body"
                class="col-md-9 ms-sm-auto col-lg-10 px-md-4"
            >
                <div>
                    <router-view/>
                </div>
            </main>

        </div>
    </div>
</template>

<script setup>
    import { useUserStore } from '@/stores/users'
    const userStore = useUserStore();
</script>

