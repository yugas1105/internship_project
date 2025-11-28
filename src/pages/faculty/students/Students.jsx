import { Box } from "@mui/material"
import { Route, Routes } from "react-router-dom"
import MyMentees from "./MyMentees.jsx"
import StudentProgressOverview from "./StudentProgressOverview.jsx"
import PerformanceReview from "./PerformanceReview.jsx"

const Students = () => {
  return (
     <Box>
        <Routes>
          <Route path="mymentees" element={<MyMentees />} />
          <Route path="performancereview" element={<PerformanceReview />} />
          <Route path="studentprogressoverview" element={<StudentProgressOverview />} />
        </Routes>
    </Box>
  )
}

export default Students