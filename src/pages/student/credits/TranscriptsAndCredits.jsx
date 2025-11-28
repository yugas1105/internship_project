import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import RequestReevaluation from "./RequestReevaluation.jsx";
import CreditSummary from "./CreditSummary.jsx";
import NEPAlignmentReport from "./NEPAlignmentReport.jsx";

const TranscriptsAndCredits = () => {
  return (
    <Box>
      <Routes>
        <Route path="nepalignmentreport" element={<NEPAlignmentReport />} />
        <Route path="requestreevaluation" element={<RequestReevaluation />} />
        <Route path="creditsummary" element={<CreditSummary />} />
      </Routes>
    </Box>
  )
}

export default TranscriptsAndCredits