import { Routes, Route, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import StudentDashboard from "./pages/StudentDashboard";
import Jobs from "./pages/Jobs";
import Application from "./pages/Application";
import Reports from "./pages/Reports";
import EmployerDashboard from "./pages/EmployerDashboard";
import EmployerJobs from "./pages/EmployerJobs";
import EmployerApplications from "./pages/EmployerApplications";
import EmployerInteractions from "./pages/EmployerInteractions";
import OfficerDashboard from "./pages/OfficerDashboard";
import OfficerRecords from "./pages/OfficerRecords";
import OfficerReports from "./pages/OfficerReports";
import OfficerInteractions from "./pages/OfficerInteractions";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#0f172a] text-white overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-br from-purple-800 via-indigo-900 to-slate-900 opacity-90"></div>

      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-[120px] opacity-30 -top-20 -left-20"></div>
      <div className="absolute w-96 h-96 bg-pink-600 rounded-full blur-[120px] opacity-30 bottom-0 right-0"></div>

      <div className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-7xl font-extrabold leading-tight"
        >
          Career <span className="text-purple-400">Connect</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-lg text-gray-300 max-w-2xl"
        >
          Bridging Talent and Opportunity Through Smart Recruitment.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/login")}
          className="mt-10 px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-700 transition shadow-lg shadow-purple-800/50"
        >
          Get Started
        </motion.button>

      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/jobs" element={<Jobs />} />
<Route path="/applications" element={<Application />} />
<Route path="/reports" element={<Reports />} />
<Route path="/employer-dashboard" element={<EmployerDashboard />} />
<Route path="/employer-jobs" element={<EmployerJobs />} />
<Route path="/employer-applications" element={<EmployerApplications />} />
<Route path="/employer-interactions" element={<EmployerInteractions />} />
<Route path="/officer-dashboard" element={<OfficerDashboard />} />
<Route path="/officer-records" element={<OfficerRecords />} />
<Route path="/officer-reports" element={<OfficerReports />} />
<Route path="/officer-interactions" element={<OfficerInteractions />} />
    </Routes>
  );
}

export default App;