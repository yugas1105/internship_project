import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import AllStudents from "./AllStudents.jsx"
import CreditAllotment from "./CreditAllotment.jsx"
import PendingVerification from "./PendingVerification.jsx"

const StudentManagement = () => {
  return (
    <Box>
      <Routes>
        <Route path="allstudents" element={<AllStudents />} />
        <Route path="creditallotment" element={<CreditAllotment />} />
        <Route path="pendingverification" element={<PendingVerification />} />
      </Routes>
    </Box>
  )
}

export default StudentManagement