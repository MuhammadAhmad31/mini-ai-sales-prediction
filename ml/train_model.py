from __future__ import annotations

import json
from pathlib import Path

import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

ROOT_DIR = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT_DIR / "data" / "sales_data.csv"
ARTIFACT_DIR = ROOT_DIR / "ml" / "artifacts"
REPORT_DIR = ROOT_DIR / "ml" / "reports"
MODEL_PATH = ARTIFACT_DIR / "sales_status_model.joblib"
METRICS_PATH = REPORT_DIR / "latest_metrics.json"

FEATURE_COLUMNS = ["jumlah_penjualan", "harga", "diskon"]
LABEL_ENCODER = {"Tidak": 0, "Laris": 1}
LABEL_DECODER = {value: key for key, value in LABEL_ENCODER.items()}


def train() -> None:
    dataframe = pd.read_csv(DATA_PATH)
    features = dataframe[FEATURE_COLUMNS]
    labels = dataframe["status"].map(LABEL_ENCODER)

    x_train, x_test, y_train, y_test = train_test_split(
        features,
        labels,
        test_size=0.25,
        random_state=42,
        stratify=labels,
    )

    pipeline = Pipeline(
        steps=[
            ("scaler", StandardScaler()),
            (
                "classifier",
                RandomForestClassifier(
                    n_estimators=150,
                    max_depth=6,
                    random_state=42,
                ),
            ),
        ]
    )

    pipeline.fit(x_train, y_train)
    predictions = pipeline.predict(x_test)

    accuracy = accuracy_score(y_test, predictions)
    report = classification_report(
        y_test,
        predictions,
        target_names=["Tidak", "Laris"],
        output_dict=True,
        zero_division=0,
    )

    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    REPORT_DIR.mkdir(parents=True, exist_ok=True)

    bundle = {
        "model": pipeline,
        "label_decoder": LABEL_DECODER,
        "feature_columns": FEATURE_COLUMNS,
        "model_version": "random_forest_v1",
    }
    joblib.dump(bundle, MODEL_PATH)

    metrics = {
        "dataset_rows": int(len(dataframe)),
        "train_rows": int(len(x_train)),
        "test_rows": int(len(x_test)),
        "accuracy": float(accuracy),
        "classification_report": report,
        "model_path": str(MODEL_PATH),
    }

    METRICS_PATH.write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    train()

