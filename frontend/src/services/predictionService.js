import { httpClient } from "./httpClient";

export const requestPrediction = async (token, payload) => {
  const { data } = await httpClient.post("/predict", payload, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return data;
};

