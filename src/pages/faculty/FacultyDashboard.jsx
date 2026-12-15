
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

import {
  PersonOutline,
  VerifiedUserOutlined,
  EmailOutlined,
  PhoneOutlined,
  SecurityOutlined,
  SchoolOutlined,
  AccessTimeOutlined,
  CheckCircleOutlined,
  ArrowForwardIos,
  ShieldOutlined,
  CalendarTodayOutlined,
  ManageAccountsOutlined,
  LockOutlined,
} from "@mui/icons-material";

const FacultyDashboard = () => {
  const faculty = {
    name: "Dr. Rahul Sharma",
    email: "rahul.sharma@college.edu.in",
    phone: "+91 9876543210",
    role: "Faculty",
    verified: true,
    profileImage: "",
    twoFA: {
      enabled: true,
      method: "email",
    },
    college: "ABC Engineering College",
    joinedAt: "15 November 2026",
  };

  const stats = [
    {
      title: "Profile Completion",
      value: "90%",
      subtitle: "Personal information",
      icon: <PersonOutline />,
      progress: 90,
    },
    {
      title: "Account Verification",
      value: faculty.verified ? "Verified" : "Pending",
      subtitle: "Identity verification",
      icon: <VerifiedUserOutlined />,
    },
    {
      title: "Account Security",
      value: faculty.twoFA.enabled ? "Secured" : "Basic",
      subtitle: "Two-factor authentication",
      icon: <SecurityOutlined />,
    },
    {
      title: "Account Status",
      value: "Active",
      subtitle: "Faculty account",
      icon: <SchoolOutlined />,
    },
  ];

  const quickActions = [
    {
      title: "My Profile",
      subtitle: "View and update personal details",
      icon: <ManageAccountsOutlined />,
    },
    {
      title: "Account Verification",
      subtitle: "Check identity verification status",
      icon: <VerifiedUserOutlined />,
    },
    {
      title: "Security Settings",
      subtitle: "Manage password and two-factor authentication",
      icon: <LockOutlined />,
    },
  ];

  const activities = [
    {
      title: "Account Created",
      description: "Faculty account registered on platform",
      date: "15 Nov 2026",
    },
    {
      title: "Email Verification",
      description: "Email address verified successfully",
      date: "15 Nov 2026",
    },
    {
      title: "Security Settings",
      description: "Two-factor authentication enabled",
      date: "16 Nov 2026",
    },
  ];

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
      {/* PAGE HEADER */}
      {/* <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2.5}
      >
        <Box>
          <Typography
            sx={{
              fontSize: { xs: 20, md: 23 },
              fontWeight: 750,
              color: colors.primary,
              letterSpacing: "-0.5px",
            }}
          >
            Faculty Dashboard
          </Typography>

          <Typography fontSize={12} color={colors.muted} mt={0.5}>
            Welcome back! Here's your faculty account overview.
          </Typography>
        </Box>

        <Chip
          label="Faculty Account"
          size="small"
          sx={{
            display: { xs: "none", sm: "flex" },
            bgcolor: "#E8F0F2",
            color: colors.primary,
            fontWeight: 600,
            borderRadius: 1,
          }}
        />
      </Box> */}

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
                  fontSize: item.value.length > 7 ? 19 : 26,
                  fontWeight: 750,
                  color: colors.primary,
                  mt: 1.5,
                  lineHeight: 1.2,
                }}
              >
                {item.value}
              </Typography>

              <Typography fontSize={11} color={colors.muted} mt={0.6}>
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
          {/* FACULTY INFORMATION */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box mb={2}>
                <Typography sx={headingSx}>
                  Faculty Information
                </Typography>

                <Typography sx={labelSx} mt={0.4}>
                  Your registered faculty details
                </Typography>
              </Box>

              <Box
                display="flex"
                alignItems="center"
                gap={1.5}
                mb={2}
              >
                <Avatar
                  src={faculty.profileImage || undefined}
                  variant="rounded"
                  sx={{
                    width: 52,
                    height: 52,
                    bgcolor: "#EAF1F4",
                    color: colors.primary,
                    borderRadius: 1.5,
                  }}
                >
                  {!faculty.profileImage && <PersonOutline />}
                </Avatar>

                <Box flex={1} minWidth={0}>
                  <Typography
                    fontSize={14}
                    fontWeight={700}
                    color={colors.primary}
                  >
                    {faculty.name}
                  </Typography>

                  <Typography fontSize={11} color={colors.muted} mt={0.3}>
                    {faculty.role}
                  </Typography>
                </Box>

                <Chip
                  label="Active"
                  size="small"
                  sx={{
                    bgcolor: "#EAF3F0",
                    color: "#387C83",
                    fontWeight: 600,
                    fontSize: 10,
                  }}
                />
              </Box>

              <Divider sx={{ borderColor: colors.border }} />

              <Grid container spacing={2} sx={{ py: 2 }}>
                {[
                  {
                    label: "Email Address",
                    value: faculty.email,
                    icon: <EmailOutlined />,
                  },
                  {
                    label: "Phone Number",
                    value: faculty.phone || "Not provided",
                    icon: <PhoneOutlined />,
                  },
                  {
                    label: "Role",
                    value: faculty.role,
                    icon: <PersonOutline />,
                  },
                  {
                    label: "College",
                    value: faculty.college,
                    icon: <SchoolOutlined />,
                  },
                  {
                    label: "Joined Date",
                    value: faculty.joinedAt,
                    icon: <CalendarTodayOutlined />,
                  },
                  {
                    label: "Account Verification",
                    value: faculty.verified ? "Verified" : "Pending",
                    icon: <VerifiedUserOutlined />,
                  },
                ].map((item) => (
                  <Grid item xs={12} sm={6} key={item.label}>
                    <Box display="flex" gap={1.2} alignItems="flex-start">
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
                          {item.value}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          {/* RECENT ACTIVITIES */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={headingSx}>
                Recent Activities
              </Typography>

              <Typography sx={labelSx} mt={0.4} mb={1.5}>
                Latest updates from your faculty account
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
          {/* QUICK ACTIONS */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={headingSx}>
                Quick Actions
              </Typography>

              <Typography sx={labelSx} mt={0.4} mb={1.5}>
                Manage your faculty account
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

          {/* ACCOUNT VERIFICATION */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Typography sx={headingSx}>
                  Identity Verification
                </Typography>

                <Chip
                  label={faculty.verified ? "Verified" : "Pending"}
                  size="small"
                  sx={{
                    bgcolor: faculty.verified ? "#EAF3F0" : "#FBF8F1",
                    color: faculty.verified ? "#387C83" : "#956B32",
                    fontWeight: 600,
                    fontSize: 10,
                  }}
                />
              </Box>

              <Typography sx={labelSx} mb={2}>
                Your identity verification status
              </Typography>

              <Box display="flex" alignItems="center" gap={1.2}>
                {faculty.verified ? (
                  <CheckCircleOutlined
                    sx={{ color: colors.secondary, fontSize: 21 }}
                  />
                ) : (
                  <AccessTimeOutlined
                    sx={{ color: "#A18458", fontSize: 21 }}
                  />
                )}

                <Box flex={1}>
                  <Typography fontSize={12} fontWeight={650}>
                    {faculty.verified
                      ? "Identity Verified"
                      : "Verification Pending"}
                  </Typography>

                  <Typography fontSize={10} color={colors.muted} mt={0.3}>
                    {faculty.verified
                      ? "Your identity has been verified."
                      : "Your identity is awaiting verification."}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* SECURITY */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={headingSx}>
                Account Security
              </Typography>

              <Typography sx={labelSx} mt={0.4} mb={2}>
                Security and authentication settings
              </Typography>

              <Box display="flex" alignItems="center" gap={1.5}>
                <Avatar
                  variant="rounded"
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: "#EAF1F4",
                    color: colors.primary,
                    borderRadius: 1.5,
                  }}
                >
                  <ShieldOutlined />
                </Avatar>

                <Box flex={1}>
                  <Typography fontSize={12} fontWeight={650}>
                    Two-Factor Authentication
                  </Typography>

                  <Typography fontSize={10} color={colors.muted} mt={0.3}>
                    {faculty.twoFA.enabled
                      ? `Enabled via ${faculty.twoFA.method}`
                      : "Not enabled"}
                  </Typography>
                </Box>

                <Chip
                  label={faculty.twoFA.enabled ? "Enabled" : "Disabled"}
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: colors.border,
                    color: colors.secondary,
                    fontSize: 10,
                  }}
                />
              </Box>
            </CardContent>
          </Card>

          {/* ACCOUNT SUMMARY */}
          <Card
            sx={{
              ...cardSx,
              bgcolor: colors.primary,
              borderColor: colors.primary,
              color: "#fff",
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Typography fontSize={13} fontWeight={700}>
                Faculty Account Summary
              </Typography>

              <Typography
                fontSize={11}
                sx={{
                  color: "#D1DDE4",
                  mt: 0.7,
                  lineHeight: 1.7,
                }}
              >
                Your faculty account is registered on the Prashikshan
                platform. Keep your profile and security information
                updated.
              </Typography>

              <Divider
                sx={{
                  borderColor: "rgba(255,255,255,0.18)",
                  my: 1.5,
                }}
              />

              <Box display="flex" justifyContent="space-between">
                <Typography fontSize={11} color="#D1DDE4">
                  Account Role
                </Typography>

                <Typography fontSize={11} fontWeight={600}>
                  Faculty
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
};

export default FacultyDashboard;
