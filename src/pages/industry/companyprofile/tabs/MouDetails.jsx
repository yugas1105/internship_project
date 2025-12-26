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

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    // PDF only (extra frontend safety)
    const pdfFiles = files.filter((file) => file.type === "application/pdf");

    setMouDocs(pdfFiles);
  };

  const handleUploadDocs = () => {
    uploadDocs(
      {
        mouId: mouData._id,
        docName,
        files: mouDocs,
      },
      {
        onSuccess: () => {
          handleStatusChange("Accepted");

          setShowUploadSection(false);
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
                  handleStatusChange("Processing");
                  setShowUploadSection(true);
                }}
              >
                Accept
              </Button>

              <Button
                size="small"
                variant="contained"
                color="error"
                disabled={isLoading}
                onClick={() => handleStatusChange("Rejected")}
              >
                Reject
              </Button>
            </Stack>
          )}

          {/* Accepted */}
          {currentStatus === "Accepted" && (
            <Chip label="MOU Accepted" color="success" size="medium" />
          )}

          {/* Rejected */}
          {currentStatus === "Rejected" && (
            <Chip label="MOU Rejected" color="error" size="medium" />
          )}
        </Stack>

        {showUploadSection && currentStatus !== "Accepted" && (
          <Stack spacing={2} sx={{ mt: 4 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Upload MoU Documents (PDF)
            </Typography>

            <input
              type="text"
              placeholder="Document Name"
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
            />

            <input
              type="file"
              accept="application/pdf"
              multiple
              onChange={handleFileChange}
            />

            {mouDocs.map((file, i) => (
              <Chip key={i} label={file.name} />
            ))}

            <Button
              variant="contained"
              disabled={uploading || !docName || mouDocs.length === 0}
              onClick={handleUploadDocs}
            >
              Upload Documents & Accept
            </Button>
          </Stack>
        )}
      </Grid>
    </Grid>
  );
};

export default MouDetails;
