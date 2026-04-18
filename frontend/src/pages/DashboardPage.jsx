import { PredictionForm } from "../components/PredictionForm";
import { PredictionResultCard } from "../components/PredictionResultCard";
import { SalesTable } from "../components/SalesTable";
import { StatsOverview } from "../components/StatsOverview";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

export function DashboardPage({
  sales,
  salesMeta,
  salesQuery,
  setSalesQuery,
  loadingSales,
  token,
  totalProducts,
  totalLaris,
  totalTidak,
  predictionForm,
  setPredictionForm,
  predictResult,
  predictError,
  submittingPrediction,
  submitPrediction,
  clearPredictionError,
  onLogout
}) {
  const handlePredict = async (event) => {
    event.preventDefault();
    clearPredictionError();
    await submitPrediction(token);
  };

  return (
    <main className="min-h-screen bg-white py-8">
      <div className="container space-y-6">
        <Card className="border-zinc-200 bg-white shadow-none">
          <CardContent className="flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <Badge variant="accent" className="w-fit">
                Authenticated Session
              </Badge>
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-foreground">
                  Sales Prediction Dashboard
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  Analisis data penjualan, atur sorting dan filter, lalu lakukan prediksi
                  status produk dari model machine learning.
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={onLogout}>
              Logout
            </Button>
          </CardContent>
        </Card>

        <StatsOverview
          totalProducts={totalProducts}
          totalLaris={totalLaris}
          totalTidak={totalTidak}
        />

        <section className="grid gap-6 xl:grid-cols-[1.7fr_0.95fr]">
          <SalesTable
            sales={sales}
            salesMeta={salesMeta}
            salesQuery={salesQuery}
            setSalesQuery={setSalesQuery}
            loadingSales={loadingSales}
          />

          <Card className="border-zinc-200 bg-white shadow-none">
            <CardContent className="space-y-6 p-6">
              <div className="space-y-2">
                <Badge variant="accent" className="w-fit">
                  Inference Panel
                </Badge>
                <h2 className="text-2xl font-semibold tracking-tight">Prediksi Produk</h2>
                <p className="text-sm text-muted-foreground">
                  Masukkan fitur utama untuk memperkirakan status penjualan produk.
                </p>
              </div>
              <Separator />
              <PredictionForm
                predictionForm={predictionForm}
                setPredictionForm={setPredictionForm}
                predictError={predictError}
                submittingPrediction={submittingPrediction}
                onSubmit={handlePredict}
              />
              {predictResult ? <PredictionResultCard result={predictResult} /> : null}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
