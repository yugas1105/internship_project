import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import CurriculumAlignmentTab from "./tabs/CurriculumAlignmentTab.jsx"
import ApprovedCreditsTab from "./tabs/ApprovedCreditsTab.jsx"
import CreditMappingTab from "./tabs/CreditMappingTab.jsx"

const CreditAndCurriculumMapping = () => {
  return (
    <Box>
        <Routes>
          <Route path="approvedcredits" element={<ApprovedCreditsTab />} />
          <Route path="creditmapping" element={<CreditMappingTab />} />
          <Route path="curriculumalignment" element={<CurriculumAlignmentTab />} />
        </Routes>
    </Box>  
  )
}

export default CreditAndCurriculumMapping