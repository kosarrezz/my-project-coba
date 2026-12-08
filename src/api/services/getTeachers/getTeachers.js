import apiClient from "../../interceptor/apiClient";

export const getTeachers = async (params = {}) => {

  const response = await apiClient.get("/Home/GetTeachers", {
    params: params,
  });
  return response;
};
