import { Box } from "@mui/material"
import ApprovalHistory from "./ApprovalHistory.jsx"
import ApprovedRejected from "./ApprovedRejected.jsx"
import PendingApplications from "./PendingApplications.jsx"
import { Route, Routes } from "react-router-dom"


const InternshipApprovals = () => {
  return (
   <Box>
        <Routes>
          <Route path="approvalhistory" element={<ApprovalHistory />} />
          <Route path="approvedrejected" element={<ApprovedRejected />} />
          <Route path="pendingapplications" element={<PendingApplications />} />
        </Routes>
    </Box>
  )
}

export default InternshipApprovals