import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import CreditAllocationReport from "./CreditAllocationReport.jsx"
import InternshipSummaryReport from "./InternshipSummaryReport.jsx"
import ExportData from "./ExportData.jsx"

const ReportsAndExports = () => {
  return (
   <>
   <Box>
        <Routes>
          <Route path="creditallocationreport" element={<CreditAllocationReport />} />
          <Route path="internshipsummaryreport" element={<InternshipSummaryReport />} />
          <Route path="exportdata" element={<ExportData />} />
        </Routes>
      </Box>
   </>
  )
}

export default ReportsAndExports