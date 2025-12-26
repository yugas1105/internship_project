import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout.jsx";
import GovtDashboard from "./pages/govt/GovtDashboard.jsx";
import Colleges from "./pages/govt/govtcolleges/Colleges.jsx";
import ProgramConfig from "./pages/govt/programconfig/ProgramConfig.jsx";
import IndustryPartners from "./pages/govt/industries/IndustryPartners.jsx";
import ReportsAndExports from "./pages/govt/reportsexports/ReportsAndExports.jsx";
import AuditTrail from "./pages/govt/audittrail/AuditTrail.jsx";
import SettingsAndUserManagement from "./pages/govt/settingsanduser/SettingsAndUserManagement.jsx";

import IndustryDashboard from "./pages/industry/IndustryDashboard.jsx";
import APIIntegration from "./pages/industry/APIintegration/APIIntegration.jsx";
import CompanyProfile from "./pages/industry/companyprofile/CompanyProfile.jsx";
import Assessment from "./pages/industry/assessment/Assessment.jsx";
import Internships from "./pages/industry/internships/Internships.jsx";
import Interviews from "./pages/industry/interviews/Interviews.jsx";
import Applicants from "./pages/industry/applicants/Applicants.jsx";
import MyPostings from "./pages/industry/mypostings/MyPostings.jsx";
import IndustryProfile from "./pages/industry/IndustryProfile.jsx";

import CollegeDashboard from "./pages/college/CollegeDashboard.jsx";
import ManagePostings from "./pages/college/managepostings/ManagePostings.jsx";
import FacultyManagement from "./pages/college/facultymanagement/FacultyManagement.jsx";
import StudentManagement from "./pages/college/studentmanagement/StudentManagement.jsx";
import MoUsAndIndustryPartners from "./pages/college/MoUs/MoUsAndIndustryPartners.jsx";
import CreditAndCurriculumMapping from "./pages/college/creditmapping/CreditAndCurriculumMapping.jsx";
import ReportsExports from "./pages/college/reportsandexports/ReportsExports.jsx";
import Settings from "./pages/college/collegesettings/Settings.jsx";

import FacultyDashboard from "./pages/faculty/FacultyDashboard.jsx";
import Students from "./pages/faculty/students/Students.jsx";
import InternshipApprovals from "./pages/faculty/internshipapprovals/InternshipApprovals.jsx";
import LogbookReviews from "./pages/faculty/logbook/LogbookReviews.jsx";
import SkillModuleManagement from "./pages/faculty/skillmodulemanagement/SkillModuleManagement.jsx";
import FacultyReports from "./pages/faculty/facultyreports/FacultyReports.jsx";
import MoUAndIndustryConnect from "./pages/faculty/mouindustryconnect/MoUAndIndustryConnect.jsx";
import Profile from "./pages/faculty/profile/Profile.jsx";

import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import BrowseInternships from "./pages/student/browseinternships/BrowseInternships.jsx";
import MyInternships from "./pages/student/MyInternships.jsx";
import MyApplications from "./pages/student/myapplications/MyApplications.jsx";
import TrackSkills from "./pages/student/trackskills/TrackSkills.jsx";
import ProfileAndDocuments from "./pages/student/profiledocuments/ProfileAndDocuments.jsx";
import Logbooks from "./pages/student/logbooks/Logbooks.jsx";
import TranscriptsAndCredits from "./pages/student/credits/TranscriptsAndCredits.jsx";
import ReportsCertificates from "./pages/student/reportsandcertificates/ReportsCertificates.jsx";
import HelpAndFAQs from "./pages/student/helpandFAQs/HelpAndFAQs.jsx";

import Login from "./auth/Login.jsx";
import Register from "./auth/Register.jsx";
import RegisterCollege from "./auth/RegisterCollege.jsx";
import RegisterIndustry from "./auth/RegisterIndustry.jsx";
import { useSelector } from "react-redux";
import CollegeProfile from "./pages/college/CollegeProfile.jsx";
import FacultyProfile from "./pages/faculty/FacultyProfile.jsx";
import StudentProfile from "./pages/student/StudentProfile.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import MouDetails from "./pages/industry/companyprofile/tabs/MouDetails.jsx";

