import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import PersonalInfo from "./PersonalInfo.jsx";
import ResumeIDProofs from "./ResumeIDProofs.jsx";
import SkillTags from "./SkillTags.jsx";

const ProfileAndDocuments = () => {
  return (
    <Box>
      <Routes>
        <Route path="personalinfo" element={<PersonalInfo />} />
        <Route path="resumeidproofs" element={<ResumeIDProofs />} />
        <Route path="skilltags" element={<SkillTags />} />
      </Routes>
    </Box>
  );
};

export default ProfileAndDocuments;
