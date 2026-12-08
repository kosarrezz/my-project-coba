import apiClient from "../../interceptor/apiClient";

export const loginAPI = async (values) => {
  return await apiClient.post("/Sign/Login", values);
};

export const sendVerifyMessageAPI = async (values) => {
  return await apiClient.post("/Sign/SendVerifyMessage", values);
};

export const verifyMessageAPI = async (values) => {
  return await apiClient.post("/Sign/VerifyMessage", values);
};

export const registerAPI = async (values) => {
  return await apiClient.post("/Sign/Register", values);
};

export const forgetPasswordAPI = async (values) => {
  return await apiClient.post("/Sign/ForgetPassword", values);
};

export const resetPasswordAPI = async (values) => {
  return await apiClient.post("/Sign/Reset", values);
};
