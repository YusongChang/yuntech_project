import ApiService from "./config";

export const updateProjectRequest = (data, proId) => ApiService.put(`/project/${proId}`, data);