import { useEffect, useState } from "react";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { usePrediction } from "./hooks/usePrediction";
import { useSalesData } from "./hooks/useSalesData";
import { useSession } from "./hooks/useSession";

const defaultCredentials = {
  username: "admin",
  password: "admin123"
};

const defaultPrediction = {
  jumlah_penjualan: 120,
  harga: 50000,
  diskon: 10
};

export function App() {
  const [credentials, setCredentials] = useState(defaultCredentials);
  const { token, saveSession, clearSession } = useSession();
  const {
    sales,
    salesMeta,
    salesQuery,
    loadingSales,
    salesError,
    clearSalesError,
    resetSales,
    setSalesQuery,
    loadSales
  } = useSalesData();
  const {
    predictionForm,
    setPredictionForm,
    predictResult,
    predictError,
    submittingPrediction,
    submitPrediction,
    resetPrediction,
    clearPredictionError
  } = usePrediction(defaultPrediction);
  const [loginError, setLoginError] = useState("");
  const [submittingLogin, setSubmittingLogin] = useState(false);

  useEffect(() => {
    if (!token) {
      return;
    }

    loadSales(token, salesQuery);
  }, [token, salesQuery, loadSales]);

  useEffect(() => {
    if (salesError) {
      setLoginError(salesError);
    }
  }, [salesError]);

  const totalProducts = salesMeta.filtered_total;
  const totalLaris = salesMeta.total_laris;
  const totalTidak = salesMeta.total_tidak;

  const handleLoginSuccess = (accessToken) => {
    saveSession(accessToken);
    clearSalesError();
    setLoginError("");
  };

  const handleLogout = () => {
    setLoginError("");
    resetSales();
    resetPrediction();
    clearSession();
  };

  if (!token) {
    return (
      <LoginPage
        credentials={credentials}
        setCredentials={setCredentials}
        loginError={loginError}
        setLoginError={setLoginError}
        submittingLogin={submittingLogin}
        setSubmittingLogin={setSubmittingLogin}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <DashboardPage
      sales={sales}
      salesMeta={salesMeta}
      salesQuery={salesQuery}
      setSalesQuery={setSalesQuery}
      loadingSales={loadingSales}
      token={token}
      totalProducts={totalProducts}
      totalLaris={totalLaris}
      totalTidak={totalTidak}
      predictionForm={predictionForm}
      setPredictionForm={setPredictionForm}
      predictResult={predictResult}
      predictError={predictError}
      submittingPrediction={submittingPrediction}
      submitPrediction={submitPrediction}
      clearPredictionError={clearPredictionError}
      onLogout={handleLogout}
    />
  );
}
