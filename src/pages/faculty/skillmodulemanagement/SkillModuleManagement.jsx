import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import CreateNewModule from "./CreateNewModule.jsx"
import AssessmentReports from "./AssessmentReports.jsx"
import AssignedModules from "./AssignedModules.jsx"

const SkillModuleManagement = () => {
  return (
    <Box>
        <Routes>
          <Route path="assessmentreports" element={<AssessmentReports />} />
          <Route path="assignedmodules" element={<AssignedModules />} />
          <Route path="createnewmodule" element={<CreateNewModule />} />
        </Routes>
    </Box>
  )
}

export default SkillModuleManagement