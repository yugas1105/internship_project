import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import ManagePostings from "./ManagePostings";
import AddPostings from "./AddPostings";
// import ActivePostingsTab from "./tabs/ActivePostingsTab.jsx"
// import ClosedPostingsTab from "./tabs/ClosedPostingsTab.jsx"
// import DraftsTab from "./tabs/DraftsTab.jsx"

const MyPostings = () => {
  return (
    <Box>
      <Routes>
        <Route path="managepostings" element={<ManagePostings />} />
        <Route path="addpostings" element={<AddPostings />} />

        {/* <Route path="activepostings" element={<ActivePostingsTab />} />
          <Route path="closedpostings" element={<ClosedPostingsTab />} />
          <Route path="drafts" element={<DraftsTab />} /> */}
      </Routes>
    </Box>
  );
};

export default MyPostings;
