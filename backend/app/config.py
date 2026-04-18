from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = "development"
    jwt_secret_key: str = "super-secret-key"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 120
    dummy_username: str = "admin"
    dummy_password: str = "admin123"
    data_file: str = "../data/sales_data.csv"
    model_file: str = "../ml/artifacts/sales_status_model.joblib"
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def backend_root(self) -> Path:
        return Path(__file__).resolve().parents[1]

    @property
    def data_path(self) -> Path:
        return (self.backend_root / self.data_file).resolve()

    @property
    def model_path(self) -> Path:
        return (self.backend_root / self.model_file).resolve()


settings = Settings()


def get_cors_origins() -> list[str]:
    return [origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()]
