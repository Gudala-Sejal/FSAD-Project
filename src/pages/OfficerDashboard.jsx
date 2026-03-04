import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function OfficerDashboard() {
  const { applications } = useApp();

  const selectedCount = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const shortlistedCount = applications.filter(
    (app) => app.status === "Shortlisted"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <Layout role="officer">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Placement Officer Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="bg-black/50 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl">
          <h3 className="text-lg text-gray-400 mb-2">Selected Students</h3>
          <p className="text-4xl font-bold">{selectedCount}</p>
        </div>

        <div className="bg-black/50 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl">
          <h3 className="text-lg text-gray-400 mb-2">Shortlisted Students</h3>
          <p className="text-4xl font-bold">{shortlistedCount}</p>
        </div>

        <div className="bg-black/50 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl">
          <h3 className="text-lg text-gray-400 mb-2">Rejected Students</h3>
          <p className="text-4xl font-bold">{rejectedCount}</p>
        </div>

      </div>
    </Layout>
  );
}