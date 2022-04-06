import ApiService from "./config";

export const loginProjectRequest = (data) => ApiService.post(`auth/login`, data);