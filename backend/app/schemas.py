from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class SaleRecord(BaseModel):
    product_id: str
    product_name: str
    jumlah_penjualan: int
    harga: int
    diskon: int
    status: str


class SalesResponse(BaseModel):
    items: list[SaleRecord]
    total: int
    filtered_total: int
    page: int
    page_size: int
    total_pages: int
    sort_by: str
    sort_order: str
    search: str | None = None
    status: str | None = None
    total_laris: int
    total_tidak: int


class PredictionRequest(BaseModel):
    jumlah_penjualan: int = Field(
        ...,
        ge=0,
        description="Jumlah unit produk yang terjual.",
        examples=[120],
    )
    harga: int = Field(
        ...,
        ge=0,
        description="Harga satuan produk.",
        examples=[50000],
    )
    diskon: int = Field(
        ...,
        ge=0,
        le=100,
        description="Diskon produk dalam persen.",
        examples=[10],
    )


class PredictionResponse(BaseModel):
    predicted_status: str = Field(
        ...,
        description="Hasil klasifikasi model: Laris atau Tidak.",
        examples=["Laris"],
    )
    confidence: float = Field(
        ...,
        description="Confidence score dari prediksi model.",
        examples=[0.84],
    )
