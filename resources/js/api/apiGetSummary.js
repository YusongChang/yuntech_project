import ApiService from "./config";

export const getSummary = (id) => ApiService.get(`project/${id}`);