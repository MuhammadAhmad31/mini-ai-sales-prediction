import { useCallback, useState } from "react";
import { fetchSales } from "../services/salesService";

const defaultQuery = {
  page: 1,
  page_size: 10,
  search: "",
  status: "",
  sort_by: "product_id",
  sort_order: "asc"
};

function isSameQuery(left, right) {
  return (
    left.page === right.page &&
    left.page_size === right.page_size &&
    left.search === right.search &&
    left.status === right.status &&
    left.sort_by === right.sort_by &&
    left.sort_order === right.sort_order
  );
}

export function useSalesData() {
  const [sales, setSales] = useState([]);
  const [loadingSales, setLoadingSales] = useState(false);
  const [salesError, setSalesError] = useState("");
  const [salesMeta, setSalesMeta] = useState({
    total: 0,
    filtered_total: 0,
    page: 1,
    page_size: 10,
    total_pages: 1,
    total_laris: 0,
    total_tidak: 0
  });
  const [salesQuery, setSalesQuery] = useState(defaultQuery);

  const loadSales = useCallback(async (token, query = defaultQuery) => {
    setLoadingSales(true);

    try {
      const data = await fetchSales(token, {
        ...query,
        search: query.search || undefined,
        status: query.status || undefined
      });
      setSales(data.items);
      setSalesMeta({
        total: data.total,
        filtered_total: data.filtered_total,
        page: data.page,
        page_size: data.page_size,
        total_pages: data.total_pages,
        total_laris: data.total_laris,
        total_tidak: data.total_tidak
      });
      setSalesQuery((current) => {
        const nextQuery = {
          page: data.page,
          page_size: data.page_size,
          search: data.search || "",
          status: data.status || "",
          sort_by: data.sort_by,
          sort_order: data.sort_order
        };

        return isSameQuery(current, nextQuery) ? current : nextQuery;
      });
      setSalesError("");
    } catch (error) {
      setSalesError(error.response?.data?.detail || "Gagal memuat data penjualan.");
    } finally {
      setLoadingSales(false);
    }
  }, []);

  const resetSales = () => {
    setSales([]);
    setSalesMeta({
      total: 0,
      filtered_total: 0,
      page: 1,
      page_size: 10,
      total_pages: 1,
      total_laris: 0,
      total_tidak: 0
    });
    setSalesQuery(defaultQuery);
    setSalesError("");
  };

  const clearSalesError = () => {
    setSalesError("");
  };

  return {
    sales,
    salesMeta,
    salesQuery,
    loadingSales,
    salesError,
    clearSalesError,
    resetSales,
    setSalesQuery,
    loadSales
  };
}
