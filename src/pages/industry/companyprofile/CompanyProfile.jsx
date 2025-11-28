import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import ManageContacts from "./ManageContacts.jsx"
import MoUsAndPartnerships from "./MoUsAndPartnerships.jsx"
import ProfileOverview from "./ProfileOverview.jsx"

const CompanyProfile = () => {
  return (
    <Box>
        <Routes>
          <Route path="managecontacts" element={<ManageContacts />} />
          <Route path="mouspartnerships" element={<MoUsAndPartnerships />} />
          <Route path="profileoverview" element={<ProfileOverview />} />
        </Routes>
    </Box>
  )
}

export default CompanyProfile