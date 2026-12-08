import apiClient from "../../../api/interceptor/apiClient";

export const getNewsCategories = async () => {
  try {
    const response = await apiClient.get("/News/GetListNewsCategory");
    return response.data;
  } catch (error) {
    console.error("Error fetching news categories:", error);
    throw error;
  }
};
