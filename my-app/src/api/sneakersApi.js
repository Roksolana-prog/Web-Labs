import axios from "axios";
import { use, useCallback } from "react";

const API_BASE_URL = "http://localhost:5001/api/sneakers";

export const fetchSneakers = async (params = {}) => {
  const response = await axios.get(API_BASE_URL, { params });
  return response.data;
};

export const fetchSneakerById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

const handleSneakerClick = useCallback(() => {
  console.log(id);
}, [])