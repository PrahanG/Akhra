import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { doSignInWithEmailAndPassword, doSignInWithGoogle } from "@/firebase/auth";
import { useToast } from "@/components/ui/use-toast";
export default function Login() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await doSignInWithEmailAndPassword(email, password);
      toast({ title: "✅ Login successful", description: "Welcome back!" });
      navigate("/dashboard");
    } catch (err: any) {
      toast({
        title: "❌ Login failed",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await doSignInWithGoogle();
      toast({ title: "✅ Google login successful" });
      navigate("/dashboard");
    } catch (err: any) {
      toast({
        title: "❌ Google login failed",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white space-y-6">
      {/* Logo */}
      <img
        src="/logo-1.png"
        alt="App Logo"
        className="w-24 h-24 object-contain"
      />

      {/* Card */}
      <Card className="w-full max-w-sm bg-white border border-gray-200 rounded-xl shadow-md">
        <CardContent className="p-6">
          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-900">
            Login to your account
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Enter your email below to login to your account
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Email</label>
              <Input
                type="email"
                placeholder="m@example.com"
                className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm text-gray-700">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-blue-600 hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input
                type="password"
                className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 text-white hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full border-gray-300 text-gray-700 bg-white hover:bg-gray-100"
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              Login with Google
            </Button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
