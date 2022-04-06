import axios from "axios";
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css';
import config from './config'
import { Auth } from "./auth";

/**
 *
 *  建立實例 
 *  參考: https://stackoverflow.com/questions/47715451/localstorage-item-not-updating-in-axios-headers
 *  解決 localStorage 更新問題
 */

const instance = axios.create({
    baseURL: config.apiServer.url,
    timeout: config.apiServer.timeout
});

instance.interceptors.request.use(
    config => {
        const token = Auth.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    error => Promise.reject(error)
);
instance.interceptors.response.use(
    response => {

        if (response.headers.authorization !== undefined) {
            let token = response.headers.authorization.replace("Bearer ", "");
            console.log(token);
            localStorage.setItem('token', token);
        }

        if (response.data.message) {
            // Swal.fire({
            //     text: response.data.message,
            //     icon: "success",
            //     timer: 1500,
            //     showConfirmButton: false,
            // });
        }
        return response;
    },
    error => {
        if (error.response) {
            if (error.response.status !== undefined && error.response.statusText === "Unauthorized") {
                Swal.fire({
                    text: '登入過期，請重新登入',
                    icon: "warning",
                    confirmButtonColor: 'blue',
                    timer: 0,
                    showConfirmButton: true,
                }).then(res => {
                    if (res.isConfirmed) {
                        localStorage.removeItem('token');
                        location.reload();
                    }
                });

            }
        }
    }
);
const ApiService = {

    get(url) {
        return instance.get(url)
            .then(res => res)
            .catch(reason => Promise.reject(reason));
    },

    post(url, data) {
        return instance.post(url, data)
            .then(res => res)
            .catch(reason => Promise.reject(reason));
    },

    put(url, data) {
        return instance.put(url, data)
            .then(res => res)
            .catch(reason => Promise.reject(reason));
    },

    patch(url, data) {
        return instance.patch(url, data)
            .then(res => res)
            .catch(reason => Promise.reject(reason));
    },

    delete(url) {
        return instance.delete(url)
            .then(res => res)
            .catch(reason => Promise.reject(reason));
    },

    awaitAll() {
        return axios.all(Array.from(arguments))
            .then(axios.spread((...responses) => responses))
            .catch(reasons => Promise.reject(reasons));
    }

};
export default ApiService;