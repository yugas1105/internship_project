import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import AttachmentsProofs from "./AttachmentsProofs.jsx";
import DailyWeeklyEntries from "./DailyWeeklyEntries.jsx";
import FacultyFeedback from "./FacultyFeedback.jsx";

const Logbooks = () => {
  return (
    <Box>
      <Routes>
        <Route path="attachmentsproofs" element={<AttachmentsProofs />} />
        <Route path="dailyweeklyentries" element={<DailyWeeklyEntries />} />
        <Route path="facultyfeedback" element={<FacultyFeedback />} />
      </Routes>
    </Box>
  );
};

export default Logbooks;
