import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export  const AppProvider = ({ children }) => {

  // 🔥 JOBS STATE
  const initialJobs = [
    { id: 1, title: "Frontend Developer", company: "Infosys", location: "Hyderabad", type: "Full-Time" },
    { id: 2, title: "Backend Engineer", company: "TCS", location: "Bangalore", type: "Full-Time" },
    { id: 3, title: "Data Analyst", company: "Accenture", location: "Chennai", type: "Full-Time" },
    { id: 4, title: "React Developer", company: "Wipro", location: "Pune", type: "Full-Time" },
    { id: 5, title: "Java Developer", company: "HCL", location: "Noida", type: "Full-Time" },
    { id: 6, title: "Python Developer", company: "Zoho", location: "Chennai", type: "Full-Time" },
    { id: 7, title: "DevOps Engineer", company: "Capgemini", location: "Hyderabad", type: "Full-Time" },
    { id: 8, title: "UI/UX Designer", company: "Cognizant", location: "Bangalore", type: "Full-Time" },
    { id: 9, title: "Cloud Engineer", company: "IBM", location: "Mumbai", type: "Full-Time" },
    { id: 10, title: "Machine Learning Engineer", company: "Tech Mahindra", location: "Pune", type: "Full-Time" },
    { id: 11, title: "Mobile App Developer", company: "Paytm", location: "Noida", type: "Full-Time" },
    { id: 12, title: "Full Stack Developer", company: "Flipkart", location: "Bangalore", type: "Full-Time" },
    { id: 13, title: "Business Analyst", company: "Deloitte", location: "Hyderabad", type: "Full-Time" },
    { id: 14, title: "Cyber Security Analyst", company: "L&T Infotech", location: "Chennai", type: "Full-Time" },
    { id: 15, title: "Software Engineer Trainee", company: "Mindtree", location: "Bangalore", type: "Full-Time" },
  ];

  const [jobs] = useState(initialJobs);

  // 🔥 APPLICATIONS STATE
  const [applications, setApplications] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      company: "Infosys",
      status: "Applied",
      date: "02/20/2026",
      studentName: "Manasa"
    },
    {
      id: 2,
      title: "Backend Engineer",
      company: "TCS",
      status: "Shortlisted",
      date: "02/18/2026",
      studentName: "Dhanush"
    },
    {
      id: 3,
      title: "Data Analyst",
      company: "Accenture",
      status: "Rejected",
      date: "02/15/2026",
      studentName: "Keerthana"
    },
    {
      id: 4,
      title: "React Developer",
      company: "Wipro",
      status: "Selected",
      date: "02/10/2026",
      studentName: "Gangadhar"
    },
  ]);

  // 🔥 APPLY FUNCTION
  const applyJob = (job) => {
    const alreadyApplied = applications.find(app => app.id === job.id);

    if (alreadyApplied) {
      alert("You have already applied for this job!");
      return;
    }

    const newApplication = {
      ...job,
      status: "Applied",
      date: new Date().toLocaleDateString(),
      studentName: "Manasa"
    };

    setApplications(prev => [...prev, newApplication]);
  };

  // 🔥 UPDATE STATUS (Shortlist / Select / Reject)
  const updateApplicationStatus = (id, status) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === id ? { ...app, status } : app
      )
    );
  };

  // 🔥 SCHEDULE INTERVIEW
  const scheduleInterview = (id) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === id
          ? { ...app, status: "Interview Scheduled" }
          : app
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        jobs,
        applications,
        applyJob,
        updateApplicationStatus,
        scheduleInterview   // ✅ NOW EXPOSED
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  return useContext(AppContext);
};