import ApiService from "./config";

export const uploadProjectRequest = (file, proId) => ApiService.post(`/project/upload/${proId}`, file);