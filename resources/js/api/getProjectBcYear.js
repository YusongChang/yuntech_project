import ApiService from "./config";

export const getProjectBcYear = () => ApiService.get("project/list/bcYear");