import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom' 
import ActivePartnerships from './ActivePartnerships.jsx'
import IndustryInteractionHistory from './IndustryInteractionHistory'
import RequestNewTieup from './RequestNewTieup.jsx'

const MoUAndIndustryConnect = () => {
  return (
     <Box>
        <Routes>
          <Route path="activepartnerships" element={<ActivePartnerships />} />
          <Route path="industryinteractionhistory" element={<IndustryInteractionHistory />} />
          <Route path="requestnewtieup" element={<RequestNewTieup />} />
        </Routes>
    </Box>
  )
}

export default MoUAndIndustryConnect