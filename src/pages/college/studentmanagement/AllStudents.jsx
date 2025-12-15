// AllStudents.jsx (no functional change needed here)
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import CustomTable from "../../../components/CustomTable.jsx";
import { useState } from "react";
import {
  fetchStudentsWithCollege,
  registerStudentWithCollege,
} from "../../../apiCalls/UserApi.jsx";
import { useAlert } from "../../../components/CustomAlert.jsx";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const AllStudents = () => {
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();

  const openDialog = () => setIsOpenDialog(true);
  const closeDialog = () => setIsOpenDialog(false);

  // fetch students (uses your fetchStudentsWithCollege API)
  const {
    data: studentsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["students"],
    queryFn: () => fetchStudentsWithCollege(),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });

  // backend might return array or { data: [...] }
  const tableData = Array.isArray(studentsData) ? studentsData : studentsData?.data || [];

  const columns = [
    { accessorKey: "enrollmentNumber", header: "Enrollment Number" },
    { accessorKey: "user.name", header: "Student Name" },
    {
      accessorKey: "dob",
      header: "Date of Birth",
      Cell: ({ cell }) => {
        const v = cell.getValue();
        if (!v) return "";
        const d = new Date(v);
        return isNaN(d.getTime()) ? "" : d.toLocaleDateString();
      },
    },
    { accessorKey: "department", header: "Department" },
    { accessorKey: "program", header: "Program" },
    { accessorKey: "year", header: "Year" },
    { accessorKey: "gender", header: "Gender" },
    { accessorKey: "address", header: "Address" },
    { accessorKey: "user.email", header: "Email" },
    { accessorKey: "user.phone", header: "Phone" },
    // optional: show linked college name if backend populates `collegeId`
    { accessorKey: "collegeId.name", header: "College" },
  ];

  // mutation to register student (uses your registerStudentWithCollege API)
  const studentMutation = useMutation({
    mutationFn: (data) => registerStudentWithCollege(data),
    onSuccess: () => {
      showAlert("Student registered successfully!", "success");
      closeDialog();
      // refresh students list
      queryClient.invalidateQueries(["students"]);
    },
    onError: (error) => {
      const backendMsg =
        error?.response?.data?.message || error.message || "Student registration failed";
      showAlert(backendMsg, "error");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const reqFormData = Object.fromEntries(formData.entries());

    // Convert year to number if present
    if (reqFormData.year) reqFormData.year = Number(reqFormData.year);

    // trim some fields
    reqFormData.name = reqFormData.name?.trim();
    reqFormData.email = reqFormData.email?.trim();
    reqFormData.program = reqFormData.program?.trim();
    reqFormData.department = reqFormData.department?.trim();

    // NOTE: collegeId is not required from frontend when backend auto-detects logged-in college.
    // If your backend expects collegeId in this endpoint (not auto-detected), uncomment and set it:
    // reqFormData.collegeId = "<SOME_COLLEGE_ID>";

    console.log("Final Student Payload =>", reqFormData);

    studentMutation.mutate(reqFormData);
  };

  return (
    <>
      <CustomTable
        data={tableData}
        columns={columns}
        loading={isLoading}
        addButtonLabel="Add Student"
        onAddClick={openDialog}
        rowHeight={40}
      />

      <Dialog open={isOpenDialog} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.25rem" }}>Add Student</DialogTitle>
        <DialogContent>
          <Box
            component={"form"}
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
          >
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField size="small" name="name" label="Name" variant="outlined" required fullWidth />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField size="small" name="email" label="Email" type="email" variant="outlined" required fullWidth />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField size="small" name="phone" label="Phone" variant="outlined" fullWidth />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField size="small" name="address" label="Address" variant="outlined" fullWidth />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Gender</InputLabel>
                  <Select name="gender" required label="Gender" defaultValue="">
                    <MenuItem value="Male">Male</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField size="small" name="dob" label="Date of Birth" type="date" InputLabelProps={{ shrink: true }} required fullWidth />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField size="small" name="program" label="Program" variant="outlined" fullWidth />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField size="small" name="department" label="Department" variant="outlined" fullWidth />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth size="small">
                  <InputLabel id="year-label">Year</InputLabel>
                  <Select labelId="year-label" name="year" label="Year" required defaultValue="">
                    <MenuItem value="">Select</MenuItem>
                    <MenuItem value="1">1</MenuItem>
                    <MenuItem value="2">2</MenuItem>
                    <MenuItem value="3">3</MenuItem>
                    <MenuItem value="4">4</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            {isError && (
              <Box mt={2} color="error.main">
                Error loading students: {String(error?.message)}
              </Box>
            )}

            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <Button type="submit" variant="contained" disabled={studentMutation.isLoading}>
                {studentMutation.isLoading ? "Registering..." : "Register"}
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AllStudents;
