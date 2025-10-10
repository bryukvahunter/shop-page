import { instance } from "./axiosInstance";
import { ENDPOINTS } from "./consts";

export async function getData() {
  const response = instance.get(ENDPOINTS.PRODUCTS);

  return response;
}
