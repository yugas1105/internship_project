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
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";

const AssessmentsDetails = () => {
  const skillData = useLocation().state;
  const [openDialog, setopenDialog] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [responses, setResponses] = useState({});
  const { showAlert } = useAlert();
  const navigator = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const totalQuestions = skillData?.skillModule?.assessments?.length;
  const answered = Object.keys(responses).length;
  const isAllAnswered = totalQuestions === answered;
  const [isSubmitted, setIsSubmitted] = useState(false);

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

    const payload = {
      assignment: skillData?._id,
      student: userData?._id,
      questionId: selectedQuestion._id,
      answer,
    };

    //  API call one by one
    mutate(payload);

    //  update local UI instantly
    setResponses((prev) => ({
      ...prev,
      [selectedQuestion._id]: answer,
    }));

    showAlert("Answer saved", "success");

    setAnswer("");
    setSelectedQuestion(null);
    handleCloseDialog();
  };

  const handleFinalSubmit = () => {
    setIsSubmitted(true); // disable button
    showAlert("All responses submitted successfully!", "success");
  };
  return (
    <>
      <Box>
        <Typography
          variant="body2"
          sx={{
            mt: 3,
            right: 30,
            position: "absolute",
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
                  sx={{ color: responses[assessments._id] ? "green" : "teal" }}
                  onClick={() => {
                    setSelectedQuestion(assessments);
                    setAnswer(responses[assessments._id] || "");
                    handleOpenDialog();
                  }}
                >
                  {/* {responses[assessments._id] ? "Edit Response" : "Response"} */}
                  {responses[assessments._id] ? (
                    "Edit Response"
                  ) : (
                    <>
                      Response{" "}
                      <ArrowRightAltIcon sx={{ ml: 0.5, fontSize: 18 }} />
                    </>
                  )}
                </Button>
              </CardActions>
            </Card>
          ))}
          <Button
            variant="contained"
            onClick={handleFinalSubmit}
            disabled={!isAllAnswered || isSubmitted}
          >
            {isSubmitted ? "Submitted" : "Submit All"}
          </Button>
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
              Save Response
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default AssessmentsDetails;
