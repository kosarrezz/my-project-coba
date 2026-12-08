import apiClient from "../../../api/interceptor/apiClient";

export const getAllTeachers = async () => {
  try {
    const response = await apiClient.get("/Home/GetTeachers");
    return response.data;
  } catch (error) {
    console.error("Error fetching teachers:", error);
    throw error;
  }
};

export const getTeacherDetails = async (teacherId) => {
  try {
    const response = await apiClient.get("/Home/GetTeacherDetails", {
      params: { TeacherId: teacherId },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching teacher details:", error);
    throw error;
  }
};
