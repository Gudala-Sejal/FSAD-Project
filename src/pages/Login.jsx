import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No account found. Please register first.");
      return;
    }

    if (
      storedUser.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      storedUser.password.trim() === password.trim() &&
      storedUser.role === role
    ) {
      localStorage.setItem("isLoggedIn", "true");

      alert("Login Successful 🚀");

      // Role-based navigation
      if (role === "student") {
        navigate("/student-dashboard");
      } 
      else if (role === "employer") {
        navigate("/employer-dashboard");
      } 
      else if (role === "admin") {
        navigate("/admin-dashboard");
      } 
      else if (role === "officer") {
        navigate("/officer-dashboard");
      }
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative text-white overflow-hidden">

      {/* Glow Background */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600 rounded-full blur-[150px] opacity-30 -top-40 -left-40"></div>
      <div className="absolute w-[600px] h-[600px] bg-pink-600 rounded-full blur-[150px] opacity-30 bottom-0 right-0"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-[400px] p-[2px] rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500"
      >
        <div className="bg-[#111827] rounded-3xl p-10">

          <h2 className="text-4xl font-extrabold mb-8 text-center">
            Welcome Back
          </h2>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            >
              <option value="">Select Role</option>
              <option value="student">Student</option>
              <option value="employer">Employer</option>
              <option value="admin">Admin</option>
              <option value="officer">Placement Officer</option>
            </select>

            <div className="text-right mb-6">
              <Link
                to="/forgot-password"
                className="text-sm text-purple-400 hover:text-pink-400 transition"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-105 transition duration-300 font-semibold"
            >
              Login
            </button>

          </form>

          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="px-3 text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          <p className="text-center text-gray-400 text-sm">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-purple-400 hover:text-pink-400 transition font-medium"
            >
              Create one
            </Link>
          </p>

        </div>
      </motion.div>
    </div>
  );
}