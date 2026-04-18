import { httpClient } from "./httpClient";

export const loginUser = async (username, password) => {
  const { data } = await httpClient.post("/login", { username, password });
  return data;
};

