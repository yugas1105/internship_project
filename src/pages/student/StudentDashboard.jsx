
import React from "react";
import { useSelector } from "react-redux";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Avatar,
  Divider,
  Stack,
  LinearProgress,
  CircularProgress,
} from "@mui/material";

import {
  School,
  Person,
  WorkspacePremium,
  Description,
  Assignment,
  VerifiedUser,
  Psychology,
} from "@mui/icons-material";

// COLORS
const navy = "#0B1F3A";
const teal = "#168C8C";
const lightBg = "#F5F7FA";

// STATISTICS CARD
const StatCard = ({ title, value, subtitle, icon, color }) => (
  <Card
    elevation={0}
    sx={{
      width: "100%",
      minWidth: 0,
      height: "100%",
      border: "1px solid #E5EAF0",
      borderRadius: 2,
      boxSizing: "border-box",
    }}
  >
    <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        spacing={1}
      >
        <Box minWidth={0}>
          <Typography color="text.secondary" fontSize={13}>
            {title}
          </Typography>

          <Typography fontSize={25} fontWeight={700} color={navy} mt={0.5}>
            {value}
          </Typography>

          <Typography fontSize={11} color="text.secondary" mt={0.5}>
            {subtitle}
          </Typography>
        </Box>

        <Avatar
          sx={{
            bgcolor: `${color}15`,
            color,
            width: 42,
            height: 42,
            flexShrink: 0,
          }}
        >
          {icon}
        </Avatar>
      </Stack>
    </CardContent>
  </Card>
);

// SECTION CARD
const SectionCard = ({ title, icon, children }) => (
  <Card
    elevation={0}
    sx={{
      width: "100%",
      minWidth: 0,
      border: "1px solid #E5EAF0",
      borderRadius: 2,
      boxSizing: "border-box",
    }}
  >
    <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
      <Stack direction="row" alignItems="center" spacing={1} mb={2}>
        <Box sx={{ color: teal, display: "flex" }}>
          {icon}
        </Box>

        <Typography fontWeight={700} color={navy} fontSize={15}>
          {title}
        </Typography>
      </Stack>

      {children}
    </CardContent>
  </Card>
);

// INFORMATION ITEM
const InfoItem = ({ label, value }) => (
  <Box minWidth={0}>
    <Typography fontSize={11} color="text.secondary" mb={0.4}>
      {label}
    </Typography>

    <Typography
      fontSize={13}
      fontWeight={600}
      color="#263445"
      sx={{ overflowWrap: "anywhere" }}
    >
      {value || "Not provided"}
    </Typography>
  </Box>
);

// DATE FORMAT
const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Not provided";

