import apiClient from "../../interceptor/apiClient";

const DEFAULT_NEWS_PARAMS = {
  PageNumber: 1,
  RowsOfPage: 3,
};

export async function getNewsList(params = DEFAULT_NEWS_PARAMS) {
  try {
    const queryParams = {
      PageNumber: params?.PageNumber ?? DEFAULT_NEWS_PARAMS.PageNumber,
      RowsOfPage: params?.RowsOfPage ?? DEFAULT_NEWS_PARAMS.RowsOfPage,
      ...params,
    };

    const response = await apiClient.get("/News", {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching news:", error);
    return null;
  }
}

export async function getNewsCategories() {
  try {
    const response = await apiClient.get("/News/GetListNewsCategory");
    return response.data;
  } catch (error) {
    console.error("Error fetching news categories:", error);
    return [];
  }
}

export async function getNewsWithCategory(categoryId, params = DEFAULT_NEWS_PARAMS) {
  try {
    const queryParams = {
      CategoryId: categoryId,
      PageNumber: params?.PageNumber ?? DEFAULT_NEWS_PARAMS.PageNumber,
      RowsOfPage: params?.RowsOfPage ?? DEFAULT_NEWS_PARAMS.RowsOfPage,
      ...params,
    };

    const response = await apiClient.get("/News/GetNewsWithCategory", {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching category news:", error);
    return null;
  }
}
