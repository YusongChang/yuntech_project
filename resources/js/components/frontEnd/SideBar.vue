<template>
  <v-col class="sidebar" cols="12" lg="4">
    <h4>{{ sideBartitle }}</h4>
    <v-list two-line rounded class="list-form">
      <v-list-item-group
        v-if="items"
        v-model="selectedItem"
        active-class="primary--text"
        multiple
      >
        <template v-for="(item, index) in items">
          <v-list-item
            :key="item.name + index"
            @click="choosenTeam(item.id, index)"
          >
            <template v-slot:default="{ active }">
              <v-list-item-content>
                <v-list-item-title v-text="item.name"></v-list-item-title>
                <v-list-item-subtitle
                  class="text-center font-weight-bold text-subtitle-1"
                  v-text="item.value + '--' + item.title"
                ></v-list-item-subtitle>
              </v-list-item-content>
            </template>
          </v-list-item>
          <v-divider v-if="index < items.length - 1" :key="index"></v-divider>
        </template>
      </v-list-item-group>
    </v-list>
    <div class="list-select my-5">
      <select
        v-model="selected"
        @input="selectedTeam($event.target.value)"
        name=""
        id=""
        class="form-control"
      >
        <option v-for="(item, index) in items" :key="index" :value="item.id">
          {{ item.name }}
        </option>
      </select>
    </div>
  </v-col>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "sideBar",
  data: () => ({
    sideBartitle: "",
    year: "",
    selectedItem: [],
    selected: "",
    items: [],
    choosenProId: 0, // team project id
  }),
  computed: {
    ...mapGetters({
      getTeamList: "getTeamList",
    }),
  },
  watch: {
    getTeamList(data) {
      this.handleListData(data);
    },
    $route(to, from) {
      //watch Page Changing
      this.pageChanging();
    },
  },
  methods: {
    init() {
      this.sideBartitle = this.$route.meta.title;
    },
    updateMenu(data) {
      // NavBar choosenYear event triggered AND updated Menu!

      this.items = []; // 清空重新渲染
      this.year = data[0];

      if (data[1]) {
        // 是選擇非重載
        sessionStorage.removeItem("choosenProId");
        sessionStorage.removeItem("index");
        sessionStorage.removeItem("selectedProId");
      }

      this.getListData();
    },
    getListData() {
      this.$store.dispatch("teamList", this.year);
    },
    handleListData(data) {
      this.items = data;
      console.log(this.items);
      // 記憶上次選取
      let id =
        sessionStorage.getItem("choosenProId") !== undefined &&
        sessionStorage.getItem("choosenProId") !== null
          ? sessionStorage.getItem("choosenProId")
          : this.items[0].id;
      this.selected =
        sessionStorage.getItem("selectedProId") !== undefined &&
        sessionStorage.getItem("selectedProId") !== null
          ? sessionStorage.getItem("selectedProId")
          : this.items[0].id;
      // 記憶初始選項
      let index =
        sessionStorage.getItem("index") !== undefined &&
        sessionStorage.getItem("index") !== null
          ? sessionStorage.getItem("index")
          : 0;

      this.choosenTeam(id, index);
    },
    pageChanging() {
      this.sideBartitle = this.$route.meta.title;
    },
    choosenTeam(id, index) {
      // 修正重複點擊
      if (id !== this.choosenProId) {
        sessionStorage.setItem("choosenProId", id);
        this.$eventBus.$emit("choosenTeam", id);
      }
      // multiple 改 sigle 可在非初次載入清除
      if (this.choosenProId !== 0) {
        this.selectedItem.shift();
      }
      if (typeof index === "string") index = parseInt(index);
      this.selectedItem = [index];

      // 紀錄選取
      this.choosenProId = id;
      sessionStorage.setItem("index", index);
    },
    selectedTeam(id) {
      sessionStorage.setItem("choosenProId", id);
      sessionStorage.setItem("selectedProId", id);
      this.$eventBus.$emit("choosenTeam", id);
    },
  },
  created() {
    // adding eventBus listener
    this.$eventBus.$on("choosenYear", (data) => {
      this.updateMenu(data); // Nav 年度選擇事件
    });
    this.$eventBus.$on("pageChanged", () => {
      // Nav 頁面選擇事件
      this.$eventBus.$emit(
        "choosenTeam",
        sessionStorage.getItem("choosenProId")
      );
    });
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    // removing eventBus listener
    this.$eventBus.$off("choosenYear");
    this.$eventBus.$off("pageChanged");
  },
};
</script>

<style></style>
