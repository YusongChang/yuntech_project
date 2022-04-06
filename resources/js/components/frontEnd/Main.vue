<template>
  <v-container class="main">
    <v-row>
      <SideBar />
      <router-view ref="pageContent"></router-view>
    </v-row>
  </v-container>
</template>

<script>
import SideBar from "./SideBar.vue";
export default {
  name: "Main",
  components: { SideBar },
  created() {
    this.$router.afterEach((to, from) => {
      this.$eventBus.$emit("pageChanged");
    });
  },
  methods: {
  },
  mounted() {},
};
</script>

<style></style>
