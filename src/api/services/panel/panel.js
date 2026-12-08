import apiClient from "../../interceptor/apiClient";

export const getProfileInfo = async () => {
  return apiClient.get("/SharePanel/GetProfileInfo");
};

export const updateProfileInfo = async (formData) => {
  return apiClient.put("/SharePanel/UpdateProfileInfo", formData);
};

export const addProfileImage = async (formData) => {
  return apiClient.post("/SharePanel/AddProfileImage", formData);
};

export const selectProfileImage = async (imageId) => {
  const formData = new FormData();
  formData.append("ImageId", imageId);
  return apiClient.post(`/SharePanel/SelectImageProfile?ImageId=${imageId}`, formData);
};

export const deleteProfileImage = async (imageId) => {
  const formData = new FormData();
  formData.append("DeleteEntityId", imageId);
  return apiClient.delete("/SharePanel/DeleteProfileImage", {
    data: formData,
    params: {
      DeleteEntityId: imageId,
    },
  });
};

export const changePassword = async (passwords) => {
  return apiClient.post("/SharePanel/ChangePassword", passwords);
};

export const getMyCourses = async (params = {}) => {
  const defaultParams = {
    PageNumber: 1,
    RowsOfPage: 10,
    SortingCol: "DESC",
    SortType: "LastUpdate",
    Query: "",
    ...params,
  };

  return apiClient.get("/SharePanel/GetMyCourses", {
    params: defaultParams,
  });
};

export const getMyCoursesReserve = async () => {
  return apiClient.get("/SharePanel/GetMyCoursesReserve");
};

export const getMyFavoriteNews = async () => {
  return apiClient.get("/SharePanel/GetMyFavoriteNews");
};

export const deleteCourseReserve = async (reserveId) => {
  return apiClient.delete("/CourseReserve", {
    data: { id: reserveId },
  });
};



export const deleteFavoriteNews = async (favoriteId) => {
  return apiClient.delete("/News/DeleteFavoriteNews", {
    data: {
      deleteEntityId: favoriteId,
    },
  });
};



export const getMyFavoriteCourses = async (params = {}) => {
  const defaultParams = {
    PageNumber: 1,
    RowsOfPage: 10,
    Query: "",
    ...params,
  };

  return apiClient.get("/SharePanel/GetMyFavoriteCourses", {
    params: defaultParams,
  });
};

export const deleteCourseFavorite = async (favoriteId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", favoriteId);

  return apiClient.delete("/Course/DeleteCourseFavorite", {
    data: formData,
    params: { id: favoriteId }
  });
};



export const getMyCoursesComments = async () => {
  return apiClient.get("/SharePanel/GetMyCoursesComments");
};

export const getMyNewsComments = async () => {
  return apiClient.get("/SharePanel/GetMyNewsComments");
};

