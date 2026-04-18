import { httpClient } from "./httpClient";

export const fetchSales = async (token, params) => {
  const { data } = await httpClient.get("/sales", {
    params,
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return data;
};
