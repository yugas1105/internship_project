import {
  Avatar,
  Box,
  Grid,
  Typography,
  Divider,
  Paper,
  Button,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const StudentDetail = () => {
  const { state } = useLocation();
  const studentData = state?.student;
  const navigate = useNavigate();

  if (!studentData) {
    return (
      <Typography>
        Student data not found. Please go back and select a student again.
      </Typography>
    );
  }

  const user = studentData.user;

  const formatDate = (value) =>
    value ? new Date(value).toLocaleDateString() : "—";

  const Row = ({ label, value }) => (
    <Grid
      container
      alignItems="center"
      sx={{
        py: 1.5, // space between rows
      }}
    >
      <Grid item xs={5} md={4}>
        <Typography
          sx={{
            color: "text.secondary",
            fontWeight: 500,
            pr: 1,
          }}
        >
          {label}:
        </Typography>
      </Grid>

      <Grid item xs={7} md={8}>
        <Typography
          sx={{
            fontWeight: 500,
          }}
        >
          {value || "—"}
        </Typography>
      </Grid>
    </Grid>
  );

  return (
    <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={3}
      >
        {/* PROFILE */}
        <Box display="flex" alignItems="center" gap={3}>
          <Avatar
            src={user?.profileImage || ""}
            sx={{ width: 80, height: 80, fontSize: 32 }}
          >
            {user?.name?.[0]}
          </Avatar>

          <Box>
            <Typography variant="h6" fontWeight="bold">
              {user?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enrollment No: {studentData.enrollmentNumber}
            </Typography>
          </Box>
        </Box>

        {/* GO BACK */}
        <Button
          variant="text"
          size="small"
          onClick={() =>
            navigate("/faculty/skillmodulemanagement/assignedmodules")
          }
        >
          Go Back
        </Button>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* DETAILS */}
      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
        Personal & Academic Information
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Row label="Email" value={user?.email} />
      <Row label="Phone" value={user?.phone} />
      <Row label="Program" value={studentData.program} />
      <Row label="Department" value={studentData.department} />
      <Row label="Year" value={studentData.year} />
      <Row label="Gender" value={studentData.gender} />
      <Row label="Date of Birth" value={formatDate(studentData.dob)} />
      <Row label="Address" value={studentData.address} />
    </Paper>
  );
};

export default StudentDetail;
