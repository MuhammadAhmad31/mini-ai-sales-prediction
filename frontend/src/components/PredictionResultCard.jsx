import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

export function PredictionResultCard({ result }) {
  return (
    <Card className="mt-6 border-zinc-200 bg-white shadow-none">
      <CardContent className="space-y-3 p-6">
        <Badge variant="accent" className="w-fit">
          Hasil Model
        </Badge>
        <div className="text-3xl font-semibold tracking-tight text-foreground">
          {result.predicted_status}
        </div>
        <p className="text-sm text-muted-foreground">
          Confidence: {(result.confidence * 100).toFixed(1)}%
        </p>
      </CardContent>
    </Card>
  );
}
