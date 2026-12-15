
import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
  Divider,
  Stack,
  LinearProgress,
} from "@mui/material";

import { useSelector } from "react-redux";

import {
  AccountBalanceOutlined,
  VerifiedUserOutlined,
  GroupsOutlined,
  ConfirmationNumberOutlined,
  EmailOutlined,
  PhoneOutlined,
  LocationOnOutlined,
  MapOutlined,
  ArrowForwardIos,
  CheckCircleOutlined,
  AccessTimeOutlined,
  SchoolOutlined,
  PersonOutline,
} from "@mui/icons-material";

const CollegeDashboard = () => {
  // Logged-in user from Redux
  const { userData } = useSelector((state) => state.user);

  // User details
  const user = userData || {};

  // College profile details
  const college = user.profileKey || {};

  const displayName = college.name || user.name || "College";
  const approved = college.approved === true;

  // Faculty contacts count
  const facultyCount = Array.isArray(college.facultyContacts)
    ? college.facultyContacts.length
    : 0;

  // Profile completion
  const profileFields = [
    college.name,
    college.code,
    college.address,
    college.district,
    college.state,
    college.contactEmail,
    college.contactPhone,
  ];

  const completedFields = profileFields.filter(
    (field) => field && String(field).trim() !== ""
  ).length;

  const profileCompletion = Math.round(
    (completedFields / profileFields.length) * 100
  );

  // Dashboard statistics
  const stats = [
    {
      title: "College Profile",
      value: `${profileCompletion}%`,
      subtitle: "Profile completion",
      icon: <AccountBalanceOutlined />,
      progress: profileCompletion,
    },
    {
      title: "Approval Status",
      value: approved ? "Approved" : "Pending",
      subtitle: "College verification",
      icon: <VerifiedUserOutlined />,
    },
    {
      title: "Faculty Contacts",
      value: String(facultyCount).padStart(2, "0"),
      subtitle: "Registered faculty",
      icon: <GroupsOutlined />,
    },
    {
      title: "College Code",
      value: college.code || "N/A",
      subtitle: "Registration identifier",
      icon: <ConfirmationNumberOutlined />,
    },
  ];

  // Quick actions
  const quickActions = [
    {
      title: "College Profile",
      subtitle: "Update college information",
      icon: <AccountBalanceOutlined />,
    },
    {
      title: "Faculty Management",
      subtitle: "Manage faculty and coordinators",
      icon: <GroupsOutlined />,
    },
    {
      title: "College Information",
      subtitle: "Manage contact and location details",
      icon: <SchoolOutlined />,
    },
  ];

  // College activities
  const activities = [
    {
      title: "College Profile Registered",
      description: "College information added to the platform",
      date: college.createdAt
        ? new Date(college.createdAt).toLocaleDateString("en-IN")
        : "Registration",
    },
    {
      title: "Faculty Contacts",
      description: "Faculty and coordinator information",
      date: `${facultyCount} Contacts`,
    },
    {
      title: "College Approval",
      description: "College approval status",
      date: approved ? "Approved" : "Pending",
    },
  ];

  // Theme colors
  const colors = {
    primary: "#173B50",
    secondary: "#387C83",
    text: "#253746",
    muted: "#718096",
    border: "#E2E8F0",
    background: "#F4F7FA",
    white: "#FFFFFF",
    light: "#EEF3F6",
  };

  const cardSx = {
    height: "100%",
    border: `1px solid ${colors.border}`,
    borderRadius: 2,
    boxShadow: "0 1px 3px rgba(15,23,42,0.03)",
    bgcolor: colors.white,
  };

  const headingSx = {
    fontSize: 15,
    fontWeight: 700,
    color: colors.primary,
  };

  const labelSx = {
    fontSize: 11,
    color: colors.muted,
  };

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        bgcolor: colors.background,
        color: colors.text,
      }}
    >
      {/* STATISTICS */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
          },
          gap: 1.8,
          mb: 2,
        }}
      >
        {stats.map((item) => (
          <Card key={item.title} sx={cardSx}>
            <CardContent
              sx={{
                p: 2,
                "&:last-child": { pb: 2 },
              }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                gap={1}
              >
                <Typography
                  fontSize={12}
                  fontWeight={600}
                  color={colors.muted}
                >
                  {item.title}
                </Typography>

                <Box
                  sx={{
                    color: colors.secondary,
                    display: "flex",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </Box>
              </Box>

              <Typography
                sx={{
                  fontSize: {
                    xs: item.value.length > 8 ? 17 : 25,
                    sm: item.value.length > 8 ? 19 : 27,
                  },
                  fontWeight: 750,
                  color: colors.primary,
                  mt: 1.5,
                  lineHeight: 1.2,
                  overflowWrap: "anywhere",
                }}
              >
                {item.value}
              </Typography>

              <Typography
                fontSize={11}
                color={colors.muted}
                mt={0.6}
              >
                {item.subtitle}
              </Typography>

              {item.progress !== undefined && (
                <LinearProgress
                  variant="determinate"
                  value={item.progress}
                  sx={{
                    mt: 1.5,
                    height: 4,
                    borderRadius: 5,
                    bgcolor: colors.light,
                    "& .MuiLinearProgress-bar": {
                      bgcolor: colors.secondary,
                      borderRadius: 5,
                    },
                  }}
                />
              )}
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* MAIN DASHBOARD GRID */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.35fr) minmax(300px, 1fr)",
          },
          gap: 2,
          alignItems: "start",
        }}
      >
        {/* LEFT COLUMN */}
        <Stack spacing={2}>
          {/* COLLEGE INFORMATION */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box mb={2}>
                <Typography sx={headingSx}>
                  College Information
                </Typography>

                <Typography sx={labelSx} mt={0.4}>
                  Your registered college details
                </Typography>
              </Box>

              <Box
                display="flex"
                alignItems="center"
                gap={1.5}
                mb={2}
              >
                <Avatar
                  variant="rounded"
                  sx={{
                    width: 50,
                    height: 50,
                    bgcolor: "#EAF1F4",
                    color: colors.primary,
                    borderRadius: 1.5,
                  }}
                >
                  <AccountBalanceOutlined />
                </Avatar>

                <Box flex={1} minWidth={0}>
                  <Typography
                    fontSize={14}
                    fontWeight={700}
                    color={colors.primary}
                    sx={{ overflowWrap: "anywhere" }}
                  >
                    {displayName}
                  </Typography>

                  <Typography fontSize={11} color={colors.muted} mt={0.3}>
                    College / Educational Institution
                  </Typography>
                </Box>

                <Chip
                  label={approved ? "Approved" : "Pending"}
                  size="small"
                  variant="outlined"
                  sx={{
                    color: approved ? "#387C83" : "#956B32",
                    borderColor: approved ? "#A7C9C3" : "#D9C39F",
                    bgcolor: approved ? "#F0F7F5" : "#FBF8F1",
                    fontWeight: 600,
                    fontSize: 10,
                  }}
                />
              </Box>

              <Divider sx={{ borderColor: colors.border }} />

              {/* COLLEGE DETAILS */}
              <Grid container spacing={2} sx={{ py: 2 }}>
                {[
                  {
                    label: "College Code",
                    value: college.code,
                    icon: <ConfirmationNumberOutlined />,
                  },
                  {
                    label: "Contact Email",
                    value: college.contactEmail || user.email,
                    icon: <EmailOutlined />,
                  },
                  {
                    label: "Contact Phone",
                    value: college.contactPhone || user.phone,
                    icon: <PhoneOutlined />,
                  },
                  {
                    label: "District",
                    value: college.district,
                    icon: <MapOutlined />,
                  },
                  {
                    label: "State",
                    value: college.state,
                    icon: <LocationOnOutlined />,
                  },
                  {
                    label: "Address",
                    value: college.address,
                    icon: <LocationOnOutlined />,
                  },
                ].map((item) => (
                  <Grid item xs={12} sm={6} key={item.label}>
                    <Box
                      display="flex"
                      gap={1.2}
                      alignItems="flex-start"
                    >
                      <Box
                        sx={{
                          color: colors.secondary,
                          display: "flex",
                          mt: 0.2,
                        }}
                      >
                        {item.icon}
                      </Box>

                      <Box minWidth={0}>
                        <Typography sx={labelSx}>
                          {item.label}
                        </Typography>

                        <Typography
                          fontSize={12}
                          fontWeight={600}
                          color={colors.text}
                          mt={0.3}
                          sx={{ overflowWrap: "anywhere" }}
                        >
                          {item.value || "Not provided"}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          {/* COLLEGE ACTIVITIES */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={headingSx}>
                College Activities
              </Typography>

              <Typography sx={labelSx} mt={0.4} mb={1.5}>
                College account information and status
              </Typography>

              <Stack
                divider={<Divider sx={{ borderColor: colors.border }} />}
              >
                {activities.map((item) => (
                  <Box
                    key={item.title}
                    display="flex"
                    alignItems="center"
                    gap={1.5}
                    py={1.3}
                  >
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: colors.secondary,
                        flexShrink: 0,
                      }}
                    />

                    <Box flex={1} minWidth={0}>
                      <Typography
                        fontSize={12}
                        fontWeight={650}
                        color={colors.text}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        fontSize={11}
                        color={colors.muted}
                        mt={0.3}
                      >
                        {item.description}
                      </Typography>
                    </Box>

                    <Typography
                      fontSize={10}
                      color={colors.muted}
                      textAlign="right"
                    >
                      {item.date}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        {/* RIGHT COLUMN */}
        <Stack spacing={2}>
          {/* LOGGED-IN USER DETAILS */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={headingSx}>
                Logged-in User Details
              </Typography>

              <Typography sx={labelSx} mt={0.4} mb={2}>
                Your registered account information
              </Typography>

              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                mb={2}
              >
                <Avatar
                  src={
                    user.profileImage
                      ? `http://localhost:5001/${user.profileImage}`
                      : ""
                  }
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: colors.primary,
                    fontWeight: 700,
                  }}
                >
                  {!user.profileImage &&
                    (user.name || "U")
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .toUpperCase()}
                </Avatar>

                <Box minWidth={0}>
                  <Typography
                    fontSize={13}
                    fontWeight={700}
                    color={colors.primary}
                  >
                    {user.name || "User"}
                  </Typography>

                  <Chip
                    label={(user.role || "college").toUpperCase()}
                    size="small"
                    sx={{
                      mt: 0.5,
                      height: 21,
                      fontSize: 10,
                      fontWeight: 600,
                      bgcolor: "#EAF1F4",
                      color: colors.primary,
                    }}
                  />
                </Box>
              </Stack>

              <Divider sx={{ borderColor: colors.border, mb: 1 }} />

              {[
                {
                  label: "Email",
                  value: user.email,
                  icon: <EmailOutlined />,
                },
                {
                  label: "Mobile",
                  value: user.phone,
                  icon: <PhoneOutlined />,
                },
                {
                  label: "Account Verification",
                  value: user.verified ? "Verified" : "Not Verified",
                  icon: <VerifiedUserOutlined />,
                },
              ].map((item) => (
                <Box
                  key={item.label}
                  display="flex"
                  alignItems="center"
                  gap={1.2}
                  py={1}
                >
                  <Box
                    sx={{
                      color: colors.secondary,
                      display: "flex",
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Box flex={1} minWidth={0}>
                    <Typography sx={labelSx}>
                      {item.label}
                    </Typography>

                    <Typography
                      fontSize={12}
                      fontWeight={600}
                      sx={{ overflowWrap: "anywhere" }}
                    >
                      {item.value || "Not provided"}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>

          {/* QUICK ACTIONS */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={headingSx}>
                Quick Actions
              </Typography>

              <Typography sx={labelSx} mt={0.4} mb={1.5}>
                Manage your college account
              </Typography>

              <Stack
                divider={<Divider sx={{ borderColor: colors.border }} />}
              >
                {quickActions.map((item) => (
                  <Box
                    key={item.title}
                    display="flex"
                    alignItems="center"
                    gap={1.5}
                    py={1.4}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        bgcolor: "#F7FAFC",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        bgcolor: "#EAF1F4",
                        color: colors.primary,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 1.5,
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Box flex={1} minWidth={0}>
                      <Typography
                        fontSize={12}
                        fontWeight={650}
                        color={colors.text}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        fontSize={10}
                        color={colors.muted}
                        mt={0.3}
                      >
                        {item.subtitle}
                      </Typography>
                    </Box>

                    <ArrowForwardIos
                      sx={{ fontSize: 12, color: colors.muted }}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          {/* APPROVAL STATUS */}
          {/* <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                mb={1}
              >
                <Typography sx={headingSx}>
                  College Approval
                </Typography>

                <Chip
                  label={approved ? "Approved" : "In Review"}
                  size="small"
                  sx={{
                    bgcolor: approved ? "#EAF3F0" : "#FBF8F1",
                    color: approved ? "#387C83" : "#956B32",
                    fontWeight: 600,
                    fontSize: 10,
                    borderRadius: 1,
                  }}
                />
              </Box>

              <Typography sx={labelSx} mb={2}>
                Current college registration status
              </Typography>

              <Box
                display="flex"
                alignItems="center"
                gap={1.2}
              >
                {approved ? (
                  <CheckCircleOutlined
                    sx={{ color: colors.secondary, fontSize: 20 }}
                  />
                ) : (
                  <AccessTimeOutlined
                    sx={{ color: "#A18458", fontSize: 20 }}
                  />
                )}

                <Box flex={1}>
                  <Typography fontSize={12} fontWeight={650}>
                    {approved ? "College Approved" : "Approval Awaited"}
                  </Typography>

                  <Typography fontSize={10} color={colors.muted} mt={0.3}>
                    {approved
                      ? "Your college registration is approved."
                      : "Your college is awaiting administrator approval."}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card> */}

         
        </Stack>
      </Box>
    </Box>
  );
};

export default CollegeDashboard;
