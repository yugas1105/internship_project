import { Box, formControlClasses } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import AcceptedRejected from "./AcceptedRejected.jsx";
import ApplicationHistory from "./ApplicationHistory.jsx";
import ActiveApplications from "./ActiveApplications.jsx";

const MyApplications = () => {
  return (
    <Box>
      <Routes>
        <Route path="acceptedrejected" element={<AcceptedRejected />} />
        <Route path="activeapplications" element={<ActiveApplications />} />
        <Route path="applicationshistory" element={<ApplicationHistory />} />
      </Routes>
    </Box>
  );
};

export default MyApplications;
