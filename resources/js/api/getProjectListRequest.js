import ApiService from "./config";

export const getProjectListRequest = () => ApiService.get("/project");