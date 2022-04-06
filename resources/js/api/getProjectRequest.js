import ApiService from "./config";

export const getProjectRequest = (proId) => ApiService.get(`project/edit/${proId}`);