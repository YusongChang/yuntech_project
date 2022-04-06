<template>
  <v-container fluid>
    <v-card>
      <v-card-actions>
        <v-btn rounded text @click="goBack()">
          <v-icon>mdi-arrow-left</v-icon>返回
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn rounded text @click="save()">
          <v-icon>mdi-check</v-icon>送出
        </v-btn>
      </v-card-actions>
      <v-card-title> 新增專題 </v-card-title>
      <v-card-text>
        <v-form ref="form">
          <v-row>
            <v-col cols="12" xl="1" sm="12">學年度</v-col>
            <v-col cols="12" xl="1" sm="12" class="pt-0">
              <v-text-field v-model="year" label="" required></v-text-field>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" xl="1" sm="12">組別</v-col>
            <v-col cols="12" xl="1" sm="12" class="pt-0">
              <v-text-field v-model="teamName" label="" required></v-text-field>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" xl="1" sm="12">主題</v-col>
            <v-col cols="12" xl="4" sm="12" class="pt-0">
              <v-text-field v-model="title" label="" required></v-text-field>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" xl="1" sm="12" required>介紹</v-col>
            <v-col cols="12" xl="4" sm="12">
              <quill-editor
                ref="myQuillEditor"
                v-model="intro"
                :options="editorOption"
                @blur="onEditorBlur($event)"
                @focus="onEditorFocus($event)"
                @ready="onEditorReady($event)"
              />
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" xl="1" sm="12">簡報</v-col>
            <v-col cols="12" xl="2" sm="12">
              <v-btn @click="uploadPDF" rounded text>
                <v-icon>mdi-upload</v-icon>上傳PDF
              </v-btn>
              <label class="red--text darken-4 mb-0">*必須上傳</label>
            </v-col>
            <v-col cols="12" xl="2" sm="12">
              <v-text-field v-model="pdfName" readonly rounded></v-text-field>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" xl="1" sm="12">預覽照片</v-col>
            <v-col cols="12" xl="2" sm="12">
              <v-btn @click="uploadImg" rounded text>
                <v-icon>mdi-upload</v-icon>上傳照片
              </v-btn>
              <label class="red--text darken-4 mb-0">建議比例 4:3</label>
            </v-col>
          </v-row>
          <v-row v-for="(img, idx) in showIMG" :key="img.name">
            <v-col :class="['text-center', 'col-12', 'col-xl-6', 'col-sm-12']">
              <div class="img-box">
                <img :src="img.src" class="img-fluid" />
                <div class="img-box-delete-btn">
                  <v-icon @click="deleteNewImg(idx, img.name)"
                    >mdi-delete</v-icon
                  >
                </div>
              </div>
              <v-divider></v-divider>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
    </v-card>
    <input
      hidden
      type="file"
      id="uploadPDF"
      ref="uploadPDF"
      @change="changePdf"
      accept=".pdf"
    />
    <input
      type="file"
      id="upload"
      ref="uploadImg"
      multiple
      @change="changeImg"
      accept="image/*"
    />
  </v-container>
</template>

