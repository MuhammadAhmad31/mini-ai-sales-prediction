from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_cors_origins
from app.routes.auth import router as auth_router
from app.routes.health import router as health_router
from app.routes.sales import router as sales_router

app = FastAPI(
    title="Mini AI Sales Prediction API",
    version="1.0.0",
    description="FastAPI service untuk autentikasi, data penjualan, dan prediksi status produk.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(auth_router)
app.include_router(sales_router)
