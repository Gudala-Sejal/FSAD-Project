import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import CountUp from "react-countup";

export default function StudentDashboard() {
  const { applications, jobs, applyJob } = useApp();

  const shortlisted = applications.filter(
    (a) => a.status === "Shortlisted"
  ).length;

  const rejected = applications.filter(
    (a) => a.status === "Rejected"
  ).length;

  const selected = applications.filter(
    (a) => a.status === "Selected"
  ).length;

  const successRate =
    applications.length > 0
      ? ((selected / applications.length) * 100).toFixed(0)
      : 0;

  const stats = [
    { title: "Applications", value: applications.length },
    { title: "Shortlisted", value: shortlisted },
    { title: "Rejected", value: rejected },
    { title: "Selected", value: selected },
  ];

  return (
    <Layout role="student">
      {/* 🔥 Animated Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold mb-14 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
      >
        Student Dashboard
      </motion.h2>

      {/* 🔥 Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -8, scale: 1.03 }}
            className="relative group"
          >
            {/* Glow Border */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 opacity-20 blur-xl group-hover:opacity-50 transition duration-500"></div>

            <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-2xl">
              <h3 className="text-gray-400 text-sm uppercase tracking-wide">
                {item.title}
              </h3>

              <p className="text-4xl font-bold mt-4 text-white">
                <CountUp end={item.value} duration={1.6} />
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 🔥 Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-white/10 p-8 rounded-2xl backdrop-blur-xl">
          <h4 className="text-gray-300 text-sm mb-2">
            Application Success Rate
          </h4>
          <p className="text-3xl font-bold text-white">
            {successRate}%
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-8 rounded-2xl backdrop-blur-xl">
          <h4 className="text-gray-300 text-sm mb-2">
            Total Jobs Available
          </h4>
          <p className="text-3xl font-bold text-white">
            {jobs.length}
          </p>
        </div>
      </div>

      {/* 🔥 Available Jobs Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-700/20 via-pink-600/20 to-blue-700/20 blur-3xl opacity-40"></div>

        <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 p-10 rounded-3xl">
          <h3 className="text-2xl font-semibold mb-10 text-white">
            Available Jobs
          </h3>

          <div className="space-y-6">
            {jobs.slice(0, 5).map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex justify-between items-center bg-white/5 border border-white/10 p-6 rounded-xl transition"
              >
                <div>
                  <p className="text-lg text-gray-200 font-semibold">
                    {job.title}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {job.company} • {job.location} • {job.type}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => applyJob(job)}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 hover:opacity-90 transition font-medium shadow-lg"
                >
                  Apply
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 🔥 Recent Activity */}
      <div className="mt-20">
        <h3 className="text-2xl font-semibold mb-6 text-white">
          Recent Activity
        </h3>

        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
          {applications.length === 0 ? (
            <p className="text-gray-400 text-sm">
              No applications yet.
            </p>
          ) : (
            applications.slice(0, 4).map((app) => (
              <div
                key={app.id}
                className="flex justify-between items-center border-b border-white/10 pb-4 last:border-none"
              >
                <div>
                  <p className="text-white font-medium">
                    {app.title}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {app.company}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-sm text-purple-400 font-medium">
                    {app.status}
                  </span>
                  <p className="text-xs text-gray-500">
                    {app.date}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}