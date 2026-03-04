import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Reports() {
  const { applications } = useApp();

  const statusCounts = {
    Applied: applications.filter(a => a.status === "Applied").length,
    Shortlisted: applications.filter(a => a.status === "Shortlisted").length,
    Rejected: applications.filter(a => a.status === "Rejected").length,
    Selected: applications.filter(a => a.status === "Selected").length,
  };

  const barData = Object.keys(statusCounts).map((key) => ({
    name: key,
    value: statusCounts[key],
  }));

  const pieColors = ["#6366F1", "#A855F7", "#EC4899", "#22C55E"];

  return (
    <Layout>
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Reports & Analytics
      </h2>

      {/* BAR CHART */}
      <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl mb-12">
        <h3 className="text-xl mb-6 text-white font-semibold">
          Applications Overview
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={pieColors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* PIE CHART */}
      <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl">
        <h3 className="text-xl mb-6 text-white font-semibold">
          Status Distribution
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={barData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={pieColors[index]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  );
}