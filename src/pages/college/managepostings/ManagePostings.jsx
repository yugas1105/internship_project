import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import PublishedPostingsTab from "./tabs/PublishedPostingsTab.jsx"
import AllPostingsTab from "./tabs/AllPostingsTab.jsx"
import PendingApprovalsTab from "./tabs/PendingApprovalsTab.jsx"

const ManagePostings = () => {
  return (
   <Box>
      <Routes>
        <Route path="allpostings" element={<AllPostingsTab />} />
        <Route path="pendingapprovals" element={<PendingApprovalsTab />} />
        <Route path="publishedpostings" element={<PublishedPostingsTab />} />
      </Routes>
    </Box>
  )
}

export default ManagePostings