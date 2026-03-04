import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";

export default function Jobs() {
  const { jobs, applications, applyJob } = useApp();

  return (
    <Layout role="student">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Available Jobs
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {jobs.map((job) => {

          const alreadyApplied = applications.find(
            (app) => app.jobId === job.id
          );

          return (
            <motion.div
              key={job.id}
              whileHover={{ y: -6 }}
              className="relative group"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-blue-600/20 blur-2xl opacity-0 group-hover:opacity-70 transition duration-500 rounded-3xl"></div>

              <div className="relative bg-black/50 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl">
                
                <h3 className="text-xl font-semibold text-white mb-2">
                  {job.title}
                </h3>

                <p className="text-gray-400 text-sm mb-1">
                  {job.company}
                </p>

                <p className="text-gray-500 text-xs mb-4">
                  {job.location} • {job.type}
                </p>

                <button
                  disabled={alreadyApplied}
                  onClick={() => applyJob(job)}
                  className={`px-5 py-2 rounded-xl transition font-medium ${
                    alreadyApplied
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 hover:opacity-90"
                  }`}
                >
                  {alreadyApplied ? "Applied" : "Apply"}
                </button>

              </div>
            </motion.div>
          );
        })}
      </div>
    </Layout>
  );
}