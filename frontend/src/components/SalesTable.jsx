import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select } from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "./ui/table";
import { Badge } from "./ui/badge";

const sortableFields = [
  { value: "product_id", label: "ID" },
  { value: "product_name", label: "Nama Produk" },
  { value: "jumlah_penjualan", label: "Jumlah Penjualan" },
  { value: "harga", label: "Harga" },
  { value: "diskon", label: "Diskon" },
  { value: "status", label: "Status" }
];

export function SalesTable({
  sales,
  salesMeta,
  salesQuery,
  setSalesQuery,
  loadingSales
}) {
  const handleQueryChange = (field, value) => {
    setSalesQuery((current) => ({
      ...current,
      [field]: value,
      page: field === "page" ? value : 1
    }));
  };

  return (
    <Card className="overflow-hidden border-zinc-200 bg-white shadow-none">
      <CardHeader className="gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <CardTitle>Data Penjualan</CardTitle>
            <p className="text-sm text-muted-foreground">
              Dataset bisa dicari, difilter, diurutkan, dan dipaginasi.
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            {loadingSales
              ? "Memuat..."
              : `${salesMeta.filtered_total} data, halaman ${salesMeta.page}/${salesMeta.total_pages}`}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <div className="space-y-2 xl:col-span-2">
            <Label>Cari Produk</Label>
            <Input
              value={salesQuery.search}
              onChange={(event) => handleQueryChange("search", event.target.value)}
              placeholder="ID atau nama produk"
            />
          </div>
          <div className="space-y-2">
            <Label>Filter Status</Label>
            <Select
              value={salesQuery.status}
              onChange={(event) => handleQueryChange("status", event.target.value)}
            >
              <option value="">Semua</option>
              <option value="Laris">Laris</option>
              <option value="Tidak">Tidak</option>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Sort By</Label>
            <Select
              value={salesQuery.sort_by}
              onChange={(event) => handleQueryChange("sort_by", event.target.value)}
            >
              {sortableFields.map((field) => (
                <option key={field.value} value={field.value}>
                  {field.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Order</Label>
            <Select
              value={salesQuery.sort_order}
              onChange={(event) => handleQueryChange("sort_order", event.target.value)}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </Select>
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>ID</TableHead>
                  <TableHead>Produk</TableHead>
                  <TableHead>Jumlah</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Diskon</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((item) => (
                  <TableRow key={item.product_id}>
                    <TableCell className="font-medium text-foreground">
                      {item.product_id}
                    </TableCell>
                    <TableCell>{item.product_name}</TableCell>
                    <TableCell>{item.jumlah_penjualan}</TableCell>
                    <TableCell>Rp {item.harga.toLocaleString("id-ID")}</TableCell>
                    <TableCell>{item.diskon}%</TableCell>
                    <TableCell>
                      <Badge
                        variant={item.status === "Laris" ? "success" : "destructive"}
                        className="w-fit"
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>
              Menampilkan {sales.length} dari {salesMeta.filtered_total} data
            </span>
            <div className="flex items-center gap-2">
              <Label className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Rows
              </Label>
              <Select
                className="w-24"
                value={salesQuery.page_size}
                onChange={(event) =>
                  handleQueryChange("page_size", Number(event.target.value))
                }
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </Select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={loadingSales || salesMeta.page <= 1}
              onClick={() => handleQueryChange("page", salesMeta.page - 1)}
            >
              Sebelumnya
            </Button>
            <div className="rounded-xl border border-border bg-white px-4 py-2 text-sm font-medium">
              Page {salesMeta.page}
            </div>
            <Button
              type="button"
              variant="outline"
              disabled={loadingSales || salesMeta.page >= salesMeta.total_pages}
              onClick={() => handleQueryChange("page", salesMeta.page + 1)}
            >
              Berikutnya
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
