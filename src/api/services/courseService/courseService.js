
import apiClient from "../../interceptor/apiClient";
export async function getTopCourses(params = {}) {
  const { Count = 6 } = params;

  const response = await apiClient.get("/Home/GetCoursesTop", {
    params: {
      Count,
    },
  });

  return response.data;
}
