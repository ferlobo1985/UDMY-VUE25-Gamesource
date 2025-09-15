<template>
    <header>
        <div class="container header_container">
            <div class="logo">
                <RouterLink :to="{name:'home'}">
                    GameSource
                </RouterLink>
            </div>
            <div>
                <ul>
                    <li v-if="!userStore.auth"> 
                        <RouterLink :to="{name:'signin'}">
                            Sign in
                        </RouterLink>
                    </li>
                    <span v-if="userStore.auth">
                        <li @click="userStore.signOut()">
                            <span>
                                Logout
                            </span>
                        </li>
                        <li>
                            <RouterLink :to="{name:'dashboard'}">
                                Dashboard
                            </RouterLink>
                        </li>
                    </span>
                    
                </ul>
            </div>
        </div>
    </header>
</template>

<script setup>
    import { useUserStore } from '@/stores/users';
    const userStore = useUserStore()
</script>