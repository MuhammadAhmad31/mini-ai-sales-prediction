import { useEffect, useState } from "react";

const TOKEN_STORAGE_KEY = "sales_token";

export function useSession() {
  const [token, setToken] = useState("");

  useEffect(() => {
    const savedToken = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const saveSession = (accessToken) => {
    setToken(accessToken);
    window.localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
  };

  const clearSession = () => {
    setToken("");
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  };

  return {
    token,
    saveSession,
    clearSession
  };
}

