import apiClient from "../../interceptor/apiClient";

export const getCourseDetail = async (courseId) => {
  const response = await apiClient.get("/Home/GetCourseDetails", {
    params: { CourseId: courseId },
  });
  return response.data || response;
};

export const reserveCourse = async (courseId) => {
  const response = await apiClient.post("/CourseReserve/ReserveAdd", {
    courseId,
  });
  return response.data || response;
};

export const addCourseFavorite = async (courseId) => {
  const response = await apiClient.post("/Course/AddCourseFavorite", {
    courseId,
  });
  return response.data || response;
};

export const deleteCourseFavorite = async (courseFavoriteId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", courseFavoriteId);
  const response = await apiClient.delete("/Course/DeleteCourseFavorite", {
    data: formData,
  });
  return response.data || response;
};

export const addCourseLike = async (courseId) => {
  const response = await apiClient.post(
    "/Course/AddCourseLike",
    null,
    {
      params: { CourseId: courseId },
    }
  );
  return response.data || response;
};

export const deleteCourseLike = async (courseLikeId) => {
  const formData = new FormData();
  formData.append("CourseLikeId", courseLikeId);
  const response = await apiClient.delete("/Course/DeleteCourseLike", {
    data: formData,
  });
  return response.data || response;
};

export const addCourseDislike = async (courseId) => {
  const response = await apiClient.post(
    "/Course/AddCourseDissLike",
    null,
    {
      params: { CourseId: courseId },
    }
  );
  return response.data || response;
};

export const deleteCourseDislike = async (courseDissLikeId) => {
  const formData = new FormData();
  formData.append("CourseDissLikeId", courseDissLikeId);
  const response = await apiClient.delete("/Course/DeleteCourseDissLike", {
    data: formData,
  });
  return response.data || response;
};

export const getCourseComments = async (courseId) => {
  const response = await apiClient.get(`/Course/GetCourseCommnets/${courseId}`);
  return response.data || response;
};

export const addCourseComment = async ({ courseId, title, describe }) => {
  const formData = new FormData();
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  const response = await apiClient.post("/Course/AddCommentCourse", formData);
  return response.data || response;
};

export const getCourseCommentReplies = async (courseId, commentId) => {
  const response = await apiClient.get(
    `/Course/GetCourseReplyCommnets/${courseId}/${commentId}`
  );
  return response.data || response;
};

export const addCourseCommentReply = async ({
  commentId,
  courseId,
  title,
  describe,
}) => {
  const formData = new FormData();
  formData.append("CommentId", commentId);
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  const response = await apiClient.post("/Course/AddReplyCourseComment", formData);
  return response.data || response;
};

export const addCourseCommentLike = async (commentId) => {
  const response = await apiClient.post(
    "/Course/AddCourseCommentLike",
    null,
    {
      params: { CourseCommandId: commentId },
    }
  );
  return response.data || response;
};

export const addCourseCommentDislike = async (commentId) => {
  const response = await apiClient.post(
    "/Course/AddCourseCommentDissLike",
    null,
    {
      params: { CourseCommandId: commentId },
    }
  );
  return response.data || response;
};

export const deleteCourseCommentReaction = async (commentId) => {
  const response = await apiClient.delete("/Course/DeleteCourseCommentLike", {
    params: { CourseCommandId: commentId },
  });
  return response.data || response;
};
export const updateCourseComment = async ({
  commentId,
  courseId,
  title,
  describe,
}) => {
  const formData = new FormData();
  formData.append("CommentId", commentId);
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  const response = await apiClient.put("/Course/UpdateCourseComment", formData);
  return response.data || response;
};
