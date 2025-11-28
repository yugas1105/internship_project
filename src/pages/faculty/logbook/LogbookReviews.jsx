import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import ReviewedEntries from './ReviewedEntries.jsx'
import CommentsAndFeedback from './CommentsAndFeedback.jsx'
import PendingLogbooks from './PendingLogbooks.jsx'

const LogbookReviews = () => {
  return (
   <Box>
        <Routes>
          <Route path="commentsfeedback" element={<CommentsAndFeedback />} />
          <Route path="pendinglogbooks" element={<PendingLogbooks />} />
          <Route path="reviewedentries" element={<ReviewedEntries />} />
        </Routes>
    </Box>
  )
}

export default LogbookReviews