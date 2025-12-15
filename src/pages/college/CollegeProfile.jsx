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
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Landscape detail row: label on left, value on right
const LandscapeDetail = ({ label, value }) => (
  <Stack
    direction={{ xs: "column", sm: "row" }}
    spacing={0.5}
    sx={{
      py: 1,
      borderBottom: "1px solid rgba(148,163,184,0.35)",
    }}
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
      {value !== undefined && value !== null && value !== "" ? value : "—"}
    </Typography>
  </Stack>
);

const CollegeProfile = () => {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profile = userData?.profileKey || {};
  const displayName = profile.name || userData?.name || "College";
  const role = userData?.role || "college";

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const approved = profile?.approved;

  // TODO: your real logout logic here
  const handleLogout = () => {
    console.log("Logout clicked");
    // dispatch(logout());
    // navigate("/login");
  };

  // Navigate to edit page (change route if you use different one)
  const handleEditProfile = () => {
    navigate("/college/profile/edit");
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
          spacing={2}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              sx={{
                width: 70,
                height: 70,
                bgcolor: "#111827",
                fontWeight: 700,
                fontSize: 28,
                fontFamily: "Poppins, sans-serif",
              }}
            >
              {initials}
            </Avatar>

            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  fontFamily: "Poppins, sans-serif",
                  color: "text.primary",
                  letterSpacing: 0.4,
                }}
              >
                {displayName}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                College Profile
              </Typography>
              {/* Only show Approved badge if true (no boolean text) */}
              {approved === true && (
                <Chip
                  size="small"
                  label="Approved"
                  sx={{
                    fontFamily: "Poppins, sans-serif",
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

          {/* Edit button in header */}
          <Button
            variant="outlined"
            sx={{
              fontFamily: "Poppins, sans-serif",
              textTransform: "none",
              borderRadius: 999,
              px: 3,
              py: 0.6,
              fontWeight: 600,
              fontSize: "14px",
            }}
            onClick={handleEditProfile}
          >
            Edit College Profile
          </Button>
        </Stack>

        <Divider sx={{ mb: 2.5, borderColor: "rgba(148,163,184,0.4)" }} />

        {/* College Information - Landscape rows */}
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontFamily: "Poppins, sans-serif",
          }}
        >
          College Information
        </Typography>

        <Box
          sx={{
            borderRadius: 2,
            border: "1px solid rgba(148,163,184,0.5)",
            overflow: "hidden",
            mb: 3,
          }}
        >
          <LandscapeDetail label="Name" value={profile.name}  />
          <LandscapeDetail label="College Code" value={profile.code} />
          <LandscapeDetail label="Address" value={profile.address} />
          <LandscapeDetail label="District" value={profile.district} />
          <LandscapeDetail label="State" value={profile.state} />
        </Box>

        {/* Contact Details - Landscape */}
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Contact Details
        </Typography>

        <Box
          sx={{
            borderRadius: 2,
            border: "1px solid rgba(148,163,184,0.5)",
            overflow: "hidden",
            mb: 3,
          }}
        >
          <LandscapeDetail
            label="Email"
            value={profile.contactEmail || userData?.email}
          />
          <LandscapeDetail label="Mobile No" value={profile.contactPhone} />
          <LandscapeDetail
            label="Faculty Contact (User ID)"
            value={profile.facultyContacts}
          />
        </Box>

        {/* MoU Documents - Landscape */}
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontFamily: "Poppins, sans-serif",
          }}
        >
          MoU Document Details
        </Typography>

        <Box
          sx={{
            borderRadius: 2,
            border: "1px solid rgba(148,163,184,0.5)",
            overflow: "hidden",
            mb: 3,
          }}
        >
          {profile?.mouDocs?.length ? (
            profile.mouDocs.map((doc, i) => (
              <Box key={i}>
                <LandscapeDetail label="MoU File ID" value={doc.fileId} />
                {doc.uploadedBy && (
                  <LandscapeDetail label="Uploaded By" value={doc.uploadedBy} />
                )}
                {doc.date && (
                  <LandscapeDetail
                    label="Upload Date"
                    value={new Date(doc.date).toLocaleDateString()}
                  />
                )}
                {i !== profile.mouDocs.length - 1 && (
                  <Divider sx={{ borderColor: "rgba(148,163,184,0.35)" }} />
                )}
              </Box>
            ))
          ) : (
            <LandscapeDetail label="MoU Documents" value="Not Provided" />
          )}
        </Box>

        {/* Metadata */}
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontFamily: "Poppins, sans-serif",
          }}
        >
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
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: "Poppins, monospace",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {profile.metadata
              ? typeof profile.metadata === "object"
                ? JSON.stringify(profile.metadata, null, 2)
                : profile.metadata
              : "No metadata provided"}
          </Typography>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 3.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Logged in as <b>{role?.toUpperCase?.()}</b>
          </Typography>

          <Button
            variant="contained"
            color="error"
            sx={{
              fontFamily: "Poppins, sans-serif",
              px: 4,
              py: 0.8,
              fontWeight: 600,
              fontSize: "14px",
              textTransform: "none",
              borderRadius: 999,
              boxShadow: "0 10px 25px rgba(239,68,68,0.35)",
            }}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default CollegeProfile;
