import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function PredictionForm({
  predictionForm,
  setPredictionForm,
  predictError,
  submittingPrediction,
  onSubmit
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label>Jumlah Penjualan</Label>
        <Input
          type="number"
          value={predictionForm.jumlah_penjualan}
          onChange={(event) =>
            setPredictionForm((current) => ({
              ...current,
              jumlah_penjualan: event.target.value
            }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label>Harga</Label>
        <Input
          type="number"
          value={predictionForm.harga}
          onChange={(event) =>
            setPredictionForm((current) => ({
              ...current,
              harga: event.target.value
            }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label>Diskon</Label>
        <Input
          type="number"
          min="0"
          max="100"
          value={predictionForm.diskon}
          onChange={(event) =>
            setPredictionForm((current) => ({
              ...current,
              diskon: event.target.value
            }))
          }
        />
      </div>
      {predictError ? (
        <p className="text-sm font-medium text-destructive">{predictError}</p>
      ) : null}
      <Button type="submit" disabled={submittingPrediction} className="w-full">
        {submittingPrediction ? "Memproses..." : "Prediksi"}
      </Button>
    </form>
  );
}
