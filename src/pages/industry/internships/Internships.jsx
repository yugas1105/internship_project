import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import ActiveInternsTab from "./tabs/ActiveInternsTab.jsx"
import CompletedInternshipsTab from "./tabs/CompletedInternshipsTab.jsx"
import InternProgressLogsTab from "./tabs/InternProgressLogsTab.jsx"

const Internships = () => {
  return (
     <Box>
        <Routes>
          <Route path="activeinterns" element={<ActiveInternsTab />} />
          <Route path="completedinternships" element={<CompletedInternshipsTab />} />
          <Route path="internprogresslogs" element={<InternProgressLogsTab />} />
        </Routes>
    </Box>
  )
}

export default Internships