import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function EmployerInteractions() {
  const { applications, scheduleInterview } = useApp();

  // Show only shortlisted candidates
  const shortlistedCandidates = applications.filter(
    app => app.status === "Shortlisted"
  );

  return (
    <Layout role="employer">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Interact With Candidates
      </h2>

      {shortlistedCandidates.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-gray-400">
          No shortlisted candidates available.
        </div>
      ) : (
        shortlistedCandidates.map(app => (
          <div
            key={app.id}
            className="mb-6 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex justify-between items-center"
          >
            <div>
              <h3 className="text-xl font-semibold text-white">
                {app.studentName}
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Applied for: {app.title}
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Status: {app.status}
              </p>
            </div>

            <button
              onClick={() => scheduleInterview(app.id)}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 hover:opacity-90 transition font-medium"
            >
              Send Interview Invite
            </button>
          </div>
        ))
      )}
    </Layout>
  );
}