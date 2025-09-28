import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Lock } from "lucide-react";
import { doCreateUserWithEmailAndPassword } from "@/firebase/auth";
import { useToast } from "@/components/ui/use-toast";

export default function Register() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast({ title: "Passwords do not match", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await doCreateUserWithEmailAndPassword(email, password);
      toast({ title: "Account created", description: "You can now login" });
      navigate("/login");
    } catch (err: any) {
      toast({
        title: "Registration failed",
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
          <h2 className="text-xl font-semibold text-gray-900">Create an account</h2>
          <p className="text-sm text-gray-500 mb-6">
            Enter your details below to register
          </p>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-gray-50">
              <Mail className="w-5 h-5 text-gray-400" />
              <Input
                type="email"
                placeholder="Email"
                className="bg-transparent border-none text-gray-900 placeholder-gray-400 focus-visible:ring-0"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-gray-50">
              <Lock className="w-5 h-5 text-gray-400" />
              <Input
                type="password"
                placeholder="Password"
                className="bg-transparent border-none text-gray-900 placeholder-gray-400 focus-visible:ring-0"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-gray-50">
              <Lock className="w-5 h-5 text-gray-400" />
              <Input
                type="password"
                placeholder="Confirm Password"
                className="bg-transparent border-none text-gray-900 placeholder-gray-400 focus-visible:ring-0"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 text-white hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Register"}
            </Button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
