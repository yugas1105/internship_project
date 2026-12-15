
import React from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
  Stack,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateInternshipPostingStatus } from "../../../../apiCalls/InternshipApi";
import { useAlert } from "../../../../components/CustomAlert";

// Format date
const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Available status changes
const statusOptions = {
  draft: ["published", "closed"],
  published: ["draft", "closed"],
  closed: ["draft", "published"],
};

// Individual posting card
const PostingCard = ({ posting }) => {
  const queryClient = useQueryClient();
  const { showAlert } = useAlert();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const { mutate, isPending } = useMutation({
    mutationFn: updateInternshipPostingStatus,

    onSuccess: (response) => {
      showAlert(
        response?.message || "Status updated successfully",
        "success"
      );

      queryClient.invalidateQueries({
        queryKey: ["internship-postings"],
      });
    },

    onError: (error) => {
      console.error("Status update error:", error?.response?.data || error);

      showAlert(
        error?.response?.data?.message || "Failed to update status",
        "error"
      );
    },
  });

  const handleStatusChange = (newStatus) => {
    setAnchorEl(null);

    mutate({
      internshipPostingId: posting._id,
      status: newStatus,
    });
  };

  const options = statusOptions[posting.status] || [];

  const statusColor =
    posting.status === "published"
      ? "success"
      : posting.status === "draft"
        ? "warning"
        : "default";

  return (
    <Card
      variant="outlined"
      sx={{
        width: "100%",
        minWidth: 0,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        borderRadius: 2,
        borderColor: "#E5EAF0",
        overflow: "hidden",
        transition: "box-shadow 0.2s ease",
        "&:hover": {
          boxShadow: "0 4px 14px rgba(0,0,0,0.07)",
        },
      }}
    >
      <CardContent
        sx={{
          p: 2,
          "&:last-child": { pb: 2 },
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          minWidth: 0,
        }}
      >
        {/* Title and Status */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={1}
          mb={1.5}
        >
          <Typography
            variant="h6"
            fontWeight={600}
            sx={{
              color: "#0B1F3A",
              fontSize: "1rem",
              lineHeight: 1.4,
              minWidth: 0,
              overflowWrap: "anywhere",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {posting.title}
          </Typography>

          <Chip
            label={posting.status}
            size="small"
            color={statusColor}
            sx={{
              textTransform: "capitalize",
              flexShrink: 0,
              fontSize: "0.7rem",
            }}
          />
        </Stack>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            minHeight: "40px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            overflowWrap: "anywhere",
          }}
        >
          {posting.description || "No description available."}
        </Typography>

        {/* Posting Details */}
        <Stack spacing={1}>
          <Typography variant="body2">
            <strong>Location:</strong>{" "}
            {posting.remote
              ? "Remote"
              : posting.location || "Not specified"}
          </Typography>

          <Typography variant="body2">
            <strong>Slots:</strong> {posting.slots ?? 0}
          </Typography>

          <Typography variant="body2">
            <strong>Duration:</strong>{" "}
            {posting.durationWeeks
              ? `${posting.durationWeeks} weeks`
              : "Not specified"}
          </Typography>

          <Typography variant="body2">
            <strong>Stipend:</strong>{" "}
            {posting.stipend?.amount != null
              ? `₹${posting.stipend.amount} ${
                  posting.stipend.currency || "INR"
                }`
              : "Unpaid / Not specified"}
          </Typography>

          <Typography variant="body2">
            <strong>Start Date:</strong>{" "}
            {formatDate(posting.startDate)}
          </Typography>

          <Typography variant="body2">
            <strong>Application Deadline:</strong>{" "}
            {formatDate(posting.applicationDeadline)}
          </Typography>
        </Stack>

        {/* Change Status Button */}
        <Box
          sx={{
            mt: "auto",
            pt: 2,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="outlined"
            size="small"
            disabled={isPending || options.length === 0}
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              width: "130px",
              minWidth: "130px",
              flexShrink: 0,
              py: 0.5,
              fontSize: "0.75rem",
              whiteSpace: "nowrap",
              textTransform: "none",
              borderRadius: 1.5,
              borderColor: "#168C8C",
              color: "#168C8C",
              "&:hover": {
                borderColor: "#0B1F3A",
                backgroundColor: "rgba(22,140,140,0.06)",
              },
            }}
          >
            {isPending ? "Updating..." : "Change Status"}
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={() => setAnchorEl(null)}
          >
            {options.map((option) => (
              <MenuItem
                key={option}
                onClick={() => handleStatusChange(option)}
                disabled={isPending}
                sx={{ textTransform: "capitalize" }}
              >
                {option}
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </CardContent>
    </Card>
  );
};

// Main Posting List
export default function PostingList({ postings = [], status = "Postings" }) {
  if (!postings.length) {
    return (
      <Box sx={{ py: 5, textAlign: "center" }}>
        <Typography color="text.secondary">
          No {status.toLowerCase()} postings found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(1, minmax(0, 1fr))",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: 2,
        width: "100%",
        alignItems: "stretch",
      }}
    >
      {postings.map((posting) => (
        <PostingCard key={posting._id} posting={posting} />
      ))}
    </Box>
  );
}
