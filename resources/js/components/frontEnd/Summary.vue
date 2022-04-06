<template>
  <v-col ref="summary" class="summary" cols="12" lg="8">
    <h4>組別: {{ teamTitle }}</h4>
    <v-row>
      <v-col cols="12" lg="6" md="6" class="text-center">
        <img
          v-if="showImg"
          class="img-fluid img-suitable"
          :src="showImg"
          alt=""
        />
      </v-col>
      <v-col cols="12" lg="6" md="6">
        <h4>專題介紹</h4>
        <p style="word-break: break-all" v-html="summary"></p>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <h4>照片</h4>
      </v-col>
      <v-col class="cols-12">
        <v-row v-if="images" class="justify-center align-center">
          <v-col v-for="(img, idx) in images" :key="idx" cols="3">
            <img
              class="img-fluid"
              @click="choosenImg(idx)"
              :src="img.path"
              alt=""
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-col>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "Summary",
  data: () => ({
    teamTitle: "",
    summary: "",
    images: [],
    showImg: "",
  }),
  computed: {
    ...mapGetters({
      getSummaryData: "getSummaryData",
    }),
  },
  watch: {
    getSummaryData(data) {
      this.handleSummary(data);
    },
  },
  methods: {
    init() {
      this.teamTitle = "";
      this.summary = "";
      this.images = [];

      // adding eventBus listener
      this.$eventBus.$on("choosenTeam", (id) => {
        this.choosenTeamContent(id);
      });
    },
    choosenTeamContent(id) {
      this.$store.dispatch("summaryData", id);
    },
    handleSummary(data) {
      this.teamTitle =
        data.summary.year +
        "-" +
        data.summary.teamName +
        "--" +
        data.summary.title;
      this.summary = data.summary.intro;
      this.images = data.images;
      if (this.images[0]) {
        // 檢視首張圖片
        this.showImg = this.images[0].path;
      } else {
        this.showImg = ""; // 清空避免換下組出現
      }
    },
    choosenImg(idx) {
      this.showImg = this.images[idx].path;
    },
  },
  mounted() {
    this.init();
  },
  beforeDestroy() {
    // removing eventBus listener
    this.$eventBus.$off("choosenTeam");
  },
};
</script>

<style></style>
