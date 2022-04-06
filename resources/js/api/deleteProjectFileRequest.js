import ApiService from "./config";

export const deleteProjectImgRequest = (id) => ApiService.delete(`/project/img/${id}`);
export const deleteProjectPdfRequest = (id) => ApiService.delete(`/project/pdf/${id}`);