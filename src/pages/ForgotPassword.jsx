import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-[400px] bg-[#111827] p-10 rounded-3xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Reset Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 mb-6 rounded-xl bg-white/10 border border-white/20"
        />

        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 font-semibold">
          Send Reset Link
        </button>

        <p className="text-center text-gray-400 mt-6 text-sm">
          <Link to="/login" className="text-purple-400 hover:text-pink-400">
            Back to Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}