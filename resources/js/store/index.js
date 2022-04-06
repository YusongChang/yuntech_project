import Vue from "vue";
import Vuex from "vuex";
import {
    apiGetYearList,
    apiGetTeamList,
    apiGetSummary,

    apiLoginProjectRequest,
    apiGetProjectAuthUser,
    apiLogoutProjectRequest,
    apiUploadProjectRequest,
    apiAddProjectRequest,
    apiGetProjectListRequest,
    apiGetProjectRequest,
    apiUpdateProjectRequest,
    apiDeleteProjectPdfRequest,
    apiDeleteProjectImgRequest,
    apiDeleteProjectRequest,
    apiGetProjectBcYear,
    apiGetProjectByBcYear

} from "../api";

Vue.use(Vuex);

const store = new Vuex.Store({
    state: {
        yearListData: {},
        teamListData: {},
        summaryData: {},
        loginRes: {},
        logoutRes: {},
        accessToken: "",
        authUser: {},
        projectInsertId: "",
        projectListData: "",
        projectData: "",
        projectUpdateRes: "",
        projectUploadRes: "",
        projectDeleteRes: "",
        projectPdfDeleteRes: "",
        projectImgDeleteRes: "",
        bcYear: {},
        bcProject: {},
    },

    actions: {
        // 前台
        async yearList({ commit }) {
            const res = await apiGetYearList();
            commit("yearList", res.data);
        },
        async teamList({ commit }, payload) {
            const res = await apiGetTeamList(payload);
            commit("teamList", res.data);
        },
        async summaryData({ commit }, payload) {
            const res = await apiGetSummary(payload);
            commit("summaryData", res.data);
        },

        // 後台
        async projectLogin({ commit }, data) {
            const res = await apiLoginProjectRequest(data);
            commit("projectLogin", res.data);
        },
        async ProjectAuthUser({ commit }) {
            const res = await apiGetProjectAuthUser();
            commit("ProjectAuthUser", res.data);
        },
        async projectLogout({ commit }) {
            try {
                const res = await apiLogoutProjectRequest();
                commit("projectLogout", res.data);
            } catch (error) {
                console.log(error);
            }
        },
        async projectAdd({ commit }, data) {
            try {
                const res = await apiAddProjectRequest(data);
                commit("projectAdd", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectList({ commit }) {
            try {
                const res = await apiGetProjectListRequest();
                commit("projectList", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectBcYear({ commit }) {
            // 西元年篩選資料
            try {
                const res = await apiGetProjectBcYear();
                commit("projectBcYear", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectByBcYear({ commit }, bcYear) {
            // 西元年篩選資料
            try {
                const res = await apiGetProjectByBcYear(bcYear);
                commit("projectByBcYear", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectSingle({ commit }, proId) {
            try {
                const res = await apiGetProjectRequest(proId);
                commit("projectSingle", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectUpdate({ commit }, proData) {
            try {
                const res = await apiUpdateProjectRequest(
                    proData.data,
                    proData.proId
                );
                commit("projectUpdate", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectUpload({ commit }, fileData) {
            try {
                const res = await apiUploadProjectRequest(
                    fileData.formData,
                    fileData.proId
                );
                commit("projectUpload", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectDelete({ commit }, id) {
            try {
                const res = await apiDeleteProjectRequest(id);
                commit("projectDelete", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectPdfDelete({ commit }, id) {
            try {
                const res = await apiDeleteProjectPdfRequest(id);
                commit("projectPdfDelete", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        },
        async projectImgDelete({ commit }, id) {
            try {
                const res = await apiDeleteProjectImgRequest(id);
                commit("projectImgDelete", res.data);
                return res.data;
            } catch (error) {
                console.log(error);
            }
        }
    },
    mutations: {
        yearList(state, payload) {
            state.yearListData = payload;
        },
        teamList(state, payload) {
            state.teamListData = payload;
        },
        summaryData(state, payload) {
            state.summaryData = payload;
        },

        projectLogin(state, payload) {
            state.loginRes = payload;
            state.accessToken = payload.access_token;
            localStorage.setItem('token', state.accessToken);
        },
        ProjectAuthUser(state, payload) {
            state.authUser = payload;
        },
        projectLogout(state, payload) {
            state.logoutRes = payload;
        },
        projectAdd(state, payload) {
            state.projectInsertId = payload;
        },
        projectList(state, payload) {
            state.projectListData = payload;
        },
        projectBcYear(state, payload) {
            state.bcYear = payload;
        },
        projectByBcYear(state, payload) {
            state.bcProject = payload;
        },
        projectSingle(state, payload) {
            state.projectData = payload;
            //編輯頁面需要清空，以免來回編輯卡住
            state.projectUpdateRes = "";
            state.projectUploadRes = "";
        },
        projectUpdate(state, payload) {
            state.projectUpdateRes = payload;
        },
        projectUpload(state, payload) {
            state.projectUploadRes = payload;
        },
        projectDelete(state, payload) {
            state.projectDeleteRes = payload;
        },
        projectPdfDelete(state, payload) {
            state.projectPdfDeleteRes = payload;
        },
        projectImgDelete(state, payload) {
            state.projectImgDeleteRes = payload;
        }
    },
    getters: {
        getYearList(state) {
            return state.yearListData;
        },
        getTeamList(state) {
            return state.teamListData;
        },
        getSummaryData(state) {
            return state.summaryData;
        },

        getProjectLogin(state) {
            return state.loginRes;
        },
        getProjectAccessToken(state) {
            return state.accessToken;
        },
        getProjectAuthUser(state) {
            return state.authUser;
        },
        getProjectLogout(state) {
            return state.logoutRes;
        },
        getProjectInsertId(state) {
            return state.projectInsertId;
        },
        getProjectList(state) {
            return state.projectListData;
        },
        getProjectBcYear(state) {
            return state.bcYear;
        },
        getProjectByBcYear(state) {
            return state.bcProject;
        },
        getProjectData(state) {
            return state.projectData;
        },
        getProjectUpdateRes(state) {
            return state.projectUpdateRes;
        },
        getProjectUploadRes(state) {
            return state.projectUploadRes;
        },
        getProjectDeleteRes(state) {
            return state.projectDeleteRes;
        },
        getProjectPdfDeleteRes(state) {
            return state.projectPdfDeleteRes;
        },
        getProjectImgDeleteRes(state) {
            return state.projectImgDeleteRes;
        }
    },
    modules: {}
});

export default store;
