import { useLocation, useNavigate } from "react-router-dom";
import { fetchSkillAssignmentByStudent } from "../../../apiCalls/StudentModuleApi";
import { useQuery } from "@tanstack/react-query";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Divider,
  Typography,
} from "@mui/material";

const StudentAssignments = () => {
  const { state } = useLocation();
  const studentData = state?.student;
  const navigator = useNavigate();

  const user = studentData.user;
  const studentId = user._id;

  const { data: assignmentsData } = useQuery({
    queryKey: ["assigned-skills", studentId],
    queryFn: () => fetchSkillAssignmentByStudent({ studentId }),
    enabled: !!studentId,
  });

  const assignments = assignmentsData?.data || [];

  console.log("Assignments", assignments);
  return (
    <>
      <Box>
        <Typography variant="h6">Name: {user?.name}</Typography>
        <Typography>Email: {user?.email}</Typography>
        <Typography>Phone: {user?.phone}</Typography>

        <Box sx={{ p: 0, mt: 4 }}>
          <Typography variant="h6" sx={{ mb: 3, color: "yellowgreen" }}>
            Assigned Skill Modules
          </Typography>

          {assignments.length === 0 ? (
            <Typography>No Skill Modules Assigned</Typography>
          ) : (
            assignments.map((item) => (
              <Card
                key={item._id}
                sx={{
                  mb: 3,
                  borderRadius: 3,
                  boxShadow: 3,
                  "&:hover": { boxShadow: 6 },
                  display: "flex",
                }}
              >
                <CardContent sx={{ flex: 4 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {item.skillModule?.title}
                  </Typography>

                  {/* <Box
                    sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}
                  >
                    <Chip
                      label={item.skillModule?.level}
                      color="primary"
                      size="small"
                    />

                    {item.skillModule?.tags?.map((tag, i) => (
                       <Chip key={i} label={tag} size="small" />
                    ))}
                  </Box> */}

                  <Typography sx={{ mt: 2 }} color="text.secondary">
                    {item.skillModule?.description}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Typography variant="body2">
                    Assigned At:{" "}
                    {new Date(item.assignedAt).toLocaleDateString()}
                  </Typography>

                  {item.dueDate && (
                    <Typography variant="body2">
                      Due Date: {new Date(item.dueDate).toLocaleDateString()}
                    </Typography>
                  )}

                  <Chip
                    label={item.status}
                    color={
                      item.status === "assigned"
                        ? "warning"
                        : item.status === "in_progress"
                          ? "info"
                          : item.status === "submitted"
                            ? "secondary"
                            : "success"
                    }
                    sx={{ mt: 2 }}
                  />
                </CardContent>
                <CardActions
                  onClick={() =>
                    navigator(
                      "/faculty/skillmodulemanagement/checkassessments",
                      {
                        state: { student: studentData },
                      },
                    )
                  }
                  sx={{ flex: 1 }}
                >
                  <Button variant="outlined">Check Assessments</Button>
                </CardActions>
              </Card>
            ))
          )}
        </Box>
      </Box>
    </>
  );
};

export default StudentAssignments;
