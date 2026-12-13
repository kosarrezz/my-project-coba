
import axios from "axios";

const budgetApi = axios.create({
  baseURL: "http://localhost:3002",
});

export const getBackpacks = async () => {
  const response = await budgetApi.get("/backpacks");
  return response.data;
};

export const createBackpack = async (backpack) => {
  const response = await budgetApi.post("/backpacks", backpack);
  return response.data;
};

export const updateBackpack = async (id, data) => {
  const response = await budgetApi.patch(`/backpacks/${id}`, data);
  return response.data;
};

export const deleteBackpack = async (id) => {
  const response = await budgetApi.delete(`/backpacks/${id}`);
  return response.data;
};
