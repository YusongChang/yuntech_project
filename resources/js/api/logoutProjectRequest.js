import ApiService from "./config";

export const logoutProjectRequest = () => ApiService.post(`auth/logout`);