<template>
    <v-app :style="{ background: $vuetify.theme.themes.dark.background }">
        <SideBar />
        <v-main>
            <router-view />
        </v-main>
    </v-app>
</template>

<script>
import SideBar from "../components/admin/SideBar";
export default {
    name: "App",
    components: {
        SideBar
    },
    data: () => ({
        //
    })
};
</script>
