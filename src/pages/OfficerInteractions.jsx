import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function OfficerInteractions() {
  const { applications } = useApp();

  const interviewScheduled = applications.filter(
    a => a.status === "Interview Scheduled"
  );

  return (
    <Layout role="officer">
      <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
        Facilitate Employer–Student Interaction
      </h2>

      {interviewScheduled.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-gray-400">
          No interviews scheduled yet.
        </div>
      ) : (
        interviewScheduled.map(app => (
          <div
            key={app.id}
            className="mb-6 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl"
          >
            <p className="text-white font-semibold">{app.studentName}</p>
            <p className="text-gray-400 text-sm">
              Interview for {app.title} at {app.company}
            </p>
          </div>
        ))
      )}
    </Layout>
  );
}