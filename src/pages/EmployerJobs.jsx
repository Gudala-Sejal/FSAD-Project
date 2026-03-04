import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function EmployerJobs() {
  const { jobs } = useApp();

  return (
    <Layout role="employer">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Job Listings
      </h2>

      {jobs.map(job => (
        <div
          key={job.id}
          className="mb-6 p-6 rounded-2xl bg-white/5 border border-white/10"
        >
          <h3 className="text-white font-semibold">{job.title}</h3>
          <p className="text-gray-400 text-sm">
            {job.location} • {job.salary}
          </p>
        </div>
      ))}
    </Layout>
  );
}