<template>
  <v-container fluid class="fill-height">
    <v-row justify="center">
      <v-col cols="12" sm="12" lg="6">
        <v-card elevation="6">
          <v-row>
            <v-col cols="12">
              <v-card-text class="text-center title">
                <v-icon large left>mdi-account</v-icon>LOGIN
              </v-card-text>
              <v-card-text>
                <v-form>
                  <v-text-field
                    v-model="Account"
                    label="Account帳號"
                    prepend-inner-icon="mdi-account"
                    filled
                    rounded
                    color="success"
                    type="text"
                    autofocus
                  />
                  <v-text-field
                    v-model="Password"
                    label="Password密碼"
                    prepend-inner-icon="mdi-lock"
                    filled
                    rounded
                    color="success"
                    type="password"
                  />
                </v-form>
                <v-card-actions flat>
                  <!--<v-btn x-large text rounded color="success" @click="register"
                    >註冊</v-btn
                  >-->
                  <v-spacer></v-spacer>
                  <v-btn x-large text rounded color="success" @click="login"
                    >登入→</v-btn
                  >
                </v-card-actions>
              </v-card-text>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      Account: "",
      Password: "",
    };
  },
  computed: {
    ...mapGetters({
      getProjectLogin: "getProjectLogin",
    }),
  },
  watch: {
    getProjectLogin(data) {
      this.handleLogin(data);
    },
  },
  methods: {
    login() {
      let user = { account: this.Account, password: this.Password };
      this.$store.dispatch("projectLogin", user);
    },
    register() {
      // *待設計
    },
    handleLogin(data) {
      if (data.access_token) {
        this.$router.push({ name: "ProjectList" });
      }
    },
  },
};
</script>

<style>
</style>