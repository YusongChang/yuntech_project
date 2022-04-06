import ApiService from "./config";

export const deleteProjectRequest = (id) => ApiService.delete(`/project/${id}`);