<script>
import { mapGetters } from "vuex";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
import "quill/dist/quill.bubble.css";
import { quillEditor } from "vue-quill-editor";
export default {
  components: {
    quillEditor,
  },
  data() {
    return {
      editorOption: {
        modules: {
          toolbar: [
            { size: ["small", false] },
            "bold",
            "italic",
            "underline",
            "link",
            { list: "ordered" },
            { list: "bullet" },
            { indent: "-1" },
            { indent: "+1" },
            { align: [] },
            "clean",
          ],
        },
        debug: "warn",
        placeholder: "輸入介紹...",
        theme: "snow",
      },
      year: "", // 學年度
      teamName: "",
      title: "",
      intro: "",
      pdfName: "",
      showIMG: [],
      formData: new FormData(),
      data: [],
      proId: "",
      imgName: "",
      imgLimitNum: 5,
      imgNum: 0,
      changeIdx: 0,
      loadIdx: 0,
    };
  },
  computed: {
    ...mapGetters(["getProjectInsertId", "getProjectUploadRes"]),
  },
  watch: {
    getProjectInsertId(data) {
      this.proIid = data.pro_id;
      this.handleUpload(this.proIid);
    },
    getProjectUploadRes(data) {
      console.log(data);
      this.$swal({
        text: "新增成功",
        icon: "success",
        showConfirmButton: false,
        timer: 1000,
      });
      this.$router.push({
        path: "/admin",
      });
    },
    content: function (data) {
      console.log(data);
    },
  },
  methods: {
    init() {
      this.year = new Date().getFullYear() - 1911;
      //   this.teamName = "A";
    },
    uploadPDF() {
      let uploadbtn = this.$refs.uploadPDF;
      uploadbtn.click();
    },
    uploadImg() {
      let uploadbtn = this.$refs.uploadImg;
      uploadbtn.click();
    },
    changePdf(e) {
      this.formData.append("pdf", e.target.files[0]);
      this.pdfName = e.target.files[0].name;
    },
    changeImg(e) {
      const files = e.target.files;
      [...files].forEach((img) => {
        // or use : Array.prototype.forEach.call(files, img=>{});
        this.imgName = `img${this.changeIdx}`;
        this.formData.append(this.imgName, img);
        const reader = new FileReader(); //建立FileReader 監聽 Load 事件
        reader.addEventListener("load", this.imageLoader);
        reader.readAsDataURL(img);
        this.changeIdx++;
      });
      //
      console.log(...this.formData);
    },
    imageLoader(e) {
      this.showIMG.push({
        name: `img${this.loadIdx}`,
        src: e.target.result,
      });
      this.loadIdx++;
      this.imgNum = this.loadIdx;
      console.log(this.showIMG);
    },
    deleteNewImg(idx, name) {
      this.showIMG.splice(idx, 1);
      this.formData.delete(name);
      this.imgNum--;
    },
    save() {
      this.data = {
        year: this.year,
        teamName: this.teamName,
        title: this.title,
        intro: this.intro,
      };
      if (!this.year) {
        this.$swal({
          text: "學年未填寫",
          icon: "error",
          showConfirmButton: false,
          timer: 1000,
        });
        return false;
      }
      if (!this.teamName) {
        this.$swal({
          text: "組別未填寫",
          icon: "error",
          showConfirmButton: false,
          timer: 1000,
        });
        return false;
      }
      if (!this.title) {
        this.$swal({
          text: "主題未填寫",
          icon: "error",
          showConfirmButton: false,
          timer: 1000,
        });
        return false;
      }
      if (!this.intro) {
        this.$swal({
          text: "介紹未填寫",
          icon: "error",
          showConfirmButton: false,
          timer: 1000,
        });
        return false;
      }
      if (!this.formData.get("pdf")) {
        this.$swal({
          text: "請至少上傳 PDF 檔案",
          icon: "error",
          showConfirmButton: false,
          timer: 1000,
        });
        return false;
      }
      if (this.imgNum > this.imgLimitNum) {
        this.$swal({
          text: `圖片不得超過 ${this.imgLimitNum} 張`,
          icon: "error",
          showConfirmButton: false,
          timer: 1000,
        });
        return false;
      }
      this.$store.dispatch("projectAdd", this.data);
    },
    handleUpload(proId) {
      if (proId && proId !== undefined) {
        this.$store.dispatch("projectUpload", {
          formData: this.formData,
          proId: proId,
        });
      } else {
        this.$swal({
          text: "專題 ID 遺失",
          icon: "error",
          showConfirmButton: false,
          timer: 1000,
        });
        return false;
      }
    },
    onEditorBlur(event) {},
    onEditorFocus(event) {},
    onEditorReady(event) {},
    goBack() {
      this.$router.push({
        path: "/admin",
      });
    },
  },
  mounted() {
    this.init();
  },
};
</script>
<style scoped>

</style>
