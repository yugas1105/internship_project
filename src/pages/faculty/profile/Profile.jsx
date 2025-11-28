import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import ChangePassword from './ChangePassword'
import MentorAssignments from './MentorAssignments'
import PersonalInfo from './PersonalInfo'

const Profile = () => {
  return (
     <Box>
        <Routes>
          <Route path="changepassword" element={<ChangePassword />} />
          <Route path="mentorassignments" element={<MentorAssignments />} />
          <Route path="personalinfo" element={<PersonalInfo />} />
        </Routes>
    </Box>
  )
}

export default Profile