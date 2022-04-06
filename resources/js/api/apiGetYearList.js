import ApiService from "./config";

export const getYearList = () => ApiService.get("project/year/list");