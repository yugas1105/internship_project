import { Box } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import CreditPolicyTemplates from "./CreditPolicyTemplates.jsx";
import EvaluationCriteria from "./EvaluationCriteria.jsx";
import SkillModuleRepository from "./SkillModuleRepository.jsx"

const ProgramConfig = () => {
  return (
    <>
      <Box>
        <Routes>
          <Route path="creditpolicytemplates" element={<CreditPolicyTemplates />} />
          <Route path="evaluationcriteria" element={<EvaluationCriteria />} />
          <Route path="skillmodulerepository" element={<SkillModuleRepository />} />
        </Routes>
      </Box>
    </>
  );
};

export default ProgramConfig;
