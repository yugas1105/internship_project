import React from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Avatar,
  Divider,
  Stack,
  Chip,
} from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Landscape detail row
const LandscapeDetail = ({ label, value }) => (
  <Stack
    direction={{ xs: "column", sm: "row" }}
    spacing={0.5}
    sx={{ py: 1, borderBottom: "1px solid rgba(148,163,184,0.35)" }}
  >
    <Typography
      variant="caption"
      color="text.secondary"
      sx={{
        fontFamily: "Poppins, sans-serif",
        textTransform: "uppercase",
        letterSpacing: 1,
        minWidth: { xs: "100%", sm: 170 },
      }}
    >
      {label}
    </Typography>
    <Typography
      variant="body1"
      sx={{
        fontFamily: "Poppins, sans-serif",
        color: "text.primary",
        fontWeight: 600,
        wordBreak: "break-word",
      }}
    >
      {value || "—"}
    </Typography>
  </Stack>
);

const IndustryProfile = () => {
  const { userData } = useSelector((state) => state.user);
  const profile = userData?.profileKey || {};
  const navigate = useNavigate();

  const displayName = profile.name || userData?.name || "Industry";

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const tags = profile?.tags || [];
  const verificationDocs = profile?.verificationDocs || [];
  const moUs = profile?.moUs || [];

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleEditProfile = () => {
    navigate("/industry/profile/edit");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor:
          "linear-gradient(135deg, #e0f2fe 0%, #e5e7eb 50%, #fef9c3 100%)",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: { xs: "100%", sm: 700, md: 820 },
          borderRadius: 4,
          p: 3.5,
          backdropFilter: "blur(16px)",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.96), rgba(248,250,252,0.96))",
          boxShadow: "0 18px 45px rgba(15,23,42,0.25)",
        }}
      >
        {/* Header */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 3 }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              sx={{
                width: 70,
                height: 70,
                bgcolor: "#111827",
                fontSize: 28,
                fontWeight: 700,
                fontFamily: "Poppins",
              }}
            >
              {initials}
            </Avatar>

            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  fontFamily: "Poppins",
                  color: "text.primary",
                }}
              >
                {displayName}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontFamily: "Poppins",
                }}
              >
                Industry Profile
              </Typography>

              {/* ✔ Only show Verified Chip if true (not boolean field) */}
              {profile.verified === true && (
                <Chip
                  size="small"
                  label="Verified"
                  sx={{
                    fontSize: "0.7rem",
                    height: 22,
                    bgcolor: "#dcfce7",
                    color: "#166534",
                    mt: 0.8,
                  }}
                />
              )}
            </Box>
          </Stack>

          <Button
            variant="outlined"
            sx={{
              textTransform: "none",
              borderRadius: 999,
              px: 3,
              py: 0.6,
              fontWeight: 600,
              fontSize: "14px",
              fontFamily: "Poppins",
            }}
            onClick={handleEditProfile}
          >
            Edit Profile
          </Button>
        </Stack>

        <Divider sx={{ mb: 2.5 }} />

        {/* Basic Info */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Company Information
        </Typography>
        <Box
          sx={{
            border: "1px solid rgba(148,163,184,0.5)",
            borderRadius: 2,
            mb: 3,
            overflow: "hidden",
          }}
        >
          <LandscapeDetail label="Name" value={profile.name} />
          <LandscapeDetail label="Website" value={profile.website} />
          <LandscapeDetail label="Address" value={profile.address} />
          <LandscapeDetail
            label="Contact Person"
            value={profile.contactPerson}
          />
        </Box>

        {/* API Key */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Security Details
        </Typography>
        <Box
          sx={{
            border: "1px solid rgba(148,163,184,0.5)",
            borderRadius: 2,
            mb: 3,
            overflow: "hidden",
          }}
        >
          <LandscapeDetail label="API Public Key" value={profile.apiPublicKey} />
        </Box>

        {/* Tags */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Tags
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            p: 1.5,
            borderRadius: 2,
            border: "1px solid rgba(148,163,184,0.5)",
            mb: 3,
          }}
        >
          {tags.length ? (
            tags.map((tag, i) => (
              <Chip
                key={i}
                label={tag}
                sx={{ fontFamily: "Poppins", bgcolor: "#e0f2fe" }}
              />
            ))
          ) : (
            <Typography variant="body2">No Tags</Typography>
          )}
        </Box>

        {/* Verification Docs */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Verification Documents
        </Typography>
        <Box
          sx={{
            border: "1px solid rgba(148,163,184,0.5)",
            borderRadius: 2,
            mb: 3,
            overflow: "hidden",
          }}
        >
          {verificationDocs.length ? (
            verificationDocs.map((doc, i) => (
              <LandscapeDetail
                key={i}
                label="File ID"
                value={doc.fileId}
              />
            ))
          ) : (
            <LandscapeDetail label="Documents" value="Not Provided" />
          )}
        </Box>

        {/* Metadata */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Metadata
        </Typography>
        <Box
          sx={{
            p: 1.5,
            borderRadius: 2,
            bgcolor: "#f9fafb",
            border: "1px dashed rgba(148,163,184,0.7)",
            maxHeight: 160,
            overflow: "auto",
            mb: 3,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: "Poppins, monospace",
              whiteSpace: "pre-wrap",
            }}
          >
            {profile.metadata
              ? JSON.stringify(profile.metadata, null, 2)
              : "No metadata provided"}
          </Typography>
        </Box>

        {/* MoUs */}
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          MoU Details
        </Typography>
        <Box
          sx={{
            border: "1px solid rgba(148,163,184,0.5)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          {moUs.length ? (
            moUs.map((m, i) => (
              <LandscapeDetail label="MoU File ID" value={m.fileId} key={i} />
            ))
          ) : (
            <LandscapeDetail label="MoUs" value="Not Provided" />
          )}
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 3.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="caption" sx={{ fontFamily: "Poppins" }}>
            Logged in as <b>{userData?.role?.toUpperCase()}</b>
          </Typography>

          <Button
            variant="contained"
            color="error"
            onClick={handleLogout}
            sx={{
              px: 4,
              py: 0.8,
              fontFamily: "Poppins",
              textTransform: "none",
              borderRadius: 999,
            }}
          >
            Logout
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default IndustryProfile;
