import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import AllOpportunities from "./AllOpportunities.jsx";
import CompanyDetails from "./CompanyDetails.jsx";
import Saved from "./Saved.jsx";

const BrowseInternships = () => {
  return (
    <Box>
      <Routes>
        <Route path="allopportunities" element={<AllOpportunities />} />
        <Route path="companydetails" element={<CompanyDetails />} />
        <Route path="saved" element={<Saved />} />
      </Routes>
    </Box>
  );
};

export default BrowseInternships;
