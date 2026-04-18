import { useState } from "react";
import { requestPrediction } from "../services/predictionService";

export function usePrediction(initialForm) {
  const [predictionForm, setPredictionForm] = useState(initialForm);
  const [predictResult, setPredictResult] = useState(null);
  const [predictError, setPredictError] = useState("");
  const [submittingPrediction, setSubmittingPrediction] = useState(false);

  const submitPrediction = async (token) => {
    setSubmittingPrediction(true);

    try {
      const payload = {
        jumlah_penjualan: Number(predictionForm.jumlah_penjualan),
        harga: Number(predictionForm.harga),
        diskon: Number(predictionForm.diskon)
      };
      const data = await requestPrediction(token, payload);
      setPredictResult(data);
      setPredictError("");
    } catch (error) {
      setPredictError(error.response?.data?.detail || "Prediksi gagal.");
    } finally {
      setSubmittingPrediction(false);
    }
  };

  const resetPrediction = () => {
    setPredictResult(null);
    setPredictError("");
  };

  const clearPredictionError = () => {
    setPredictError("");
  };

  return {
    predictionForm,
    setPredictionForm,
    predictResult,
    predictError,
    submittingPrediction,
    submitPrediction,
    resetPrediction,
    clearPredictionError
  };
}

