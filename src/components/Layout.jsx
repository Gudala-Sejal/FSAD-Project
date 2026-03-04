import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Layout({ children, role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

const navStyle = ({ isActive }) =>
  `block px-4 py-3 rounded-xl text-sm transition-all duration-300 ${
    isActive
      ? "bg-gradient-to-r from-purple-600/40 to-pink-500/40 text-white border border-purple-400/30 shadow-lg shadow-purple-600/20"
      : "text-gray-300 hover:bg-white/10 hover:text-white"
  }`;
  return (
    <div className="relative min-h-screen text-white overflow-hidden bg-black">

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0f1020] to-black" />
      <div className="absolute w-[700px] h-[700px] bg-purple-600/30 blur-[180px] -top-40 -left-40 rounded-full animate-pulse" />
      <div className="absolute w-[600px] h-[600px] bg-pink-500/30 blur-[160px] top-1/3 right-0 rounded-full" />
      <div className="absolute w-[500px] h-[500px] bg-blue-500/25 blur-[160px] bottom-0 left-1/3 rounded-full" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.15),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.15),transparent_40%)]" />

      <div className="relative z-10 flex min-h-screen">

        {/* Sidebar */}
        <aside className="w-64 backdrop-blur-2xl bg-white/5 border-r border-white/10 p-6 flex flex-col justify-between">

          <div>
            <h1 className="text-2xl font-extrabold mb-12 tracking-wide">
              Career{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Connect
              </span>
            </h1>

            <nav className="space-y-3">

              {/* STUDENT MENU */}
              {role === "student" && (
                <>
                  <NavLink to="/student-dashboard" className={navStyle}>
                    Dashboard
                  </NavLink>
                  <NavLink to="/jobs" className={navStyle}>
                    Jobs
                  </NavLink>
                  <NavLink to="/applications" className={navStyle}>
                    Applications
                  </NavLink>
                  <NavLink to="/reports" className={navStyle}>
                    Reports
                  </NavLink>
                </>
              )}

              {/* EMPLOYER MENU */}
              {role === "employer" && (
                <>
                  <NavLink to="/employer-dashboard" className={navStyle}>
                    Dashboard
                  </NavLink>
                  <NavLink to="/employer-jobs" className={navStyle}>
                    Job Listings
                  </NavLink>
                  <NavLink to="/employer-applications" className={navStyle}>
                    Review Applications
                  </NavLink>
                  <NavLink to="/employer-interactions" className={navStyle}>
                    Interact With Candidates
                  </NavLink>
                </>
              )}

            </nav>
          </div>
          {/* PLACEMENT OFFICER MENU */}
{role === "officer" && (
  <>
    <NavLink to="/officer-dashboard" className={navStyle}>
      Dashboard
    </NavLink>
    <NavLink to="/officer-records" className={navStyle}>
      Track Placement Records
    </NavLink>
    <NavLink to="/officer-reports" className={navStyle}>
      Generate Reports
    </NavLink>
    <NavLink to="/officer-interactions" className={navStyle}>
      Facilitate Interaction
    </NavLink>
  </>
)}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleLogout}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 font-semibold shadow-lg shadow-purple-600/30"
          >
            Logout
          </motion.button>

        </aside>

        {/* Main Content */}
        <main className="flex-1 p-12 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
}