import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import GenerateInternshipReport from "./GenerateInternshipReport.jsx";
import IssuedCertificates from "./IssuedCertificates.jsx";
import VerificationStatus from "./VerificationStatus.jsx";

const ReportsCertificates = () => {
  return (
    <Box>
      <Routes>
        <Route
          path="generateinternshipreport"
          element={<GenerateInternshipReport />}
        />
        <Route path="issuedcertificates" element={<IssuedCertificates />} />
        <Route path="verificationstatus" element={<VerificationStatus />} />
      </Routes>
    </Box>
  );
};

export default ReportsCertificates;