// MAIN COMPONENT
export default function StudentDashboard() {
  // GET LOGGED-IN USER FROM REDUX
  const { userData } = useSelector((state) => state.user);

  // STUDENT PROFILE FROM USER PROFILE KEY
  const studentData = userData?.profileKey;

  // LOADING / EMPTY STATE
  if (!userData) {
    return (
      <Box
        sx={{
          minHeight: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress sx={{ color: teal }} />
      </Box>
    );
  }

  if (!studentData) {
    return (
      <Box p={2}>
        <Typography color="text.secondary">
          Student profile not found. Please complete your student profile.
        </Typography>
      </Box>
    );
  }

  // STUDENT DATA
  const skills = studentData.skills || [];
  const documents = studentData.documents || [];
  const credits = studentData.creditsEarned || [];

  const totalCredits = credits.reduce(
    (total, item) => total + (Number(item.credits) || 0),
    0
  );

  const isActive = !studentData.softDeleted;

  const profileImage = userData.profileImage
    ? `http://localhost:5001/${userData.profileImage}`
    : "";

  const college = studentData.collegeId;

  return (
    <Box
      sx={{
        bgcolor: lightBg,
        width: "100%",
        minHeight: "100%",
        p: { xs: 1.5, sm: 2, md: 0 },
        boxSizing: "border-box",
      }}
    >
      {/* HEADER */}
      {/* <Box mb={2}>
        <Typography variant="h5" fontWeight={700} color={navy}>
          Student Dashboard
        </Typography>

        <Typography fontSize={13} color="text.secondary">
          Welcome back, {userData.name}
        </Typography>
      </Box> */}

      {/* STATISTICS */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
          mb: 2,
        }}
      >
        <StatCard
          title="Total Credits"
          value={totalCredits}
          subtitle="Credits earned"
          icon={<WorkspacePremium />}
          color={teal}
        />

        <StatCard
          title="Total Skills"
          value={skills.length}
          subtitle="Skills added"
          icon={<Psychology />}
          color="#526D9B"
        />

        <StatCard
          title="Documents"
          value={documents.length}
          subtitle="Uploaded documents"
          icon={<Description />}
          color="#B78339"
        />

        <StatCard
          title="Verification"
          value={userData.verified ? "Verified" : "Pending"}
          subtitle="Account verification"
          icon={<VerifiedUser />}
          color={teal}
        />
      </Box>

      {/* MAIN CONTENT */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1.8fr) minmax(280px, 1fr)",
          },
          gap: 2,
          width: "100%",
          alignItems: "start",
        }}
      >
        {/* LEFT COLUMN */}
        <Stack spacing={2} minWidth={0}>

          {/* STUDENT INFORMATION */}
          <SectionCard title="Student Information" icon={<Person />}>
            <Stack direction="row" spacing={2} alignItems="center" mb={2}>
              <Avatar
                src={profileImage}
                sx={{
                  width: 55,
                  height: 55,
                  bgcolor: navy,
                  fontSize: 22,
                }}
              >
                {userData.name?.charAt(0)?.toUpperCase()}
              </Avatar>

              <Box minWidth={0}>
                <Typography fontWeight={700} color={navy} fontSize={17}>
                  {userData.name}
                </Typography>

                <Typography fontSize={12} color="text.secondary">
                  {userData.email}
                </Typography>

                <Chip
                  size="small"
                  label={userData.verified ? "Verified" : "Pending"}
                  color={userData.verified ? "success" : "warning"}
                  sx={{ mt: 0.5 }}
                />
              </Box>
            </Stack>

            <Divider sx={{ mb: 2 }} />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              <InfoItem label="Email" value={userData.email} />

              <InfoItem label="Mobile" value={userData.phone} />

              <InfoItem
                label="Enrollment Number"
                value={studentData.enrollmentNumber}
              />

              <InfoItem
                label="Date of Birth"
                value={formatDate(studentData.dob)}
              />

              <InfoItem label="Gender" value={studentData.gender} />

              <InfoItem label="Address" value={studentData.address} />
            </Box>
          </SectionCard>

          {/* ACADEMIC INFORMATION */}
          <SectionCard title="Academic Information" icon={<School />}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 2,
              }}
            >
              <InfoItem
                label="College"
                value={
                  typeof college === "object"
                    ? college?.name
                    : "College information unavailable"
                }
              />

              <InfoItem
                label="Program"
                value={studentData.program}
              />

              <InfoItem
                label="Department"
                value={studentData.department}
              />

              <InfoItem
                label="Academic Year"
                value={
                  studentData.year
                    ? `Year ${studentData.year}`
                    : ""
                }
              />

              <InfoItem
                label="Enrollment Date"
                value={formatDate(studentData.createdAt)}
              />
            </Box>
          </SectionCard>

          {/* SKILLS */}
          <SectionCard title="Skills & Expertise" icon={<Psychology />}>
            {skills.length > 0 ? (
              <Stack spacing={1.8}>
                {skills.map((skill, index) => (
                  <Box key={index}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={0.7}
                    >
                      <Typography fontSize={13} fontWeight={600}>
                        {skill.name}
                      </Typography>

                      <Chip
                        label={skill.level || "Not specified"}
                        size="small"
                        sx={{
                          bgcolor: "#E8F3F3",
                          color: teal,
                          height: 23,
                          fontSize: 11,
                        }}
                      />
                    </Stack>

                    <LinearProgress
                      variant="determinate"
                      value={
                        skill.level === "Advanced"
                          ? 100
                          : skill.level === "Intermediate"
                          ? 65
                          : 30
                      }
                      sx={{
                        height: 6,
                        borderRadius: 5,
                        bgcolor: "#E9EEF2",
                        "& .MuiLinearProgress-bar": {
                          bgcolor: teal,
                          borderRadius: 5,
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            ) : (
              <Typography fontSize={13} color="text.secondary">
                No skills added yet.
              </Typography>
            )}
          </SectionCard>
        </Stack>

        {/* RIGHT COLUMN */}
        <Stack spacing={2} minWidth={0}>

          {/* ACCOUNT STATUS */}
          <SectionCard title="Account Status" icon={<VerifiedUser />}>
            <Stack spacing={1.8}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography fontSize={13}>
                  Account Status
                </Typography>

                <Chip
                  label={isActive ? "Active" : "Inactive"}
                  size="small"
                  color={isActive ? "success" : "default"}
                />
              </Stack>

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography fontSize={13}>
                  Verification
                </Typography>

                <Chip
                  label={userData.verified ? "Verified" : "Pending"}
                  size="small"
                  color={userData.verified ? "success" : "warning"}
                />
              </Stack>

              <Divider />

              <InfoItem
                label="Member Since"
                value={formatDate(userData.createdAt)}
              />

              <InfoItem
                label="Enrollment Number"
                value={studentData.enrollmentNumber}
              />
            </Stack>
          </SectionCard>

          {/* CREDITS */}
          <SectionCard title="Credits Earned" icon={<WorkspacePremium />}>
            <Typography fontSize={28} fontWeight={700} color={navy}>
              {totalCredits}
            </Typography>

            <Typography fontSize={12} color="text.secondary" mb={1.5}>
              Total credits earned
            </Typography>

            <Divider sx={{ mb: 1.5 }} />

            {credits.length > 0 ? (
              <Stack spacing={1.5}>
                {credits.map((credit, index) => (
                  <Stack
                    key={index}
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    spacing={1}
                  >
                    <Typography fontSize={13}>
                      {credit.creditType}
                    </Typography>

                    <Typography fontSize={13} fontWeight={700} color={teal}>
                      {credit.credits}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            ) : (
              <Typography fontSize={13} color="text.secondary">
                No credits earned yet.
              </Typography>
            )}
          </SectionCard>

          {/* DOCUMENTS */}
          {/* <SectionCard title="Documents" icon={<Assignment />}>
            {documents.length > 0 ? (
              <Stack spacing={1.5}>
                {documents.map((doc, index) => (
                  <Stack
                    key={index}
                    direction="row"
                    alignItems="center"
                    spacing={1}
                  >
                    <Description
                      fontSize="small"
                      sx={{ color: teal }}
                    />

                    <Typography fontSize={13} flex={1}>
                      {doc}
                    </Typography>

                    <Chip
                      label="Uploaded"
                      size="small"
                      color="success"
                      variant="outlined"
                      sx={{ fontSize: 10 }}
                    />
                  </Stack>
                ))}
              </Stack>
            ) : (
              <Typography fontSize={13} color="text.secondary">
                No documents uploaded.
              </Typography>
            )}
          </SectionCard> */}

          {/* RESUME */}
          <SectionCard title="Resume" icon={<Description />}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Avatar
                sx={{
                  bgcolor: "#E8F3F3",
                  color: teal,
                  width: 42,
                  height: 42,
                }}
              >
                <Description />
              </Avatar>

              <Box minWidth={0}>
                <Typography fontSize={13} fontWeight={600}>
                  {studentData.resumeFileId
                    ? "Resume Uploaded"
                    : "Resume Not Uploaded"}
                </Typography>

                <Typography fontSize={11} color="text.secondary">
                  {studentData.resumeFileId
                    ? "Available in your profile"
                    : "Upload your resume"}
                </Typography>
              </Box>
            </Stack>
          </SectionCard>
        </Stack>
      </Box>
    </Box>
  );
}
