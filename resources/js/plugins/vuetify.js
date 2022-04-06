// You still need to register Vuetify itself
// src/plugins/vuetify.js

import Vue from "vue";
import Vuetify from "vuetify/lib";
import colors from 'vuetify/lib/util/colors'

Vue.use(Vuetify);

const opts = {
    icons: {
        iconfont: 'mdi' || 'mdiSvg' || 'md' || 'fa' || 'fa4' || 'faSvg',
      },
      theme: {
        themes: {
          light: {
            primary: colors.blue.darken1, // #E53935
            secondary: colors.grey.lighten4, // #FFCDD2
            accent: colors.indigo.base, // #3F51B5
          },
          darken:{

          },
        },
      },
};

export default new Vuetify(opts);
