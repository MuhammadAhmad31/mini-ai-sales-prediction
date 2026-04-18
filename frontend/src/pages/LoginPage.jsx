import { loginUser } from "../services/authService";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";

export function LoginPage({
  credentials,
  setCredentials,
  loginError,
  setLoginError,
  submittingLogin,
  setSubmittingLogin,
  onLoginSuccess
}) {
  const handleLogin = async (event) => {
    event.preventDefault();
    setSubmittingLogin(true);
    setLoginError("");

    try {
      const data = await loginUser(credentials.username, credentials.password);
      onLoginSuccess(data.access_token);
    } catch (error) {
      setLoginError(error.response?.data?.detail || "Login gagal.");
    } finally {
      setSubmittingLogin(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="container flex min-h-screen items-center py-10">
        <div className="mx-auto w-full max-w-md">
          <Card className="border-zinc-200 bg-white shadow-none">
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Masuk untuk mengakses dashboard penjualan dan prediksi produk.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label>Username</Label>
                  <Input
                    value={credentials.username}
                    onChange={(event) =>
                      setCredentials((current) => ({
                        ...current,
                        username: event.target.value
                      }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    value={credentials.password}
                    onChange={(event) =>
                      setCredentials((current) => ({
                        ...current,
                        password: event.target.value
                      }))
                    }
                  />
                </div>
                {loginError ? (
                  <p className="text-sm font-medium text-destructive">{loginError}</p>
                ) : null}
                <Button type="submit" disabled={submittingLogin} className="w-full">
                  {submittingLogin ? "Memproses..." : "Masuk"}
                </Button>
              </form>
              <div className="mt-6 rounded-xl border border-border bg-secondary/80 p-4 text-sm text-muted-foreground">
                Gunakan kredensial default: <span className="font-medium text-foreground">admin / admin123</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
