import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import Assessments from "./Assessments.jsx"
import AssignedSkills from "./AssignedSkills.jsx"
import ProgressTracker from "./ProgressTracker.jsx"
import AssessmentsDetails from "./AssessmentsDetails.jsx"


const TrackSkills = () => {
  return (
   <Box>
      <Routes>
        <Route path="assessments" element={<Assessments />} />
        <Route path="assignedskills" element={<AssignedSkills />} />
        <Route path="progresstracker" element={<ProgressTracker />} />
        <Route path="assessmentdetails" element={<AssessmentsDetails />} />
      </Routes>
    </Box>
  )
}

export default TrackSkills