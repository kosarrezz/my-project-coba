import http from "../../interceptor/apiClient";

export const getTopCourses = async (count = 6) => {
  try {
    const response = await http.get(`/Home/GetCoursesTop?Count=${count}`);
    return response;
  } catch (error) {
    return [];
  }
};
