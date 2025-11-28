import { Box } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import CertificateLogs from "./CertificateLogs.jsx";
import SystemLogs from "./SystemLogs.jsx";
import VerificationLogs from "./VerificationLogs.jsx"

const AuditTrail = () => {
  return (
  <Box>
        <Routes>
          <Route path="certificatelogs" element={<CertificateLogs />} />
          <Route path="systemlogs" element={<SystemLogs />} />
          <Route path="verificationlogs" element={<VerificationLogs />} />
        </Routes>
      </Box>  
  )
}

export default AuditTrail