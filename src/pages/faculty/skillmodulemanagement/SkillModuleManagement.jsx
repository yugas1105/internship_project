import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import CreateNewModule from "./CreateNewModule.jsx"
import AssessmentReports from "./AssessmentReports.jsx"
import AssignedModules from "./AssignedModules.jsx"
import StudentDetail from "./StudentDetail.jsx"
import StudentAssignments from "./StudentAssignments.jsx"
import CheckAssessments from "./CheckAssessments.jsx"

const SkillModuleManagement = () => {
  return (
    <Box>
        <Routes>
          <Route path="assessmentreports" element={<AssessmentReports />} />
          <Route path="assignedmodules" element={<AssignedModules />} />
          <Route path="createnewmodule" element={<CreateNewModule />} />
          <Route path="studentdetail" element={<StudentDetail />} />
          <Route path="studentassignments" element={<StudentAssignments />} />
          <Route path="checkassessments" element={<CheckAssessments />} />
        </Routes>
    </Box>
  )
}

export default SkillModuleManagement