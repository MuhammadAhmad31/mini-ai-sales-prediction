from functools import lru_cache

import joblib
from fastapi import HTTPException, status

from app.config import settings


@lru_cache
def load_prediction_bundle() -> dict:
    if not settings.model_path.exists():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                "Model belum tersedia. Jalankan training di folder ml "
                "sebelum memakai endpoint prediksi."
            ),
        )

    return joblib.load(settings.model_path)


def predict_product_status(
    jumlah_penjualan: int,
    harga: int,
    diskon: int,
) -> dict:
    bundle = load_prediction_bundle()
    model = bundle["model"]
    label_decoder = bundle["label_decoder"]

    features = [[jumlah_penjualan, harga, diskon]]
    prediction = model.predict(features)[0]

    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(features)[0]
        confidence = float(max(probabilities))
    else:
        confidence = 0.0

    return {
        "predicted_status": label_decoder[int(prediction)],
        "confidence": confidence,
    }
