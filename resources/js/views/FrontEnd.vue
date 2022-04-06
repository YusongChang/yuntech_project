<template>
    <v-app>
        <div class="outer-wrapper container">
            <div class="wrapper">
                <Header />
                <NavBar />
                <Main />
            </div>
            <Footer />
        </div>
    </v-app>
</template>

<script>
import Header from "../components/frontEnd/Header.vue";
import NavBar from "../components/frontEnd/NavBar.vue";
import Main from "../components/frontEnd/Main.vue";
import Footer from "../components/frontEnd/Footer.vue";
export default {
    name: "FrontEnd",
    components: { Header, NavBar, Main, Footer }
};
</script>
