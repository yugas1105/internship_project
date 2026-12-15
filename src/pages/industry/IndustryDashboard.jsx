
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
  BusinessOutlined,
  VerifiedUserOutlined,
  DescriptionOutlined,
  ApiOutlined,
  EmailOutlined,
  LanguageOutlined,
  LocationOnOutlined,
  ArrowForwardIos,
  PersonOutline,
  CheckCircleOutlined,
  AccessTimeOutlined,
  EditOutlined,
  UploadFileOutlined,
} from "@mui/icons-material";

const IndustryDashboard = () => {
  const company = {
    name: "ABC Technologies Pvt. Ltd.",
    email: "contact@abctech.com",
    website: "www.abctech.com",
    address: "Pune, Maharashtra, India",
    contactPerson: "John Doe",
    tags: ["IT & Software", "Technology", "Development"],
  };

  const stats = [
    {
      title: "Profile Completion",
      value: "85%",
      subtitle: "Company profile",
      icon: <BusinessOutlined />,
      progress: 85,
    },
    {
      title: "Verification",
      value: "Pending",
      subtitle: "Awaiting approval",
      icon: <VerifiedUserOutlined />,
    },
    {
      title: "Documents",
      value: "03",
      subtitle: "Uploaded documents",
      icon: <DescriptionOutlined />,
    },
    {
      title: "API Integration",
      value: "Active",
      subtitle: "Integration status",
      icon: <ApiOutlined />,
    },
  ];

  const actions = [
    {
      title: "Company Profile",
      subtitle: "Update company details",
      icon: <BusinessOutlined />,
    },
    {
      title: "Verification Documents",
      subtitle: "Upload required documents",
      icon: <UploadFileOutlined />,
    },
    {
      title: "API Integration",
      subtitle: "Manage API credentials",
      icon: <ApiOutlined />,
    },
  ];

  const activities = [
    {
      title: "GST Certificate Uploaded",
      description: "Verification document submitted",
      date: "Today, 10:30 AM",
    },
    {
      title: "Company Profile Updated",
      description: "Company information modified",
      date: "Yesterday, 04:15 PM",
    },
    {
      title: "Verification Requested",
      description: "Request submitted for approval",
      date: "15 Nov 2026",
    },
  ];

  const verification = [
    { title: "Company Registration", completed: true },
    { title: "Document Submission", completed: true },
    { title: "Admin Verification", completed: false },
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
    border: `1px solid ${colors.border}`,
    borderRadius: 2,
    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.03)",
    bgcolor: colors.white,
    height: "100%",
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
      {/* HEADER */}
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
            Dashboard Overview
          </Typography>

          <Typography fontSize={12} color={colors.muted} mt={0.5}>
            Welcome back! Here's your company account overview.
          </Typography>
        </Box>

        <Chip
          label="Industry Account"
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
                  fontSize: {
                    xs: item.value === "Pending" ? 20 : 25,
                    sm: item.value === "Pending" ? 22 : 27,
                  },
                  fontWeight: 750,
                  color: colors.primary,
                  mt: 1.5,
                  lineHeight: 1.2,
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
          {/* COMPANY INFORMATION */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box mb={2}>
                <Typography sx={headingSx}>
                  Company Information
                </Typography>
                <Typography sx={labelSx} mt={0.4}>
                  Your registered company details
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
                  <BusinessOutlined fontSize="medium" />
                </Avatar>

                <Box flex={1} minWidth={0}>
                  <Typography
                    fontSize={14}
                    fontWeight={700}
                    color={colors.primary}
                  >
                    {company.name}
                  </Typography>

                  <Typography fontSize={11} color={colors.muted} mt={0.3}>
                    Industry / Organization
                  </Typography>
                </Box>

                <Chip
                  label="Pending"
                  size="small"
                  variant="outlined"
                  sx={{
                    color: "#956B32",
                    borderColor: "#D9C39F",
                    bgcolor: "#FBF8F1",
                    fontWeight: 600,
                    fontSize: 10,
                  }}
                />
              </Box>

              <Divider sx={{ borderColor: colors.border }} />

              <Grid container spacing={2} sx={{ py: 2 }}>
                {[
                  {
                    label: "Contact Email",
                    value: company.email,
                    icon: <EmailOutlined />,
                  },
                  {
                    label: "Website",
                    value: company.website,
                    icon: <LanguageOutlined />,
                  },
                  {
                    label: "Contact Person",
                    value: company.contactPerson,
                    icon: <PersonOutline />,
                  },
                  {
                    label: "Location",
                    value: company.address,
                    icon: <LocationOnOutlined />,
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

              <Divider sx={{ borderColor: colors.border }} />

              <Box pt={2}>
                <Typography
                  fontSize={12}
                  fontWeight={700}
                  color={colors.primary}
                  mb={1}
                >
                  Industry Categories
                </Typography>

                <Stack direction="row" gap={0.8} flexWrap="wrap">
                  {company.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        bgcolor: "#EEF3F6",
                        color: "#415A6B",
                        fontSize: 10,
                        fontWeight: 600,
                        borderRadius: 1,
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </CardContent>
          </Card>

          {/* RECENT ACTIVITIES */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box mb={1.5}>
                <Typography sx={headingSx}>
                  Recent Activities
                </Typography>
                <Typography sx={labelSx} mt={0.4}>
                  Latest updates from your account
                </Typography>
              </Box>

              <Stack divider={<Divider sx={{ borderColor: colors.border }} />}>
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
                      <Typography fontSize={11} color={colors.muted} mt={0.3}>
                        {item.description}
                      </Typography>
                    </Box>

                    <Typography
                      fontSize={10}
                      color={colors.muted}
                      textAlign="right"
                      sx={{ flexShrink: 0 }}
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
                Manage your company account
              </Typography>

              <Stack
                divider={<Divider sx={{ borderColor: colors.border }} />}
              >
                {actions.map((item) => (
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
                      <Typography fontSize={10} color={colors.muted} mt={0.3}>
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

          {/* VERIFICATION */}
          <Card sx={cardSx}>
            <CardContent sx={{ p: 2.5 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                mb={1}
              >
                <Typography sx={headingSx}>
                  Verification Status
                </Typography>

                <Chip
                  label="In Review"
                  size="small"
                  sx={{
                    bgcolor: "#FBF8F1",
                    color: "#956B32",
                    fontWeight: 600,
                    fontSize: 10,
                    borderRadius: 1,
                  }}
                />
              </Box>

              <Typography sx={labelSx} mb={2}>
                Track your verification process
              </Typography>

              <Stack spacing={2}>
                {verification.map((item) => (
                  <Box
                    key={item.title}
                    display="flex"
                    alignItems="center"
                    gap={1.2}
                  >
                    {item.completed ? (
                      <CheckCircleOutlined
                        sx={{ color: colors.secondary, fontSize: 18 }}
                      />
                    ) : (
                      <AccessTimeOutlined
                        sx={{ color: "#A18458", fontSize: 18 }}
                      />
                    )}

                    <Typography
                      fontSize={11}
                      fontWeight={600}
                      color={colors.text}
                      flex={1}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      fontSize={10}
                      color={colors.muted}
                      fontWeight={600}
                    >
                      {item.completed ? "Submitted" : "Pending"}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          {/* ACCOUNT SUMMARY */}
          <Card
            sx={{
              ...cardSx,
              bgcolor: "#173B50",
              borderColor: "#173B50",
              color: "#fff",
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Typography fontSize={13} fontWeight={700}>
                Account Summary
              </Typography>

              <Typography
                fontSize={11}
                sx={{ color: "#D1DDE4", mt: 0.7, lineHeight: 1.7 }}
              >
                Your company profile is registered. Complete the pending
                verification process to access all available features.
              </Typography>

              <Divider
                sx={{
                  borderColor: "rgba(255,255,255,0.18)",
                  my: 1.5,
                }}
              />

              <Box display="flex" justifyContent="space-between">
                <Typography fontSize={11} color="#D1DDE4">
                  Account Type
                </Typography>
                <Typography fontSize={11} fontWeight={600}>
                  Industry
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
};

export default IndustryDashboard;
