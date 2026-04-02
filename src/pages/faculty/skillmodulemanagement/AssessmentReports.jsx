import { Box, Button } from "@mui/material";
import { fetchStudentsWithFaculty } from "../../../apiCalls/StudentApi";
import { useNavigate } from "react-router-dom";
import CustomTable from "../../../components/CustomTable";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";

const AssessmentReports = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const facultyId = userData?._id;

  const { data, isLoading } = useQuery({
    queryKey: ["faculty-students", facultyId],
    queryFn: () => fetchStudentsWithFaculty(facultyId),
    enabled: !!facultyId,
  });

  const students = data?.data || [];

  const columns = [
    {
      accessorKey: "user.name",
      header: "Student Name",
    },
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
                navigate("/faculty/skillmodulemanagement/studentassignments", {
                  state: { student: row },
                })
              }
            >
              Assessments
            </Button>
          </Box>
        );
      },
    },
  ];

  return (
    <CustomTable
      columns={columns}
      data={students}
      isLoading={isLoading}
      rowHeight={40}
    />
  );
};

export default AssessmentReports;