import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import CreditReport from "./CreditReport.jsx"
import InternshipSummaryReport from "./InternshipSummaryReport.jsx"
import ExportData from "./ExportData.jsx"

const ReportsExports = () => {
  return (
     <Box>
      <Routes>
        <Route path="creditreport" element={<CreditReport />} />
        <Route path="exportdata" element={<ExportData />} />
        <Route path="internshipsummaryreport" element={<InternshipSummaryReport />} />
      </Routes>
    </Box>
  )
}

export default ReportsExports