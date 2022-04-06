import Vue from "vue";
import VueRouter from "vue-router";
import FrontEnd from "../views/FrontEnd";
import Summary from "../components/frontEnd/Summary";
import Presentation from "../components/frontEnd/Presentation";
import PhotoAlbum from "../components/frontEnd/PhotoAlbum";
import Admin from "../views/Admin";
import ProjectLogin from "../components/Admin/Login";
import ProjectList from "../components/Admin/List";
import ProjectEdit from "../components/Admin/Edit";
import ProjectAdd from "../components/Admin/Add";

Vue.use(VueRouter);

const routes = [
    {
        path: "/",
        component: FrontEnd,
        children: [
            {
                path: "/",
                name: "Summary",
                component: Summary,
                meta: { title: "摘要" }
            },
            {
                path: "/ppt",
                name: "PPT",
                component: Presentation,
                meta: { title: "文件" }

            },
            {
                path: "/photoAlbum",
                name: "PhotoAlbum",
                component: PhotoAlbum,
                meta: { title: "照片總集" }
            }
        ]
    },
    {
        path: "/admin",
        component: Admin,
        children: [
            {
                path: "/admin/login",
                name: "Login",
                component: ProjectLogin,
                beforeEnter(to, from, next) {
                    if (!localStorage.getItem('token')) {
                        next();
                    }else{
                        next({ name: 'ProjectList' });
                    }
                }
            },
            {
                path: "/admin",
                name: "ProjectList",
                component: ProjectList,
                beforeEnter(to, from, next) {
                    if (localStorage.getItem('token')) {
                        next();
                    } else {
                        next({ name: 'Login' });
                    }
                }
            },
            {
                path: "/admin/edit/:id",
                name: "ProjectEdit",
                component: ProjectEdit,
                beforeEnter(to, from, next) {
                    if (localStorage.getItem('token')) {
                        next();
                    } else {
                        next({ name: 'Login' });
                    }
                }
            },
            {
                path: "/admin/add",
                name: "ProjectAdd",
                component: ProjectAdd,
                beforeEnter(to, from, next) {
                    if (localStorage.getItem('token')) {
                        next();
                    } else {
                        next({ name: 'Login' });
                    }
                }
            },
        ]
    }
];

const router = new VueRouter({
    mode: 'history',
    routes // short for `routes: routes`
});

export default router;
