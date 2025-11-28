import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import ActiveInternships from "./ActiveInternships.jsx"
import PendingApprovals from "./PendingApprovals.jsx"
import VerifiedPartners from "./VerifiedPartners.jsx"

const IndustryPartners = () => {
  return (
    <>
    <Box>
        <Routes>
          <Route path="activeinternships" element={<ActiveInternships />} />
          <Route path="pendingapprovals" element={<PendingApprovals />} />
          <Route path="verifiedpartners" element={<VerifiedPartners />} />
        </Routes>
      </Box>
    </>
  )
}

export default IndustryPartners