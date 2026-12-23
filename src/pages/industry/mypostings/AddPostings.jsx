import React, { useState } from "react";
import { Box, TextField, Button, MenuItem, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { createInternshipPostings } from "../../../apiCalls/InternshipApi";
import { useSelector } from "react-redux";
import { useAlert } from "../../../components/CustomAlert";

const AddPostings = () => {
  const { userData } = useSelector((state) => state.user);
  const { showAlert } = useAlert();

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
    onSuccess: () => showAlert("Internship Posted", "success"),
    onError: () => showAlert("Something is missing", "error"),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "remote" ? value === "true" : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,

      //  REQUIRED
      company: userData?._id, // replace with real id

      //  Fix stipend structure
      stipend: {
        amount: Number(formData.stipend),
        currency: "INR",
      },

      //  Convert numbers
      slots: Number(formData.slots),
      durationWeeks: Number(formData.durationWeeks),

      //  Convert dates
      startDate: formData.startDate,
      endDate: formData.endDate,
      applicationDeadline: formData.applicationDeadline,

      //  Optional defaults
      workflow: {
        requireFacultyApproval: false,
        interviewRequired: true,
      },

      tags: [],
    };

    mutate(payload);
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 0 }}>
      <Typography variant="h6" mb={2} sx={{ textAlign: "center" }}>
        Add Internship Posting
      </Typography>

      <Box onSubmit={handleSubmit} component={"form"}>
        {/* Title */}
        <TextField
          fullWidth
          label="Title"
          name="title"
          sx={{ mb: 2 }}
          onChange={handleChange}
        />

        {/* Location + Mode */}
        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Location"
            name="location"
            onChange={handleChange}
          />

          <TextField
            select
            fullWidth
            label="Mode"
            name="remote"
            onChange={handleChange}
          >
            <MenuItem value="false">On-site</MenuItem>
            <MenuItem value="true">Remote</MenuItem>
          </TextField>
        </Box>

        {/* Description */}
        <TextField
          fullWidth
          label="Description"
          name="description"
          multiline
          rows={3}
          sx={{ mb: 2 }}
          onChange={handleChange}
        />

        {/* Slots + Duration + Stipend */}
        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Slots"
            name="slots"
            type="number"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Duration (Weeks)"
            name="durationWeeks"
            type="number"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Stipend"
            name="stipend"
            type="number"
            onChange={handleChange}
          />
        </Box>

        {/* Dates */}
        <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Start Date"
            name="startDate"
            type="date"
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="End Date"
            name="endDate"
            type="date"
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Deadline"
            name="applicationDeadline"
            type="date"
            InputLabelProps={{ shrink: true }}
            onChange={handleChange}
          />
        </Box>

        {/* Submit */}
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