function App() {
  let { userData, isLogin } = useSelector((state) => state.user);
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/registercollege" element={<RegisterCollege />} />
        <Route path="/registerindustry" element={<RegisterIndustry />} />

        <Route path="/govt" element={<MainLayout />}>
          <Route
            index
            element={<Navigate to="/govt/govtdashboard" replace />}
          />
          <Route path="govtdashboard" element={<GovtDashboard />} />
          <Route path="govtcolleges/*" element={<Colleges />} />
          <Route path="industrypartners/*" element={<IndustryPartners />} />
          <Route path="programconfig/*" element={<ProgramConfig />} />
          <Route path="reportsandexports/*" element={<ReportsAndExports />} />
          <Route path="audittrail/*" element={<AuditTrail />} />
          <Route path="settings/*" element={<SettingsAndUserManagement />} />
        </Route>

        {isLogin && userData?.role == "industry" ? (
          <Route path="/industry" element={<MainLayout />}>
            <Route
              index
              element={<Navigate to="/industry/industrydashboard" replace />}
            />
            <Route path="industrydashboard" element={<IndustryDashboard />} />
            <Route path="profile" element={<IndustryProfile />} />
            <Route path="apiintegration/*" element={<APIIntegration />} />
            <Route path="companyprofile/*" element={<CompanyProfile />} />
            <Route path="assessment/*" element={<Assessment />} />
            <Route path="internships/*" element={<Internships />} />
            <Route path="interviews/*" element={<Interviews />} />
            <Route path="applicants/*" element={<Applicants />} />
            <Route path="mypostings/*" element={<MyPostings />} />
          </Route>
        ) : null}

        {isLogin && userData?.role == "college" ? (
          <Route path="/college" element={<MainLayout />}>
            <Route
              index
              element={<Navigate to="/college/collegedashboard" replace />}
            />
            <Route path="collegedashboard" element={<CollegeDashboard />} />
            <Route path="profile" element={<CollegeProfile />} />
            <Route path="managepostings/*" element={<ManagePostings />} />
            <Route path="studentmanagement/*" element={<StudentManagement />} />
            <Route path="facultymanagement/*" element={<FacultyManagement />} />
            <Route
              path="mousandindustrypartners/*"
              element={<MoUsAndIndustryPartners />}
            />
            <Route
              path="creditmapping/*"
              element={<CreditAndCurriculumMapping />}
            />
            <Route path="reportsexports/*" element={<ReportsExports />} />
            <Route path="settings/*" element={<Settings />} />
          </Route>
        ) : null}

        {isLogin && userData?.role == "faculty" ? (
          <Route path="/faculty" element={<MainLayout />}>
            <Route
              index
              element={<Navigate to="/faculty/facultydashboard" replace />}
            />
            <Route path="facultydashboard" element={<FacultyDashboard />} />
            <Route path="profile" element={<FacultyProfile />} />
            <Route path="students/*" element={<Students />} />
            <Route
              path="internshipapprovals/*"
              element={<InternshipApprovals />}
            />
            <Route path="logbookreviews/*" element={<LogbookReviews />} />
            <Route
              path="skillmodulemanagement/*"
              element={<SkillModuleManagement />}
            />
            <Route path="reports/*" element={<FacultyReports />} />
            <Route
              path="mouindustryconnect/*"
              element={<MoUAndIndustryConnect />}
            />
            <Route path="profile/*" element={<Profile />} />
          </Route>
        ) : null}

        {isLogin && userData?.role == "student" ? (
          <Route path="/student" element={<MainLayout />}>
            <Route
              index
              element={<Navigate to="/student/studentdashboard" replace />}
            />
            <Route path="studentdashboard" element={<StudentDashboard />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="browseinternships/*" element={<BrowseInternships />} />
            <Route path="myinternships/" element={<MyInternships />} />
            <Route path="myapplications/*" element={<MyApplications />} />
            <Route path="trackskills/*" element={<TrackSkills />} />
            <Route
              path="profiledocuments/*"
              element={<ProfileAndDocuments />}
            />
            <Route path="logbook/*" element={<Logbooks />} />
            <Route
              path="transcriptscredits/*"
              element={<TranscriptsAndCredits />}
            />
            <Route
              path="reportscertificates/*"
              element={<ReportsCertificates />}
            />
            <Route path="helpfaqs/*" element={<HelpAndFAQs />} />
          </Route>
        ) : null}

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
