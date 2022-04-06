import ApiService from "./config";

export const getTeamList = (year) => ApiService.get(`project/team/list/${year}`);