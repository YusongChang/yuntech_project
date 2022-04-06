import ApiService from "./config";

export const getProjectAuthUser = () => ApiService.post(`auth/getAuthUser`);