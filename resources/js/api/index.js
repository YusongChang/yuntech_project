/**
 * 前台
 */

import { getYearList } from "./apiGetYearList.js";
import { getTeamList } from "./apiGetTeamList.js";
import { getSummary } from "./apiGetSummary.js";

export const apiGetYearList = getYearList;
export const apiGetTeamList = getTeamList;
export const apiGetSummary = getSummary;

/**
 * 後台
 */

import { loginProjectRequest } from './loginProjectRequest';
import { getProjectAuthUser } from './getProjectAuthUser';
import { logoutProjectRequest } from './logoutProjectRequest';
import { uploadProjectRequest } from './uploadProjectRequest';
import { addProjectRequest } from './addProjectRequest';
import { getProjectListRequest } from './getProjectListRequest';
import { getProjectRequest } from './getProjectRequest';
import { updateProjectRequest } from './updateProjectRequest';
import { deleteProjectRequest } from './deleteProjectRequest';
import { deleteProjectPdfRequest, deleteProjectImgRequest } from './deleteProjectFileRequest';
import { getProjectBcYear } from './getProjectBcYear';
import { getProjectByBcYear } from './getProjectByBcYear';

export const apiLoginProjectRequest = loginProjectRequest;
export const apiGetProjectAuthUser = getProjectAuthUser;
export const apiLogoutProjectRequest = logoutProjectRequest;
export const apiUploadProjectRequest = uploadProjectRequest;
export const apiAddProjectRequest = addProjectRequest;
export const apiGetProjectListRequest = getProjectListRequest;
export const apiGetProjectRequest = getProjectRequest;
export const apiUpdateProjectRequest = updateProjectRequest;
export const apiDeleteProjectRequest = deleteProjectRequest;
export const apiDeleteProjectPdfRequest = deleteProjectPdfRequest;
export const apiDeleteProjectImgRequest = deleteProjectImgRequest;
export const apiGetProjectBcYear = getProjectBcYear;
export const apiGetProjectByBcYear = getProjectByBcYear;