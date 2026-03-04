import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useState } from "react";

export default function Applications() {
  const { applications } = useApp();
  const [filter, setFilter] = useState("All");

  const filteredApps =
    filter === "All"
      ? applications
      : applications.filter(app => app.status === filter);

  const statusColor = (status) => {
    switch (status) {
      case "Applied":
        return "bg-blue-500/20 text-blue-400 border-blue-400/30";
      case "Shortlisted":
        return "bg-purple-500/20 text-purple-400 border-purple-400/30";
      case "Rejected":
        return "bg-red-500/20 text-red-400 border-red-400/30";
      case "Selected":
        return "bg-green-500/20 text-green-400 border-green-400/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-400/30";
    }
  };

  return (
    <Layout>
      <h2 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        My Applications
      </h2>

      {/* 🔥 Filter Tabs */}
      <div className="flex gap-4 mb-8">
        {["All", "Applied", "Shortlisted", "Rejected", "Selected"].map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-xl border transition ${
                filter === status
                  ? "bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 text-white border-transparent"
                  : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
              }`}
            >
              {status}
            </button>
          )
        )}
      </div>

      {/* 🔥 Applications List */}
      {filteredApps.length === 0 ? (
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-2xl text-center text-gray-400">
          No applications found.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredApps.map((app, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              {/* Glow Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 opacity-20 blur-xl group-hover:opacity-40 transition duration-500"></div>

              <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {app.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">
                    {app.company} • {app.location}
                  </p>
                  <p className="text-gray-500 text-xs mt-2">
                    Applied on: {app.date}
                  </p>
                </div>

                <span
                  className={`px-4 py-1 rounded-full text-sm border ${statusColor(
                    app.status
                  )}`}
                >
                  {app.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </Layout>
  );
}