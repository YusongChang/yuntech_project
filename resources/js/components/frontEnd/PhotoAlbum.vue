<template>
  <v-col ref="photoAlbum" class="photoAlbum" cols="12" lg="8">
    <h4>組別: {{ teamTitle }}</h4>
    <v-row class="text-center">
      <v-col cols="12" lg="12">
        <img v-if="showImg" class="img-fluid img-suitable" :src="showImg" alt="" />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" class="d-flex">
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
  name: "PhotoAlbum",
  data: () => ({
    teamTitle: "",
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
      this.images = [];

      this.$eventBus.$on("choosenTeam", (id) => {
        this.choosenTeamContent(id);
      });
    },
    choosenTeamContent(id) {
      this.$store.dispatch("summaryData", id);
    },
    handleSummary(data) {
      this.teamTitle = data.summary.year + "-" + data.summary.teamName+'--'+data.summary.title;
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
