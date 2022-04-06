import ApiService from "./config";

export const getProjectByBcYear = (bcYear) => ApiService.get(`project/bcYear/${bcYear}`);