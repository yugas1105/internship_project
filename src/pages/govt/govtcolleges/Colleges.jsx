import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import VerifiedColleges from "./VerifiedColleges.jsx";
import PendingVerification from "./PendingVerification.jsx";
import CollegePerformance from "./CollegePerformance.jsx";

const Colleges = () => {
  return (
    <>
      <Box>
        <Routes>
          <Route path="verifiedcolleges" element={<VerifiedColleges />} />
          <Route path="pendingverification" element={<PendingVerification />} />
          <Route path="collegeperformance" element={<CollegePerformance />} />
        </Routes>
      </Box>
    </>
  );
};

export default Colleges;
