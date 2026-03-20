import CustomTable from "../../../components/CustomTable";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { fetchStudentsWithFaculty } from "../../../apiCalls/StudentApi";
import { fetchSkillModuleByFaculty } from "../../../apiCalls/StudentModuleApi";
import { createSkillAssignment } from "../../../apiCalls/StudentModuleApi";
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Tooltip,
  TextField,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useState } from "react";
import { useAlert } from "../../../components/CustomAlert";

const AssignedModules = () => {
  const { userData } = useSelector((state) => state.user);
  const [isopenDialog, setisopenDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const facultyId = userData?._id;

  const { data, isLoading } = useQuery({
    queryKey: ["faculty-students", facultyId],
    queryFn: () => fetchStudentsWithFaculty(facultyId),
    enabled: !!facultyId,
  });

  const { data: moduleData, isLoading: moduleLoading } = useQuery({
    queryKey: ["faculty-modules", facultyId],
    queryFn: () => fetchSkillModuleByFaculty(facultyId),
    enabled: !!facultyId,
  });

  const { mutate: assignModule, isLoading: assigning } = useMutation({
    mutationFn: createSkillAssignment,
    onSuccess: () => {
      showAlert("Skill Module Assigned Successfully!", "success");

      handleClose();
      setSelectedModule(null);
    },
    onError: () => {  
      showAlert("Failed to assign module", "error");
    },
  });

  const handleAssignModule = () => {
    if (!selectedModule || !selectedStudent) return;

    assignModule({
      skillModule: selectedModule._id,
      student: selectedStudent.user._id,
      assignedBy: facultyId,
    });
  };
  const students = data?.data || [];
  const modules = moduleData?.data || [];

  let handleOpen = (student) => {
    setSelectedStudent(student);
    setisopenDialog(true);
  };

  let handleClose = () => {
    setisopenDialog(false);
  };

  const columns = [
    {
      accessorKey: "user.name",
      header: "Student Name",
    },
    // {
    //   accessorKey: "user.email",
    //   header: "Email",
    // },
    {
      accessorKey: "user.phone",
      header: "Phone",
    },
    {
      accessorKey: "department",
      header: "Department",
    },
    {
      accessorKey: "enrollmentNumber",
      header: "Enrollment Number",
    },
    {
      accessorFn: (row) => row,
      header: "Actions",
      Cell: ({ cell }) => {
        const row = cell.getValue();
        return (
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Button
              variant="outlined"
              size="small"
              sx={{ fontSize: 12 }}
              onClick={() =>
                navigate("/faculty/skillmodulemanagement/studentdetail", {
                  state: { student: row },
                })
              }
            >
              View Details
            </Button>

            <Tooltip title="Assign Skills">
              <AddCircleIcon
                color="primary"
                sx={{ cursor: "pointer" }}
                onClick={() => handleOpen(row)}
              />
            </Tooltip>
          </Box>
        );
      },
    },
  ];


  return (
    <>
      <CustomTable
        columns={columns}
        data={students}
        isLoading={isLoading}
        rowHeight={40}
      />

      <Dialog
        open={isopenDialog}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: { borderRadius: 3, p: 1 },
        }}
      >
        <DialogContent>
          {/* TITLE */}
          <Box sx={{ mb: 2 }}>
            <h2 style={{ margin: 0 }}>Assign Skill Module</h2>
          </Box>

          {/* STUDENT DETAILS */}
          {selectedStudent && (
            <Box
              sx={{
                bgcolor: "#f9fafb",
                p: 2,
                borderRadius: 2,
                mb: 2,
              }}
            >
              <p>
                <b>Name:</b> {selectedStudent?.user?.name}
              </p>

              <p>
                <b>Enrollment:</b> {selectedStudent?.enrollmentNumber}
              </p>

              <Box>
                <b>Skills:</b>
 
                <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {selectedStudent?.skills?.length > 0 ? (
                    selectedStudent.skills.map((skill, index) => (
                      <Box
                        key={index}
                        sx={{
                          bgcolor: "#e3f2fd",
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 2,
                          fontSize: 13,
                        }}
                      >
                        {skill.name}
                      </Box>
                    ))
                  ) : (
                    <span>No skills assigned</span>
                  )}
                </Box>
              </Box>
            </Box>
          )}

          {/* MODULE AUTOCOMPLETE */}

          <Autocomplete
            options={modules}
            loading={moduleLoading}
            getOptionLabel={(option) => option?.title || ""}
            value={selectedModule}
            onChange={(event, newValue) => setSelectedModule(newValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Skill Module"
                placeholder="Choose module"
                fullWidth
              />
            )}
          />
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} variant="outlined">
            Cancel
          </Button>

          <Button
            variant="contained"
            disabled={!selectedModule || assigning}
            onClick={handleAssignModule}
            sx={{
              bgcolor: "#1976d2",
              "&:hover": { bgcolor: "#115293" },
            }}
          >
            {assigning ? "Assigning..." : "Assign Module"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AssignedModules;
