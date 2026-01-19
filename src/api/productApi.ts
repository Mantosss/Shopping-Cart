import axiosInstance from "./axiosInstance";
import type { Product } from "../types/cart";

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await axiosInstance.get("/products");
  return res.data.products;
};
