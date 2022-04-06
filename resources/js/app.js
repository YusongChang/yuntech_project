/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */

require("./bootstrap");
window.Vue = require("vue");
import Vuetify from "./plugins/vuetify";
import VueRouter from "vue-router";
import VueSweetalert2 from "vue-sweetalert2";
import router from "./router";
import store from "./store";

/**
 * The following block of code may be used to automatically register your
 * Vue components. It will recursively scan this directory for the Vue
 * components and automatically register them with their "basename".
 *
 * Eg. ./components/ExampleComponent.vue -> <example-component></example-component>
 */
// const files = require.context('./', true, /\.vue$/i)
// files.keys().map(key => Vue.component(key.split('/').pop().split('.')[0], files(key).default))

Vue.component("App", require("./views/App.vue").default);

/**
 * 建立全域事件
 */

const eventBus = new Vue();
Vue.prototype.$eventBus = eventBus;


/**
 *  Use plugins
 */
Vue.use(VueSweetalert2);

/**
 * Fixed 
 */
 const originalPush = VueRouter.prototype.push
 VueRouter.prototype.push = function push(location) {
     return originalPush.call(this, location).catch((err) => err)
 }

/**
 * Next, we will create a fresh Vue application instance and attach it to
 * the page. Then, you may begin adding components to this application
 * or customize the JavaScript scaffolding to fit your unique needs.
 */

const app = new Vue({
    vuetify: Vuetify,
    router,
    store,
    el: "#app"
});
