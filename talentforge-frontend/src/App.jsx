import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import RoleSelection from "./pages/RoleSelection.jsx";

import StudentDashboard from "./pages/StudentDashboard.jsx";
import CompanyDashboard from "./pages/CompanyDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

import PostJob from "./pages/PostJob.jsx";
import AvailableJobs from "./pages/AvailableJobs.jsx";
import Applicants from "./pages/Applicants.jsx";
import AppliedJobs from "./pages/AppliedJobs.jsx";
import ReviewApplication from "./pages/ReviewApplication.jsx";

import Notifications from "./pages/Notifications.jsx";
import Interviews from "./pages/Interviews.jsx";
import Announcements from "./pages/Announcements.jsx";

import AdminStudents from "./pages/AdminStudents.jsx";
import AdminCompanies from "./pages/AdminCompanies.jsx";
import AdminJobs from "./pages/AdminJobs.jsx";
import AdminReports from "./pages/AdminReports.jsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/roles" element={<RoleSelection />} />

      <Route
        path="/student-dashboard"
        element={<StudentDashboard />}
      />

      <Route
        path="/company-dashboard"
        element={<CompanyDashboard />}
      />

      <Route
        path="/admin-dashboard"
        element={<AdminDashboard />}
      />

      <Route path="/post-job" element={<PostJob />} />

      <Route
        path="/available-jobs"
        element={<AvailableJobs />}
      />

      <Route
        path="/applicants"
        element={<Applicants />}
      />

      <Route
        path="/applied-jobs"
        element={<AppliedJobs />}
      />

      <Route
        path="/review-application"
        element={<ReviewApplication />}
      />

      <Route
        path="/notifications"
        element={<Notifications />}
      />

      <Route
        path="/interviews"
        element={<Interviews />}
      />

      <Route
        path="/announcements"
        element={<Announcements />}
      />
      <Route
  path="/admin-students"
  element={<AdminStudents />}
/>

<Route
  path="/admin-companies"
  element={<AdminCompanies />}
/>

<Route
  path="/admin-jobs"
  element={<AdminJobs />}
/>

<Route
  path="/admin-reports"
  element={<AdminReports />}
/>
    </Routes>
  );
}

export default App;