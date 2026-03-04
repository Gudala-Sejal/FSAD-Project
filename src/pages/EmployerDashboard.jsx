import { useState } from "react";
import Layout from "../components/Layout";
import { useApp } from "../context/AppContext";

export default function EmployerDashboard() {
  const { jobs, applications, addJob, updateApplicationStatus } = useApp();

  const [form, setForm] = useState({
    title: "",
    description: "",
    salary: "",
    location: "",
    skills: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addJob(form);
    setForm({
      title: "",
      description: "",
      salary: "",
      location: "",
      skills: ""
    });
  };

  return (
    <Layout role="employer">

  <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
    Employer Dashboard
  </h2>

  {/* ========== JOB LISTINGS ========== */}
  <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl mb-12">
    <h3 className="text-2xl font-semibold text-white mb-6">
      Job Listings
    </h3>

    {jobs.length === 0 ? (
      <p className="text-gray-400">No jobs posted yet.</p>
    ) : (
      jobs.map(job => (
        <div
          key={job.id}
          className="mb-4 p-4 rounded-2xl bg-white/5 border border-white/10"
        >
          <h4 className="text-white font-semibold">{job.title}</h4>
          <p className="text-gray-400 text-sm">
            {job.location} • {job.salary}
          </p>
        </div>
      ))
    )}
  </div>


  {/* ========== REVIEW APPLICATIONS ========== */}
  <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl mb-12">
    <h3 className="text-2xl font-semibold text-white mb-6">
      Review Applications
    </h3>

    {applications.map(app => (
      <div
        key={app.id}
        className="mb-4 p-4 rounded-2xl bg-white/5 border border-white/10 flex justify-between items-center"
      >
        <div>
          <p className="text-white font-medium">
            {app.studentName}
          </p>
          <p className="text-gray-400 text-sm">
            Status: {app.status}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => updateApplicationStatus(app.id, "Shortlisted")}
            className="px-3 py-1 rounded-lg bg-yellow-500"
          >
            Shortlist
          </button>

          <button
            onClick={() => updateApplicationStatus(app.id, "Selected")}
            className="px-3 py-1 rounded-lg bg-green-500"
          >
            Select
          </button>

          <button
            onClick={() => updateApplicationStatus(app.id, "Rejected")}
            className="px-3 py-1 rounded-lg bg-red-500"
          >
            Reject
          </button>
        </div>
      </div>
    ))}
  </div>


  {/* ========== INTERACT WITH CANDIDATES ========== */}
  <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl">
    <h3 className="text-2xl font-semibold text-white mb-6">
      Interact With Candidates
    </h3>

    {applications
      .filter(app => app.status === "Shortlisted")
      .map(app => (
        <div
          key={app.id}
          className="mb-4 p-4 rounded-2xl bg-white/5 border border-white/10"
        >
          <p className="text-white font-medium">
            {app.studentName}
          </p>

          <button className="mt-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 hover:opacity-90 transition">
            Send Interview Invite
          </button>
        </div>
      ))}
  </div>

</Layout>
  );
}