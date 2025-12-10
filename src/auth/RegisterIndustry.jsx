import { Box, Button, Card, Grid, TextField, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { useAlert } from "../components/CustomAlert";
import { registerIndustry } from "../apiCalls/UserApi";
import { useMutation } from "@tanstack/react-query";

const RegisterIndustry = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showAlert } = useAlert();

  const userId = location.state?.userId; // choose what you passed
  const Name = location.state?.Name || "";
  const Phone = location.state?.Phone || "";
  const Email = location.state?.Email || "";

  const industryMutation = useMutation({
    mutationFn: registerIndustry,
    onSuccess: () => {
      showAlert("Industry registered successfully!", "success");
      navigate("/");
    },
    onError: (error) => {
      const backendMsg =
        error?.response?.data?.message ||
        error.message ||
        "Industry registration failed";
      showAlert(backendMsg, "error");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const reqFormData = Object.fromEntries(formData.entries());

    if (reqFormData.verified === "true") {
      reqFormData.verified = true;
    } else if (reqFormData.verified === "false") {
      reqFormData.verified = false;
    } else if (!reqFormData.verified) {
      delete reqFormData.verified;
    }

    if (reqFormData.tags) {
      reqFormData.tags = reqFormData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    }

    if (reqFormData.metadata) {
      const value = reqFormData.metadata.trim();
      if (
        (value.startsWith("{") && value.endsWith("}")) ||
        (value.startsWith("[") && value.endsWith("]"))
      ) {
        try {
          reqFormData.metadata = JSON.parse(value);
        } catch {
          reqFormData.metadata = value;
        }
      } else {
        reqFormData.metadata = value;
      }
    }

    if (reqFormData.fileId || reqFormData.docType) {
      reqFormData.verificationDocs = [
        {
          fileId: reqFormData.ver_fileId || "",
          docType: reqFormData.ver_docType || "",
          uploadedAt: reqFormData.ver_uploadedAt || new Date(),
        },
      ];
    }

    if (reqFormData.college || reqFormData.docId) {
      reqFormData.moUs = [
        {
          college: reqFormData.college || "",
          docId: reqFormData.docId || "",
          signedAt: reqFormData.signedAt || "",
        },
      ];
    }

     if (userId) {
      reqFormData.contactPerson = userId;
    }
    
     reqFormData.contactEmail = Email;
    reqFormData.name = Name;

    industryMutation.mutate(reqFormData);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#e5edff",
        px: 2,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 1000,
          borderRadius: 3,
          boxShadow: "0 8px 24px rgba(15,23,42,0.18)",
          p: 4,
          bgcolor: "#ffffff",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            textAlign: "center",
            mb: 0.5,
            color: "#111827",
          }}
        >
          Register Industry / Partner
        </Typography>
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mb: 3,
            color: "#6b7280",
          }}
        >
          Please provide your organization details. You can update optional
          information later from the admin dashboard.
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2.5}>
            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="name"
                label="Name"
                defaultValue={Name}
                InputProps={{ readOnly: true }}
                required
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="contactEmail"
                label="Contact Email"
                defaultValue={Email}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="website"
                label="Website"
                placeholder="https://example.com"
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="address"
                label="Address"
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="verified"
                label="Is Verified? (true / false)"
                placeholder="false"
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="apiPublicKey"
                label="API Public Key (Optional)"
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="tags"
                label="Tags (comma separated)"
                placeholder="IT, Software, Internship"
              />
            </Grid>

            {/* Verification docs header */}
            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 12,
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#374151" }}
              >
                Verification Document (Optional)
              </Typography>
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="fileId"
                label="Verification File ID / Path"
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="docType"
                label="Document Type"
                placeholder="e.g. GST, CIN, MSME"
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="uploadedAt"
                label="Uploaded At"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            {/* <Grid item size={{
              sm:12,
              md:6,
              lg:12
            }}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#374151" }}
              >
                MoU Details with College (Optional)
              </Typography>
            </Grid>

            <Grid item size={{
              sm:12,
              md:6,
              lg:4
            }}>
              <TextField
                fullWidth
                size="small"
                name="mou_college"
                label="College ID"
                placeholder="MongoDB ObjectId of College"
              />
            </Grid>

            <Grid item size={{
              sm:12,
              md:6,
              lg:4
            }}>
              <TextField
                fullWidth
                size="small"
                name="mou_docId"
                label="MoU Document ID"
              />
            </Grid>

            <Grid item size={{
              sm:12,
              md:6,
              lg:4
            }}>
              <TextField
                fullWidth
                size="small"
                name="mou_signedAt"
                label="MoU Signed At"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid> */}

            <Grid
              item
              size={{
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="metadata"
                label="Metadata (JSON or Text)"
                placeholder='e.g. {"domain":"IT","size":"500+"}'
                multiline
                rows={3}
              />
            </Grid>

            <Grid
              item
              xs={12}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "flex-end",
                gap: 2,
                mt: 1,
              }}
            >
              <Button
                variant="outlined"
                onClick={() => navigate("/")}
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  px: 3,
                  height: 35,
                  width: 80,
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                type="submit"
                disabled={industryMutation.isLoading}
                sx={{
                  textTransform: "none",
                  px: 4,
                  borderRadius: 2,
                  backgroundColor: "#111827",
                  "&:hover": { backgroundColor: "#020617" },
                  height: 35,
                  width: 180,
                }}
              >
                {industryMutation.isLoading
                  ? "Registering..."
                  : "Register Industry"}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Card>
    </Box>
  );
};

export default RegisterIndustry;
