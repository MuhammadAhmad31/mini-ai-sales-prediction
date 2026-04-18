import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

const tones = {
  neutral: "default",
  success: "success",
  danger: "destructive"
};

export function StatCard({ label, value, tone = "neutral" }) {
  return (
    <Card className="border-zinc-200 bg-white shadow-none">
      <CardContent className="space-y-4 p-5">
        <Badge variant={tones[tone] || "default"} className="w-fit">
          {label}
        </Badge>
        <div className="text-3xl font-semibold tracking-tight text-foreground">
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
