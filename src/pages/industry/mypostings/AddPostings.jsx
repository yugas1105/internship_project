import React, { useState } from "react";
import { Box, TextField, Button, MenuItem, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createInternshipPostings } from "../../../apiCalls/InternshipApi";
import { useSelector } from "react-redux";
import { useAlert } from "../../../components/CustomAlert";
import { useQueryClient } from "@tanstack/react-query";

const AddPostings = () => {
  const userData = useSelector((state) => state.user?.userData);
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  // Use the actual Industry document ID here.
  // If profileKey contains the Industry document, use profileKey._id.
  const companyId = userData?.profileKey?._id || userData?._id;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    remote: false,
    slots: 1,
    durationWeeks: "",
    startDate: "",
    endDate: "",
    stipend: "",
    applicationDeadline: "",
    status: "draft",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: createInternshipPostings,
    onSuccess: (response) => {
      showAlert(response?.message || "Internship Posted Successfully", "success");

      queryClient.invalidateQueries({
        queryKey: ["internship-postings"],
      });
      
      setFormData({
        title: "",
        description: "",
        location: "",
        remote: false,
        slots: 1,
        durationWeeks: "",
        startDate: "",
        endDate: "",
        stipend: "",
        applicationDeadline: "",
        status: "draft",
      });
    },
    onError: (error) => {
      console.error("Posting Error:", error?.response?.data || error);

      showAlert(
        error?.response?.data?.message || "Something went wrong",
        "error",
      );
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "remote" ? value === "true" : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!companyId) {
      showAlert("Company ID not found", "error");
      return;
    }

    const payload = {
      companyId,

      title: formData.title,
      description: formData.description,
      location: formData.remote ? "Remote" : formData.location,
      remote: formData.remote,

      slots: Number(formData.slots),
      durationWeeks: Number(formData.durationWeeks),

      startDate: formData.startDate,
      endDate: formData.endDate,

      stipend: {
        amount: Number(formData.stipend || 0),
        currency: "INR",
      },

      applicationDeadline: formData.applicationDeadline,

      workflow: {
        requireFacultyApproval: false,
        interviewRequired: true,
      },

      status: formData.status,
      tags: [],
      additionalDocsRequired: [],
    };

    console.log("Internship Posting Payload:", payload);

    mutate(payload);
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 0 }}>
      <Typography variant="h6" mb={2} sx={{ textAlign: "center" }}>
        Add Internship Posting
      </Typography>

      <Box onSubmit={handleSubmit} component="form">
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={formData.title}
          sx={{ mb: 2 }}
          onChange={handleChange}
          required
        />

        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            disabled={formData.remote}
          />

          <TextField
            select
            fullWidth
            label="Mode"
            name="remote"
            value={String(formData.remote)}
            onChange={handleChange}
          >
            <MenuItem value="false">On-site</MenuItem>
            <MenuItem value="true">Remote</MenuItem>
          </TextField>
        </Box>

        <TextField
          fullWidth
          label="Description"
          name="description"
          value={formData.description}
          multiline
          rows={3}
          sx={{ mb: 2 }}
          onChange={handleChange}
          required
        />

        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Slots"
            name="slots"
            type="number"
            value={formData.slots}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Duration (Weeks)"
            name="durationWeeks"
            type="number"
            value={formData.durationWeeks}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Stipend"
            name="stipend"
            type="number"
            value={formData.stipend}
            onChange={handleChange}
          />
        </Box>

        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Start Date"
            name="startDate"
            type="date"
            value={formData.startDate}
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="End Date"
            name="endDate"
            type="date"
            value={formData.endDate}
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Deadline"
            name="applicationDeadline"
            type="date"
            value={formData.applicationDeadline}
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
          />
        </Box>

        <Box textAlign="center">
          <Button variant="contained" type="submit" disabled={isPending}>
            {isPending ? "Submitting..." : "Submit"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AddPostings;
