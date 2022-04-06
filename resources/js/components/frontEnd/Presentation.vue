<template>
  <v-col ref="presentation" class="presentation" cols="12" lg="8">
    <h4>組別:{{ teamTitle }}</h4>
    <iframe v-if="pdf" id="ppt-frame" :src="pdf" frameborder="0"></iframe>
  </v-col>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "Presentation",
  data: () => ({
    teamTitle: "",
    pdf: "",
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
      this.pdf = "";

      this.$eventBus.$on("choosenTeam", (id) => {
        this.choosenTeamContent(id);
      });
    },
    reSize() {
      // 讓 iframe 跟 body scrollheight 一樣
      //parent.document.all.frameid.height=document.body.scrollHeight;
      if (document.getElementById("ppt-frame")) {
        document.getElementById("ppt-frame").contentWindow.height =
          document.body.scrollHeight;
      }
    },
    choosenTeamContent(id) {
      this.$store.dispatch("summaryData", id);
    },
    handleSummary(data) {
      this.teamTitle = data.summary.year + "-" + data.summary.teamName+'--'+data.summary.title;
      if (data.pdf.length === 0) {
        this.pdf = "";
      } else {
        this.pdf = data.pdf[0].path;
      }
    },
  },
  mounted() {
    this.init();
    this.reSize();
  },
  beforeDestroy() {
    // removing eventBus listener
    this.$eventBus.$off("choosenTeam");
  },
};
</script>

<style></style>
