import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import PendingMoUs from "./PendingMoUs.jsx";
import ActivePartners from "./ActivePartners.jsx";
import Details from "./Details.jsx";

const MoUsAndIndustryPartners = () => {
  return (
    <Box>
      <Routes>
        <Route path="activepartners" element={<ActivePartners />} />
        <Route path="pendingmous" element={<PendingMoUs />} />
        <Route path="details" element={<Details />} />
      </Routes>
    </Box>
  );
};

export default MoUsAndIndustryPartners;
