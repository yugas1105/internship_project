import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
} from "@mui/material";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import CustomTable from "../../../components/CustomTable.jsx";
import { createFacultyWithCollege } from "../../../apiCalls/FacultyApi.jsx";
import { useSelector } from "react-redux";
import { useAlert } from "../../../components/CustomAlert.jsx";
import { useQuery } from "@tanstack/react-query";
import { fetchFacultyByCollege } from "../../../apiCalls/FacultyApi.jsx";

const FacultyDirectory = () => {
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const { userData, isLogin } = useSelector((state) => state.user);

  const queryClient = useQueryClient();
  const { showAlert } = useAlert();

  const collegeId = userData?.profileKey?._id;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["faculty-list", collegeId],
    queryFn: () => fetchFacultyByCollege(collegeId),
    enabled: !!collegeId,
  });

  const tableData = data?.data || [];
  const facultyMutation = useMutation({
    mutationFn: createFacultyWithCollege,
    onSuccess: () => {
      showAlert("Faculty created successfully", "success");
      queryClient.invalidateQueries(["faculty-list"]);
      setIsOpenDialog(false);
    },
    onError: (error) => {
      showAlert(
        error?.response?.data?.message || "Faculty creation failed",
        "error"
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    //  append extra fields
    formData.append("collegeId", collegeId);

    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    facultyMutation.mutate(formData);
  };

  const columns = [
    { accessorKey: "name", header: "Faculty Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
    {
      accessorKey: "verified",
      header: "Verified",
    },
  ];

  return (
    <>
      <CustomTable
        data={tableData}
        columns={columns}
        addButtonLabel="Add Faculty"
        onAddClick={() => setIsOpenDialog(true)}
        rowHeight={40}
      />

      <Dialog
        open={isOpenDialog}
        onClose={() => setIsOpenDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Add Faculty</DialogTitle>

        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  name="name"
                  label="Faculty Name"
                  fullWidth
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  name="email"
                  label="Email"
                  type="email"
                  fullWidth
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  name="password"
                  label="Password"
                  type="password"
                  fullWidth
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <TextField name="phone" label="Phone" fullWidth />
              </Grid>

              <Grid item xs={12}>
                <TextField name="address" label="Address" fullWidth />
              </Grid>

              <Grid item xs={12} textAlign="center">
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCamera />}
                >
                  Choose Profile Image
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => setProfileImage(e.target.files[0])}
                  />
                </Button>
              </Grid>
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
              <Button
                type="submit"
                variant="contained"
                disabled={facultyMutation.isLoading}
              >
                {facultyMutation.isLoading ? "Creating..." : "Create Faculty"}
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FacultyDirectory;
