import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { createSkillSubmission } from "../../../apiCalls/StudentModuleApi";
import { useAlert } from "../../../components/CustomAlert";
import { useSelector } from "react-redux";

const AssessmentsDetails = () => {
  const skillData = useLocation().state;
  const [openDialog, setopenDialog] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [responses, setResponses] = useState({});
  const { showAlert } = useAlert();
  const navigator = useNavigate();
  const { userData } = useSelector((state) => state.user);

  let handleOpenDialog = () => {
    setopenDialog(true);
  };

  let handleCloseDialog = () => {
    setopenDialog(false);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: createSkillSubmission,

    onSuccess: (data) => {
      console.log("Submitted:", data);

      setAnswer("");
      setSelectedQuestion(null);
      handleCloseDialog();
    },

    onError: (error) => {
      console.log("Error:", error);
    },
  });

  const handleSubmit = () => {
    if (!selectedQuestion || !answer.trim()) return;

    setResponses((prev) => ({
      ...prev,
      [selectedQuestion._id]: answer,
    }));

    showAlert("Answer saved", "success");

    setAnswer("");
    setSelectedQuestion(null);
    handleCloseDialog();
  };

  // console.log("Skill Assignment:", skillData);
  return (
    <>
      <Box>
        <Typography
          variant="body2"
          sx={{
            mt: 3,
            right:30,
            position:"absolute",
            display: "inline-flex",
            alignItems: "center",
            cursor: "pointer",
            color: "#374151",
            fontWeight: 500,
            transition: "color 0.2s ease, transform 0.2s ease",
            "&:hover": {
              color: "#1d4ed8",
              transform: "translateX(-2px)",
            },
          }}
          onClick={() => navigator("/student/trackskills/assignedskills")}
        >
          ← Go Back
        </Typography>
        <Typography variant="subtitle2">
          Assigned By Faculty: {skillData?.assignedBy?.name}
        </Typography>
        <Typography variant="subtitle2">
          Skill Title: {skillData?.skillModule?.title}
        </Typography>
        <Typography variant="subtitle2">
          Level: {skillData?.skillModule?.level}
        </Typography>

        <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1 }}>
          {skillData?.skillModule?.assessments?.map((assessments, index) => (
            <Card key={index}>
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography>{assessments.questionDescription}</Typography>
                  <Typography>{assessments.maxMarks}</Typography>
                </Box>
                {responses[assessments._id] && (
                  <Typography sx={{ mt: 1, color: "green" }}>
                    Answer: {responses[assessments._id]}
                  </Typography>
                )}
              </CardContent>
              <CardActions>
                <Button
                  variant="text"
                  sx={{ color: "teal" }}
                  onClick={() => {
                    setSelectedQuestion(assessments);
                    handleOpenDialog();
                  }}
                >
                  Submit answer
                </Button>
              </CardActions>
            </Card>
          ))}
          <Box>
            <Button
              variant="contained"
              sx={{ mt: 3 }}
              onClick={() => {
                const payload = {
                  assignment: skillData?._id,
                  student: userData?._id,
                  responses: Object.entries(responses).map(
                    ([questionId, answer]) => ({
                      questionId,
                      answer,
                    }),
                  ),
                };

                mutate(payload);
              }}
              disabled={
                Object.keys(responses).length ===
                skillData?.skillModule?.assessments?.length
                  ? "All Answers Submitted"
                  : "Submit All Answers"
              }
            >
              {isPending ? "Submitting..." : "Submit All Answers"}
            </Button>
          </Box>
        </Box>

        <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth>
          <DialogContent>
            <Typography sx={{ mb: 1 }}>
              {selectedQuestion?.questionDescription}
            </Typography>

            <TextField
              label="Answer description in brief"
              multiline
              rows={4}
              fullWidth
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </DialogContent>

          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>

            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={!answer.trim() || isPending}
            >
              Save Answer
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default AssessmentsDetails;
