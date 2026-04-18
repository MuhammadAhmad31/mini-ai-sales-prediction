import pandas as pd
from fastapi import HTTPException, status

from app.config import settings


ALLOWED_SORT_FIELDS = {
    "product_id",
    "product_name",
    "jumlah_penjualan",
    "harga",
    "diskon",
    "status",
}


def get_sales_records() -> list[dict]:
    if not settings.data_path.exists():
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Dataset tidak ditemukan di {settings.data_path}.",
        )

    dataframe = pd.read_csv(settings.data_path)
    return dataframe.to_dict(orient="records")


def get_sales_listing(
    page: int = 1,
    page_size: int = 10,
    search: str | None = None,
    status_filter: str | None = None,
    sort_by: str = "product_id",
    sort_order: str = "asc",
) -> dict:
    if page < 1:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Parameter page minimal 1.",
        )

    if page_size < 1 or page_size > 100:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Parameter page_size harus di antara 1 dan 100.",
        )

    if sort_by not in ALLOWED_SORT_FIELDS:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"sort_by tidak valid. Gunakan salah satu dari: {', '.join(sorted(ALLOWED_SORT_FIELDS))}.",
        )

    if sort_order not in {"asc", "desc"}:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="sort_order harus asc atau desc.",
        )

    if not settings.data_path.exists():
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Dataset tidak ditemukan di {settings.data_path}.",
        )

    dataframe = pd.read_csv(settings.data_path)
    total = int(len(dataframe))

    filtered = dataframe.copy()

    if search:
        keyword = search.strip().lower()
        filtered = filtered[
            filtered["product_id"].astype(str).str.lower().str.contains(keyword)
            | filtered["product_name"].astype(str).str.lower().str.contains(keyword)
        ]

    if status_filter:
        normalized_status = status_filter.strip().lower()
        if normalized_status not in {"laris", "tidak"}:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="status harus bernilai Laris atau Tidak.",
            )
        filtered = filtered[
            filtered["status"].astype(str).str.lower() == normalized_status
        ]

    ascending = sort_order == "asc"
    filtered = filtered.sort_values(
        by=sort_by,
        ascending=ascending,
        kind="stable",
    )

    filtered_total = int(len(filtered))
    total_pages = max(1, (filtered_total + page_size - 1) // page_size)
    page = min(page, total_pages)
    start = (page - 1) * page_size
    end = start + page_size
    page_items = filtered.iloc[start:end].to_dict(orient="records")

    total_laris = int(
        filtered["status"].astype(str).str.lower().eq("laris").sum()
    ) if filtered_total else 0
    total_tidak = int(
        filtered["status"].astype(str).str.lower().eq("tidak").sum()
    ) if filtered_total else 0

    return {
        "items": page_items,
        "total": total,
        "filtered_total": filtered_total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
        "sort_by": sort_by,
        "sort_order": sort_order,
        "search": search,
        "status": status_filter,
        "total_laris": total_laris,
        "total_tidak": total_tidak,
    }
