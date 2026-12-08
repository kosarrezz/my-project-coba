import apiClient from "../../interceptor/apiClient";

export const getCourses = async (params = {}) => {
  try {
    const response = await apiClient.get("/Home/GetCoursesWithPagination", {
      params: {
        PageNumber: 1,
        RowsOfPage: 100,
        ...params,
      },
    });

    console.log("=== API RESPONSE DEBUG ===", response);

    return response?.data ?? response;
  } catch (error) {
    console.error("=== API ERROR ===", error);
    return null;
  }
};
