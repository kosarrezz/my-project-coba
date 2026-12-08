import apiClient from "../../../interceptor/apiClient";

export const getNewsComments = async (newsId) => {
  const response = await apiClient.get("/News/GetNewsComments", {
    params: { NewsId: newsId },
  });
  return response.data;
};

export const getRepliesComments = async (commentId) => {
  const response = await apiClient.get("/News/GetRepliesComments", {
    params: { Id: commentId },
  });
  return response.data;
};

export const postCommentLike = async (commentId) => {
  const response = await apiClient.post(`/News/CommentLike/${commentId}`, null, {
    params: { LikeType: true },
  });
  return response.data;
};

export const createNewsComment = async (commentData) => {
  const response = await apiClient.post("/News/CreateNewsComment", commentData);
  return response.data;
};

export const createNewsReplyComment = async (replyData) => {
  const response = await apiClient.post(
    "/News/CreateNewsReplyComment",
    replyData
  );
  return response.data;
};
