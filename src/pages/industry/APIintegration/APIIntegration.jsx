import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import APIKeys from "./APIKeys.jsx";
import IntegrationDocs from "./IntegrationDocs.jsx";
import WebhookLogs from './WebhookLogs.jsx';

const APIIntegration = () => {
  return (
    <Box>
        <Routes>
          <Route path="apikeys" element={<APIKeys />} />
          <Route path="integrationdocs" element={<IntegrationDocs />} />
          <Route path="webhooklogs" element={<WebhookLogs />} />
        </Routes>
    </Box>  
  )
}

export default APIIntegration