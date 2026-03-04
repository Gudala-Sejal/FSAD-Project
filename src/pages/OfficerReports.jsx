import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function OfficerReports() {
  const { applications } = useApp();

  const total = applications.length;
  const selected = applications.filter(a => a.status === "Selected").length;

  const successRate = total > 0
    ? ((selected / total) * 100).toFixed(1)
    : 0;

  return (
    <Layout role="officer">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Placement Reports
      </h2>

      <div className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <p className="text-gray-400">Total Applications</p>
        <h3 className="text-2xl font-bold text-white">{total}</h3>

        <p className="text-gray-400 mt-6">Selection Rate</p>
        <h3 className="text-2xl font-bold text-green-400">
          {successRate}%
        </h3>
      </div>
    </Layout>
  );
}