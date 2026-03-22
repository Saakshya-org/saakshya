"use client";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useSearchParams } from "next/navigation";

type User={
  id:number;
  name:string;
  email:string;
  role: string;
};
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loggedUser, setLoggedUser] = useState<User | null>(null);
  const searchParams = useSearchParams();
  useEffect(() => {
    const roleFromUrl = searchParams.get("role");
    if (roleFromUrl) {
      setRole(roleFromUrl);
    }
  }, [searchParams]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        role,
      }),
    });
    setLoading(false);
    const data = await response.json();
    if (response.ok) {
      setMessage("Login Successful");
      setMessageType("success");
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);
      setLoggedUser(data.user);
      setTimeout(() => {
        if (role === "STUDENT") router.push("/dashboard/student");
        else if (role === "CLUB") router.push("/dashboard/club");
        else if (role === "MENTOR") router.push("/dashboard/mentor");
      }, 1000);
    } else {
      setMessage("Login Failed");
      setMessageType("error");
    }
  };
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setLoggedUser(JSON.parse(savedUser));
    }
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-white to-purple-300 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-[400px]">
        <a
          href="/"
          className="text-sm text-blue-600 hover:underline mb-4 inline-block"
        >
          Back to Home
        </a>
        <h1 className="text-2xl font-bold text-center">Welcome Back</h1>
        <p className="text-purple-400 font-bold text-center mt-2">
          Sign in to your SAAKSHYA account
        </p>
        <form className="mt-6" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium">Email Address</label>
          <div className="relative mt-1">
            <Mail className="absolute left-3 top-3 text-blue-400" size={18} />
            <input
              type="email"
              placeholder="you@university.edu"
              className="w-full p-2 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
            />
          </div>
          <label className="block text-sm font-medium mt-4">Password</label>
          <div className="relative mt-1">
            <Lock className="absolute left-3 top-3 text-blue-400" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="******"
              className="w-full p-2 pl-10 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setMessage("");
              }}
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-blue-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <label className="block text-sm font-medium mt-4">Role</label>
          <select
            className="w-full mt-1 p-2 border rounded-lg"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="STUDENT">Student</option>
            <option value="MENTOR">Mentor</option>
            <option value="CLUB">Club</option>
          </select>
          <button
            type="submit"
            disabled={loading || !email || !password}
            className="w-full mt-6 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
        {message && (
          <p
            className={`mt-4 text-center text-sm font-medium ${
              messageType === "success" ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
