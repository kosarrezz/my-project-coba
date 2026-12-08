import apiClient from "../../interceptor/apiClient";

export const getTechnologies = async () => {
  const response = await apiClient.get("/Home/GetTechnologies");

  return response?.data ?? response;
};
