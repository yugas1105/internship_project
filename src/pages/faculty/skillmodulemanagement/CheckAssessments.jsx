import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import {
  fetchSkillSubmissionsByStudent,
  UpdateSkillAssignedStatus,
} from "../../../apiCalls/StudentModuleApi";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useAlert } from "../../../components/CustomAlert";

const CheckAssessments = () => {
  const { state } = useLocation();
  const studentData = state?.student;
  const studentId = studentData?.user?._id;
  const { showAlert } = useAlert();

  const [localResponses, setLocalResponses] = useState({});

  const { data, isLoading } = useQuery({
    queryKey: ["student-submissions", studentId],
    queryFn: () => fetchSkillSubmissionsByStudent(studentId),
    enabled: !!studentId,
  });

  //  FIX: data is array
  const submissions = data?.data || [];
  //   console.log("Submissions", submissions);
  const submission = submissions[0];

  if (isLoading) return <div>Loading...</div>;
  if (!submission) return <div>No Submission Found</div>;

  //  Total marks calculation
  const totalMarks = submission.responses.reduce(
    (sum, res) =>
      sum + Number(localResponses[res._id]?.marks ?? res.marksObtained),
    0,
  );

  //  Save function
  const handleSave = async () => {
    const payload = Object.entries(localResponses).map(
      ([responseId, value]) => ({
        responseId,
        marksObtained: value.marks,
        feedback: value.feedback,
      }),
    );

    console.log("Saving:", payload);
    //  call your save evaluation API here (if exists)

    //  UPDATE STATUS
    await UpdateSkillAssignedStatus(
      submission?.assignment?._id, //  assignment id
      {
        status: "submitted", // or "evaluated"
        obtainedMarks: totalMarks,
        evaluatedAt: new Date(),
      },
    );

    console.log("Status Updated");
    showAlert("Assessments Checked", "success");
  };

  return (
    <Box sx={{ p: 0 }}>
      <Card sx={{ mb: 3 ,p:2,pl:4 }}>
        <CardContent>
          {/* Assignment Info */}
          <Typography variant="h6">
            {/* Assignment ID: {submission.assignment?.skillModule?.} */}
          </Typography>

          {/* Responses */}
          {submission.assignment.skillModule.assessments.map(
            (question, index) => {
              const res = submission.responses.find(
                (r) => r.questionId?.toString() === question._id?.toString() 
              );

              return (
                <Box key={index} sx={{ mt: 3 }}>
                  <Typography sx={{ fontWeight: 600 }}>
                    Q{index + 1}: {question.questionDescription}
                  </Typography>

                  <Typography>
                    <strong>Answer:</strong> {res?.answer || "Not Answered"}
                  </Typography>

                  {/* Marks */}
                  <TextField
                    label={`Marks (Out of ${question.maxMarks})`}
                    type="number"
                    size="small"
                    sx={{ mt: 1, mr: 2, width: 120 }}
                    value={
                      localResponses[res?._id]?.marks ?? res?.marksObtained ?? 0
                    }
                    onChange={(e) =>
                      setLocalResponses((prev) => ({
                        ...prev,
                        [res?._id]: {
                          ...prev[res?._id],
                          marks: e.target.value,
                        },
                      }))
                    }
                  />

                  {/* Feedback */}
                  <TextField
                    label="Feedback"
                    size="small"
                    sx={{ mt: 1, width: 300 }}
                    value={
                      localResponses[res?._id]?.feedback ?? res?.feedback ?? ""
                    }
                    onChange={(e) =>
                      setLocalResponses((prev) => ({
                        ...prev,
                        [res?._id]: {
                          ...prev[res?._id],
                          feedback: e.target.value,
                        },
                      }))
                    }
                  />
                </Box>
              );
            },
          )}

          {/* Total Marks */}
          <Typography sx={{ mt: 3, fontWeight: 600 }}>
            Total Marks: {totalMarks} / {submission.responses.length * 5}
          </Typography>

          {/* Save Button */}
          <Button variant="contained" sx={{ mt: 3 }} onClick={handleSave}>
            Save Evaluation
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CheckAssessments;
