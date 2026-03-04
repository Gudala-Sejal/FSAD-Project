import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function EmployerApplications() {
  const { applications, updateApplicationStatus } = useApp();

  return (
    <Layout role="employer">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Review Applications
      </h2>

      {applications.map(app => (
        <div
          key={app.id}
          className="mb-6 p-6 rounded-2xl bg-white/5 border border-white/10 flex justify-between items-center"
        >
          <div>
            <p className="text-white font-medium">
              {app.studentName}
            </p>
            <p className="text-gray-400 text-sm">
              Status: {app.status}
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() => updateApplicationStatus(app.id, "Shortlisted")}
              className="px-4 py-2 rounded-lg bg-yellow-500 hover:opacity-90"
            >
              Shortlist
            </button>

            <button
              onClick={() => updateApplicationStatus(app.id, "Selected")}
              className="px-4 py-2 rounded-lg bg-green-500 hover:opacity-90"
            >
              Select
            </button>

            <button
              onClick={() => updateApplicationStatus(app.id, "Rejected")}
              className="px-4 py-2 rounded-lg bg-red-500 hover:opacity-90"
            >
              Reject
            </button>

          </div>
        </div>
      ))}
    </Layout>
  );
}