<template>
  <v-container fluid>
    <v-card>
      <v-card-actions>
        <!-- <v-btn text rounded @click="searchTools = !searchTools" large
          >展開/收回查詢工具</v-btn
        > -->
        <v-spacer></v-spacer>
        <v-btn text rounded @click="addItem()">
          <v-icon>mdi-plus</v-icon>新增
        </v-btn>
      </v-card-actions>
      <!-- <v-card flat v-if="searchTools">
        <v-card-title> 查詢工具 </v-card-title>
        <v-card-actions>
          <v-row>
            <v-col cols="12" xl="2" xs="12">
              <v-select v-model="category" :items="categoryID" rounded filled>
              </v-select>
            </v-col>
            <v-col cols="12" xl="2" sm="12">
              <v-text-field
                v-model="search"
                label="搜尋"
                prepend-inner-icon="search"
                color="green"
                rounded
                filled
              >
              </v-text-field>
            </v-col>
          </v-row>
        </v-card-actions>
      </v-card> -->
      <v-data-table
        :headers="headers"
        :items="list"
        item-key="id"
        :footer-props="{
          'items-per-page-text': '每頁顯示幾個',
        }"
        :search="search"
      >
        <template v-slot:top>
          <v-select
            @change="selectBcYear"
            v-model="bcYear"
            :items="bcYearItem"
            item-text="year"
            item-value="year"
            label="西元年"
            class="pa-3 pb-0"
            style="width: 100px"
          ></v-select>
        </template>
        <template v-slot:[`item.actions`]="{ item }">
          <v-icon @click="editItem(item)" large> mdi-pencil </v-icon>
          <v-icon @click="deleteItem(item)" large> mdi-delete </v-icon>
        </template>
        <template slot="no-data"> 沒有資料 </template>
        <template slot="no-results"> 查無資料 </template>
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      bcYear: "",
      bcYearItem: [],
      list: [],
      search: "",
      searchTools: true,
      formData: new FormData(),
    };
  },
  computed: {
    headers() {
      return [
        {
          text: "學年度",
          value: "year",
          align: "start",
          sortable: true,
        },
        {
          text: "組別",
          value: "teamName",
          sortable: false,
        },
        {
          text: "主題",
          value: "title",
          sortable: false,
        },
        {
          text: "操作",
          value: "actions",
          sortable: false,
        },
      ];
    },
    ...mapGetters([
      "getProjectList",
      "getProjectDeleteRes",
      "getProjectBcYear",
      "getProjectByBcYear",
    ]),
  },
  watch: {
    getProjectList(list) {
      this.list = list;
    },
    getProjectDeleteRes(data) {
      this.getDataList(data);
    },
    getProjectBcYear(data) {
      this.handleBcYear(data);
    },
    getProjectByBcYear(data) {
      this.handleByBcYear(data);
    },
  },
  methods: {
    editItem(item) {
      this.$router.push({
        path: `/admin/edit/${item.id}`,
      });
    },
    async deleteItem(item) {
      this.$swal({
        text: `確定要刪除 ${item.title} 此文章嗎？`,
        icon: "warning",
        showConfirmButton: true,
        showCancelButton: true,
        confirmButtonText: "確定",
        cancelButtonText: "取消",
      }).then((result) => {
        if (result.value) {
          this.$store.dispatch("projectDelete", item.id);
        }
      });
    },
    addItem() {
      this.$router.push({
        path: "/admin/add",
      });
    },
    getDataList() {
      this.$store.dispatch("projectList");
    },
    bcYearList() {
      //* 西元年篩選資料
      this.$store.dispatch("projectBcYear");
    },
    handleBcYear(year) {
      
      this.bcYearItem = year;
    },
    selectBcYear() {
      // 以西元年查詢專題
      this.$store.dispatch("projectByBcYear", this.bcYear);
    },
    handleByBcYear(data){
      this.list = data;
    }
  },
  created() {},
  mounted() {
    this.getDataList();
    this.bcYearList();
  },
};
</script>

<style></style>
