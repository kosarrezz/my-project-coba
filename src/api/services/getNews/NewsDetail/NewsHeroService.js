import apiClient from "../../../interceptor/apiClient";

export const getNewsHeroDetails = async (newsId) => {
  const response = await apiClient.get(`/News/${newsId}`);
  return response.data;
};

export const addNewsLike = async (newsId) => {
  const response = await apiClient.post(`/News/NewsLike/${newsId}`);
  return response.data;
};

export const deleteNewsLike = async (likeId) => {
  const response = await apiClient.delete("/News/DeleteLikeNews", {
    data: {
      deleteEntityId: likeId,
    },
  });
  return response.data;
};

export const addNewsDislike = async (newsId) => {
  const response = await apiClient.post(`/News/NewsDissLike/${newsId}`);
  return response.data;
};

export const addNewsFavorite = async (newsId) => {
  const response = await apiClient.post("/News/AddFavoriteNews", null, {
    params: { NewsId: newsId },
  });
  return response.data;
};
