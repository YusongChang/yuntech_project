<template>
  <v-container fluid v-if="!['Login'].includes($route.name)">
    <v-app-bar app>
      <v-app-bar-nav-icon @click="sideBar = !sideBar"></v-app-bar-nav-icon>
      <v-toolbar-title>雲科資管專題</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn rounded text @click="logout()"><v-icon>mdi-logout</v-icon></v-btn>
    </v-app-bar>
    <v-navigation-drawer v-model="sideBar" app>
      <v-list class="py-0">
        <v-list-item class="px-0">
          <!-- <v-list-item-avatar>
            <v-img src="@/assets/logo.jpg"></v-img>
          </v-list-item-avatar>
          <v-list-item-title align="center"> 雲科資管專題 </v-list-item-title> -->
          <img src="../../../assets/img/logo.jpg" class="img-fluid" />
        </v-list-item>
      </v-list>
      <v-divider class="mt-0"></v-divider>
      <v-list nav dense rounded>
        <v-list-item link to="/admin/">
          <v-list-item-icon>
            <v-icon>mdi-post</v-icon>
          </v-list-item-icon>
          <v-list-item-content> 專題管理 </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </v-container>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      sideBar: false,
      accessToken: "",
    };
  },
  computed: {
    ...mapGetters({
      getProjectLogout: "getProjectLogout",
      getProjectAccessToken: "getProjectAccessToken",
    }),
  },
  watch: {
    getProjectAccessToken(data) {
      this.handleAccess(data);
    },
    getProjectLogout() {
      this.handleLogout();
    },
  },
  methods: {
    handleAccess(data) {
      this.accessToken = data;
    },
    logout() {
      this.$store.dispatch("projectLogout");
    },
    handleLogout() {
      localStorage.removeItem("token");
      this.$router.push({ name: "Login" });
    },
  },
  mounted() {
  },
};
</script>

<style>
</style>