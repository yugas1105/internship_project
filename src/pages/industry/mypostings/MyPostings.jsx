import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import ActivePostingsTab from "./tabs/ActivePostingsTab.jsx"
import ClosedPostingsTab from "./tabs/ClosedPostingsTab.jsx"
import DraftsTab from "./tabs/DraftsTab.jsx"

const MyPostings = () => {
  return (
    <Box>
        <Routes>
          <Route path="activepostings" element={<ActivePostingsTab />} />
          <Route path="closedpostings" element={<ClosedPostingsTab />} />
          <Route path="drafts" element={<DraftsTab />} />
        </Routes>
    </Box>
  )
}

export default MyPostings