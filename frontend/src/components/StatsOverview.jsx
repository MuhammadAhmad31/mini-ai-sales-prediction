import { StatCard } from "./StatCard";

export function StatsOverview({ totalProducts, totalLaris, totalTidak }) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <StatCard label="Total Produk" value={totalProducts} />
      <StatCard label="Status Laris" value={totalLaris} tone="success" />
      <StatCard label="Status Tidak" value={totalTidak} tone="danger" />
    </section>
  );
}
