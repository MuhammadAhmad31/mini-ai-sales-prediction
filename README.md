# Mini AI Sales Prediction System – Muhammad

Mini sistem fullstack untuk mengelola data penjualan, melakukan prediksi status produk (`Laris` / `Tidak`), dan menampilkan hasilnya di dashboard sederhana. Repository ini memakai **Turborepo** untuk mengorganisasi `frontend`, `backend`, dan `ml` di satu workspace.

## Run With Docker

### Start

```bash
docker compose up -d --build
```

Flow yang dipakai:
- `ml-trainer` berjalan lebih dulu
- jika model belum ada, trainer akan membuat artifact `joblib`
- jika model sudah ada di volume Docker, training akan dilewati
- setelah itu `backend` dan `frontend` dijalankan

Endpoint setelah berhasil:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8000`
- Swagger: `http://localhost:8000/docs`


###  Retrain

Kalau ingin memaksa training ulang model:

```bash
docker compose down -v
docker compose up -d --build
```

Atau jalankan trainer saja:

```bash
docker compose run --rm ml-trainer
```

## Run Manually

### 1. Frontend

```bash
npm install
npm run dev:frontend
```

Frontend akan berjalan di `http://localhost:5173`.

Jika backend berada di host lain, tambahkan file `frontend/.env`:

```bash
VITE_API_BASE_URL=http://localhost:8000
```

### 2. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Swagger tersedia di `http://localhost:8000/docs`.

Jika kena CORS error saat frontend jalan di origin lain, ubah `CORS_ORIGINS` di `backend/.env`.
Default yang sudah diizinkan:
- `http://localhost:5173`
- `http://127.0.0.1:5173`

Alternatif dari root monorepo setelah environment Python siap:

```bash
npm run dev:backend
```

### 3. Machine Learning Training

```bash
cd ml
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python train_model.py
```

Alternatif dari root monorepo setelah environment Python siap:

```bash
npm run train:ml
```

Output training:
- Model artifact: `ml/artifacts/sales_status_model.joblib`
- Metrics report: `ml/reports/latest_metrics.json`

## Troubleshooting

### `python: command not found`

### untuk mac

```bash
python3 -m venv .venv
```
### untuk windows

```bash
python -m venv .venv
```

### CORS Error

Kalau frontend jalan dari origin yang berbeda, ubah `CORS_ORIGINS` di `backend/.env`.

Default yang sudah diizinkan:
- `http://localhost:5173`
- `http://127.0.0.1:5173`

### Retrain Model

Kalau endpoint `/predict` gagal karena model belum ada:
- jalankan training manual di folder `ml`
- atau gunakan Docker Compose agar `ml-trainer` membuat model lebih dulu

- Dummy user default adalah `admin / admin123`.
