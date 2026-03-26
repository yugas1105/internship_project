import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { fetchSkillAssignmentByStudent } from "../../../apiCalls/StudentModuleApi";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  CardActions,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const AssignedSkills = () => {
  const { userData } = useSelector((state) => state.user);
  const studentId = userData?._id;
  const navigator = useNavigate();

  const { data: assignmentsData } = useQuery({
    queryKey: ["assigned-skills", studentId],
    queryFn: () => fetchSkillAssignmentByStudent({ studentId }),
    enabled: !!studentId,
  });

  const assignments = assignmentsData?.data || [];

  return (
    <>
      <Box sx={{ p: 1 }}>
        {/* <Typography variant="h5" sx={{ mb: 3 }}>
          Assigned Skill Modules
        </Typography> */}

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
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {item.skillModule?.title}
                </Typography>

                <Box sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}>
                  <Chip
                    label={item.skillModule?.level}
                    color="primary"
                    size="small"
                  />

                  {item.skillModule?.tags?.map((tag, i) => (
                    <Chip key={i} label={tag} size="small" />
                  ))}
                </Box>

                <Typography sx={{ mt: 2 }} color="text.secondary">
                  {item.skillModule?.description}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="body2">
                  Assigned By: {item.assignedBy?.name}
                </Typography>

                <Typography variant="body2">
                  Assigned At: {new Date(item.assignedAt).toLocaleDateString()}
                </Typography>

                {item.dueDate && (
                  <Typography variant="body2">
                    Due Date: {new Date(item.dueDate).toLocaleDateString()}
                  </Typography>
                )}

                {/* <Chip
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
                /> */}

                {item.obtainedMarks !== undefined && (
                  <Typography sx={{ mt: 2 }}>
                    Marks: {item.obtainedMarks} / {item.totalMarks}
                  </Typography>
                )}

                {item.remarksByFaculty && (
                  <Typography sx={{ mt: 1, fontStyle: "italic" }}>
                    Remarks: {item.remarksByFaculty}
                  </Typography>
                )}
              </CardContent>
              <CardActions
                onClick={() =>
                  navigator("/student/trackskills/assessmentdetails", {
                    state: item,
                  })
                }
              >
                <Button variant="contained">Skill Module Details</Button>
              </CardActions>
            </Card>
          ))
        )}
      </Box>
    </>
  );
};
export default AssignedSkills;
