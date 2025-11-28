import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import FacultyDirectory from "./FacultyDirectory.jsx";
import ApprovalLogs from "./ApprovalLogs.jsx";
import AssignMentors from "./AssignMentors.jsx";

const FacultyManagement = () => {
  return (
    <Box>
      <Routes>
        <Route path="approvallogs" element={<ApprovalLogs />} />
        <Route path="assignmentors" element={<AssignMentors />} />
        <Route path="facultydirectory" element={<FacultyDirectory />} />
      </Routes>
    </Box>
  );
};

export default FacultyManagement;
