import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import CreditIssuanceRequests from "./CreditIssuanceRequests.jsx"
import PerformanceAnalytics from "./PerformanceAnalytics.jsx"
import StudentInternshipReports from "./StudentInternshipReports.jsx"

const FacultyReports = () => {
  return (
    <Box>
        <Routes>
          <Route path="creditissuancerequests" element={<CreditIssuanceRequests />} />
          <Route path="performanceanalytics" element={<PerformanceAnalytics />} />
          <Route path="studentinternshipreports" element={<StudentInternshipReports />} />
        </Routes>
    </Box>
  )
}

export default FacultyReports