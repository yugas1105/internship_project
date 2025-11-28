import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import BackupAndRestore from './BackupAndRestore.jsx'
import UserRolesAndPermissions from './UserRolesAndPermissions.jsx'
import SystemSettings from './SystemSettings.jsx'

const Settings = () => {
  return (
   <Box>
        <Routes>
          <Route path="backuprestore" element={<BackupAndRestore />} />
          <Route path="systemsSettings" element={<SystemSettings />} />
          <Route path="userrolespermissions" element={<UserRolesAndPermissions />} />
        </Routes>
    </Box>  
  )
}

export default Settings