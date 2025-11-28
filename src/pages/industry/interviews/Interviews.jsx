import { Box } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import ScheduledInterviewsTab from "./tabs/ScheduledInterviewsTab"
import CompletedInterviewsTab from "./tabs/CompletedInterviewsTab"
import InterviewFeedbackTabs from "./tabs/InterviewFeedbackTabs"

const Interviews = () => {
  return (
    <Box>
        <Routes>
          <Route path="scheduledinterviews" element={<ScheduledInterviewsTab />} />
          <Route path="completedinterviews" element={<CompletedInterviewsTab />} />
          <Route path="interviewfeedback" element={<InterviewFeedbackTabs />} />
        </Routes>
    </Box>
  )
}

export default Interviews