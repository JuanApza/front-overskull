import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

export const categoriesAPI = {
  getAll: () => axios.get(`${BASE_URL}/categorias`),
  getById: (id) => axios.get(`${BASE_URL}/categorias/${id}`),
  create: (data) => axios.post(`${BASE_URL}/categorias`, data),
  update: (id, data) => axios.put(`${BASE_URL}/categorias/${id}`, data),
  delete: (id) => axios.delete(`${BASE_URL}/categorias/${id}`),
};

export const productosAPI = {
  getAll: () => axios.get(`${BASE_URL}/productos`),
  getById: (id) => axios.get(`${BASE_URL}/productos/${id}`),
  create: (data) => axios.post(`${BASE_URL}/productos`, data),
  update: (id, data) => axios.put(`${BASE_URL}/productos/${id}`, data),
  delete: (id) => axios.delete(`${BASE_URL}/productos/${id}`),
};