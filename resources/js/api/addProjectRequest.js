import ApiService from "./config";

export const addProjectRequest = (data) => ApiService.post("/project", data);