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
                    <li>
                        <RouterLink :to="{name:'signin'}">
                            Sign in
                        </RouterLink>
                    </li>
                    <li>
                        <span>
                            Logout
                        </span>
                    </li>
                    <li>
                        <RouterLink :to="{name:'dashboard'}">
                            Dashboard
                        </RouterLink>
                    </li>
                </ul>
            </div>
        </div>
    </header>
</template>