import axios from "axios";

const API_URL = "http://localhost:5001/api";

export const fetchSneakers = async (params = {}) => {
  const response = await axios.get(`${API_URL}/sneakers`, { params });
  return response.data;
};

export const fetchSneakerById = async (id) => {
  const response = await axios.get(`${API_URL}/sneakers/${id}`);
  return response.data;
};
