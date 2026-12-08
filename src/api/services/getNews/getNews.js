import apiClient from "../../../api/interceptor/apiClient";

export const getNews = async (params) => {
  try {
    const response = await apiClient.get("/News", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching news:", error);
    throw error;
  }
};
