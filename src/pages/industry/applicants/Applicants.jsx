import { Box } from '@mui/material'
import ShortlistedTab from './tabs/ShortlistedTab.jsx'
import AllApplicants from './tabs/AllApplicantsTab.jsx'
import RejectedTab from './tabs/RejectedTab.jsx'
import { Route, Routes } from 'react-router-dom'

const Applicants = () => {
  return (
    <Box>
        <Routes>
          <Route path="allapplicants" element={<AllApplicants />} />
          <Route path="shortlisted" element={<RejectedTab />} />
          <Route path="rejected" element={<ShortlistedTab />} />
        </Routes>
    </Box> 
  )
}

export default Applicants