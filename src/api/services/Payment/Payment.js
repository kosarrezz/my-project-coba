import http from "../../interceptor/apiClient";

export const getPaymentStepOne = async (reserveId) => {
  const callbackUrl = `${window.location.origin}/panel/payment/${reserveId}`;
  
  const response = await http.patch(
    `/NewVersion/CoursePayment/StepOneToPay/${reserveId}`,
    {
      callbackUrl: callbackUrl,
    }
  );
  return response.data;
};

export const getPaymentStepTwo = async (reserveId, authority) => {
  const response = await http.patch(
    `/NewVersion/CoursePayment/StepTwoToPay/${reserveId}`,
    {
      Authority: authority,
    }
  );
  return response.data;
};

export const getMyCoursesApi = async (params = {}) => {
  const response = await http.get("/SharePanel/GetMyCourses", {
    params: {
      PageNumber: 1,
      RowsOfPage: 100,
      SortingCol: "DESC",
      SortType: "LastUpdate",
      Query: "",
      ...params,
    },
  });
  return response.data;
};
