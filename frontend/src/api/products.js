import axios from "axios";

const BASE_URL =
  process.env.REACT_APP_BACKEND_URL || "http://localhost:3001";

const client = axios.create({
  baseURL: BASE_URL,
});

export async function fetchProducts() {
  const res = await client.get("/api/products");
  return res.data;
}

export async function createProduct(data) {
  const res = await client.post("/api/products", data);
  return res.data;
}

export async function updateProduct(id, data) {
  const res = await client.put(`/api/products/${id}`, data);
  return res.data;
}

export async function deleteProduct(id) {
  await client.delete(`/api/products/${id}`);
}

