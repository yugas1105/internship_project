import { Route, Routes } from "react-router-dom";
import FAQs from "./FAQs.jsx";
import SupportChat from "./SupportChat.jsx";
import { Box } from "@mui/material";

const HelpAndFAQs = () => {
  return (
    <Box>
      <Routes>
        <Route path="faqs" element={<FAQs />} />
        <Route path="supportchat" element={<SupportChat />} />
      </Routes>
    </Box>
  );
};

export default HelpAndFAQs;
