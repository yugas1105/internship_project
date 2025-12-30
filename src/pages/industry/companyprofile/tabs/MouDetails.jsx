import { Grid, Typography, Chip, Button, Stack } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateMouStatus,
  uploadMouDocs,
} from "../../../../apiCalls/MousApi.jsx";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { useAlert } from "../../../../components/CustomAlert.jsx";
import { useState } from "react";

const MouDetails = () => {
  const mouData = useLocation().state;
  const navigate = useNavigate();

  const queryClient = useQueryClient();
  const { showAlert } = useAlert();

  const [currentStatus, setCurrentStatus] = useState(
    mouData?.status || "Pending"
  );

  const [showUploadSection, setShowUploadSection] = useState(false);
  const [docName, setDocName] = useState("");
  const [mouDocs, setMouDocs] = useState([]);

  const [documents, setDocuments] = useState([{ docName: "", file: null }]);

  const { mutate: updateStatus, isLoading } = useMutation({
    mutationFn: updateMouStatus,
    onSuccess: () => {
      queryClient.invalidateQueries(["mous"]);
    },
  });

  const handleStatusChange = (status) => {
    updateStatus(
      { mouId: mouData._id, status },
      {
        onSuccess: () => {
          setCurrentStatus(status);

          if (status === "Accepted") {
            showAlert("MOU Uploaded Successfully", "success");

            navigate("/industry/companyprofile/mouspartnerships", {
              state: { tabIndex: 1 },
            });
          }

          if (status === "Rejected") {
            showAlert("MOU Rejected", "error");

            navigate("/industry/companyprofile/mouspartnerships", {
              state: { tabIndex: 2 },
            });
          }
        },
      }
    );
  };

  const { mutate: uploadDocs, isLoading: uploading } = useMutation({
    mutationFn: uploadMouDocs,
    onSuccess: () => {
      queryClient.invalidateQueries(["mous"]);
    },
  });

  const handleAddRow = () => {
    setDocuments((prev) => [...prev, { docName: "", file: null }]);
  };

  const handleDocNameChange = (index, value) => {
    const updated = [...documents];
    updated[index].docName = value;
    setDocuments(updated);
  };

  const handleFileChange = (index, file) => {
    if (file?.type !== "application/pdf") return;

    const updated = [...documents];
    updated[index].file = file;
    setDocuments(updated);
  };

  const handleUploadDocs = () => {
    const validDocs = documents.filter((d) => d.docName && d.file);
    if (validDocs.length === 0) return;

    uploadDocs(
      {
        mouId: mouData._id,
        documents: validDocs,
      },
      {
        onSuccess: () => {
          updateStatus(
            { mouId: mouData._id, status: "Accepted" },
            {
              onSuccess: () => {
                showAlert("MOU Accepted & Documents Uploaded", "success");

                navigate("/industry/companyprofile/mouspartnerships", {
                  state: { tabIndex: 1 },
                });
              },
            }
          );
        },
      }
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={5}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          College Information
        </Typography>

        <Typography variant="body1">
          <strong>Name:</strong> {mouData?.collegeId?.name}
        </Typography>
        <Typography variant="body1">
          <strong>Email:</strong> {mouData?.collegeId?.contactEmail}
        </Typography>
        <Typography variant="body1">
          <strong>Phone:</strong> {mouData?.collegeId?.contactPhone}
        </Typography>
        <Typography variant="body1">
          <strong>Address:</strong> {mouData?.collegeId?.address},{" "}
          {mouData?.collegeId?.district}, {mouData?.collegeId?.state}
        </Typography>

        <Stack spacing={1} sx={{ mt: 5 }}>
          {/* Pending / Processing */}
          {(currentStatus === "Pending" || currentStatus === "Processing") && (
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body1">
                <strong>MOU Status:</strong>
              </Typography>

              <Chip
                label={currentStatus}
                icon={currentStatus === "Processing" ? <AutorenewIcon /> : null}
                color={currentStatus === "Processing" ? "primary" : "default"}
                size="medium"
              />

              <Button
                size="small"
                variant="contained"
                color="success"
                disabled={isLoading}
                onClick={() => {
                  setCurrentStatus("Processing");
                  setShowUploadSection(true);
                }}
              >
                Accept
              </Button>

              <Button
                size="small"
                variant="contained"
                color="error"
                disabled={isLoading || uploading}
                onClick={() => handleStatusChange("Rejected")}
              >
                Reject
              </Button>
            </Stack>
          )}

          {/* Accepted */}
          {currentStatus === "Accepted" && (
            <Chip
              label="MOU Accepted"
              color="success"
              size="medium"
              sx={{ mt: 4 }}
            />
          )}

          {/* Rejected */}
          {currentStatus === "Rejected" && (
            <Chip
              label="MOU Rejected"
              color="error"
              size="medium"
              sx={{ mt: 4, width: "150px" }}
            />
          )}
        </Stack>

        {currentStatus === "Processing" && showUploadSection && (
          <Stack spacing={2} sx={{ mt: 4 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Upload MoU Documents (PDF)
            </Typography>

            {documents.map((doc, index) => (
              <Stack
                key={index}
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <input
                  type="text"
                  placeholder="Document Name"
                  value={doc.docName}
                  onChange={(e) => handleDocNameChange(index, e.target.value)}
                />

                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => handleFileChange(index, e.target.files[0])}
                />
              </Stack>
            ))}

            <Button
              variant="outlined"
              onClick={handleAddRow}
              sx={{ width: "fit-content" }}
            >
              + Add Another Document
            </Button>

            <Button
              variant="contained"
              disabled={
                uploading || documents.some((d) => !d.docName || !d.file)
              }
              onClick={handleUploadDocs}
            >
              Upload Documents
            </Button>
          </Stack>
        )}

        <Typography
          variant="body2"
          sx={{
            mt: 3,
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
          onClick={() => navigate("/industry/companyprofile/mouspartnerships")}
        >
          ← Go Back
        </Typography>
      </Grid>
    </Grid>
  );
};

export default MouDetails;
