from fastapi import APIRouter, Depends, Query

from app.auth import get_current_user
from app.schemas import PredictionRequest, PredictionResponse, SalesResponse
from app.services.prediction_service import predict_product_status
from app.services.sales_service import get_sales_listing

router = APIRouter(tags=["sales"])


@router.get("/sales", response_model=SalesResponse)
def get_sales(
    page: int = Query(1, ge=1, description="Nomor halaman data yang ingin diambil."),
    page_size: int = Query(
        10,
        ge=1,
        le=100,
        description="Jumlah data per halaman.",
    ),
    search: str | None = Query(
        None,
        description="Cari berdasarkan product_id atau product_name.",
    ),
    status: str | None = Query(
        None,
        description="Filter status produk: Laris atau Tidak.",
    ),
    sort_by: str = Query(
        "product_id",
        description="Field pengurutan data.",
    ),
    sort_order: str = Query(
        "asc",
        description="Arah sorting: asc atau desc.",
    ),
    _: str = Depends(get_current_user),
) -> SalesResponse:
    result = get_sales_listing(
        page=page,
        page_size=page_size,
        search=search,
        status_filter=status,
        sort_by=sort_by,
        sort_order=sort_order,
    )
    return SalesResponse(**result)


@router.post("/predict", response_model=PredictionResponse)
def predict(
    payload: PredictionRequest,
    _: str = Depends(get_current_user),
) -> PredictionResponse:
    """
    Prediksi status produk berdasarkan jumlah penjualan, harga, dan diskon.

    Endpoint ini memakai model scikit-learn yang sudah ditraining dan
    mengembalikan label prediksi beserta confidence score.
    """
    result = predict_product_status(
        jumlah_penjualan=payload.jumlah_penjualan,
        harga=payload.harga,
        diskon=payload.diskon,
    )
    return PredictionResponse(**result)
