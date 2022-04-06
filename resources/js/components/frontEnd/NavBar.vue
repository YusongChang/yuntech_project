<template>
  <div class="top-navbar">
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <button
        class="navbar-toggler mb-2"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav align-items-center">
          <li class="nav-item dropdown">
            <v-select
              v-model="selectItem"
              :items="yearList"
              label=""
              dense
              outlined
              @input="choosenYear(true)"
              item-text="text"
              item-value="value"
              class="chooseYear mt-5"
            ></v-select>
          </li>
          <li class="nav-item font-weight-bold">
            <router-link class="nav-link" to="/">摘要</router-link>
          </li>
          <li class="nav-item font-weight-bold">
            <router-link class="nav-link" to="/ppt">文件</router-link>
          </li>
          <li class="nav-item font-weight-bold">
            <router-link class="nav-link" to="/photoAlbum"
              >照片總集</router-link
            >
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "NavBar",
  data: () => ({
    yearList: [],
    selectItem: "",
  }),
  computed: {
    ...mapGetters({
      getYearList: "getYearList",
    }),
  },
  watch: {
    getYearList(data) {
      this.handleListData(data);
    },
  },
  methods: {
    init() {
      this.getListData();
    },
    getListData() {
      this.$store.dispatch("yearList");
    },
    handleListData(data) {
      this.yearList = data;
      this.selectItem = sessionStorage.getItem("year")
        ? sessionStorage.getItem("year")
        : data[0].value;
      this.choosenYear(); // 初次載入需串 year API
    },
    choosenYear(choosen = false) {
      sessionStorage.setItem("year", this.selectItem);
      this.$eventBus.$emit("choosenYear", [this.selectItem, choosen]);
    },
  },
  mounted() {
    this.init();
  },
};
</script>
