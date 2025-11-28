import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import PendingAssessments from "./tabs/PendingAssessmentsTab.jsx"
import PerformanceReportsTab from "./tabs/PerformanceReportsTab.jsx"
import SubmittedAssessmentsTab from "./tabs/SubmittedAssessmentsTab.jsx"

const Assessment = () => {
  return (
    <Box>
        <Routes>
          <Route path="pendingassessments" element={<PendingAssessments />} />
          <Route path="performancereports" element={<PerformanceReportsTab />} />
          <Route path="submittedassessments" element={<SubmittedAssessmentsTab />} />
        </Routes>
    </Box> 
  )
}

export default Assessment