import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function OfficerRecords() {
  const { applications } = useApp();

  return (
    <Layout role="officer">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Track Placement Records
      </h2>

      {applications.map(app => (
        <div
          key={app.id}
          className="mb-6 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl"
        >
          <p className="text-white font-semibold">{app.studentName}</p>
          <p className="text-gray-400 text-sm">
            {app.title} - {app.company}
          </p>
          <p className="text-gray-500 text-xs">
            Status: {app.status}
          </p>
        </div>
      ))}
    </Layout>
  );
}