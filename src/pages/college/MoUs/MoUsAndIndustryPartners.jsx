import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import PendingMoUs from "./PendingMoUs.jsx";
import ActivePartners from "./ActivePartners.jsx";
import AddNewPartner from "./AddNewPartner.jsx";

const MoUsAndIndustryPartners = () => {
  return (
    <Box>
      <Routes>
        <Route path="activepartners" element={<ActivePartners />} />
        <Route path="addnewpartner" element={<AddNewPartner />} />
        <Route path="pendingmous" element={<PendingMoUs />} />
      </Routes>
    </Box>
  );
};

export default MoUsAndIndustryPartners;
