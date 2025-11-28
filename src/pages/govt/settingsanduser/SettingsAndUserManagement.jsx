import { Box } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import SecuritySettings from './SecuritySettings.jsx'
import RolesAndPermissions from './RolesAndPermissions.jsx'
import ManageUsers from './ManageUsers.jsx'

const SettingsAndUserManagement = () => {
  return (
    <>
      <Box>
        <Routes>
          <Route path="securitysettings" element={<SecuritySettings />} />
          <Route path="rolespermissions" element={<RolesAndPermissions />} />
          <Route path="manageusers" element={<ManageUsers />} />
        </Routes>
      </Box>
    </>
  )
}

export default SettingsAndUserManagement