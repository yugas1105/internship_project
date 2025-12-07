import {
  Box,
  Button,
  Card,
  Divider,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { useAlert } from "../components/CustomAlert";
import { registerCollege } from "../apiCalls/UserApi";
import { useMutation } from "@tanstack/react-query";

const RegisterCollege = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showAlert } = useAlert();

  const facultyId = location.state?.facultyId;
  const Name = location.state?.Name;
  const Phone = location.state?.Phone;
  const Email = location.state?.Email;

  const collegeMutation = useMutation({
    mutationFn: registerCollege,
    onSuccess: () => {
      showAlert("College registered successfully!", "success");
      navigate("/");
    },
    onError: (error) => {
      const backendMsg =
        error?.response?.data?.message ||
        error.message ||
        "College registration failed";
      showAlert(backendMsg, "error");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const reqFormData = Object.fromEntries(formData.entries());

    if (reqFormData.approved === "true") {
      reqFormData.approved = true;
    } else if (reqFormData.approved === "false") {
      reqFormData.approved = false;
    } else if (!reqFormData.approved) {
      delete reqFormData.approved;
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

    if (reqFormData.mou_fileId) {
      reqFormData.mouDocs = [
        {
          fileId: reqFormData.mou_fileId,
          uploadedBy: reqFormData.mou_uploadedBy || null,
          date: reqFormData.mou_date || new Date(),
        },
      ];
    }

    // clean temp fields
    delete reqFormData.mou_fileId;
    delete reqFormData.mou_uploadedBy;
    delete reqFormData.mou_date;

    if (facultyId) {
      reqFormData.facultyContacts = {
        userId: facultyId,
        name: Name,
        phone: Phone,
        email: Email,
      };
    }

    collegeMutation.mutate(reqFormData);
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
          Register College / Faculty
        </Typography>
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mb: 3,
            color: "#6b7280",
          }}
        >
          Please provide your institution details. You can update optional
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
                name="contactPhone"
                label="Phone"
                defaultValue={Phone}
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
                name="district"
                label="District"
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
              <TextField fullWidth size="small" name="state" label="State" />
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
                name="code"
                label="College Code"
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
                name="approved"
                label="Is Approved? (true / false)"
                placeholder="false"
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, color: "#374151" }}
              >
                MoU Details (Optional)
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
                name="mou_fileId"
                label="MoU File ID or Path"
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
                name="mou_uploadedBy"
                label="Uploaded By (User ID)"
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
                name="mou_date"
                label="MoU Upload Date"
                type="date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid
              item
              size={{
                sm: 12,
              }}
            >
              <TextField
                fullWidth
                size="small"
                name="metadata"
                label="Metadata (JSON or Text)"
                placeholder='e.g. {"naacGrade":"A+","principal":"Dr. XYZ"}'
                multiline
                rows={3}
              />
            </Grid>

           
            <Grid
              item
              size={{
                sm: 8,
              }}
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
                  height: "35px",
                  width: "80px",
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                type="submit"
                disabled={collegeMutation.isLoading}
                sx={{
                  textTransform: "none",
                  px: 4,
                  borderRadius: 2,
                  backgroundColor: "#111827",
                  "&:hover": { backgroundColor: "#020617" },
                  height: "35px",
                  width: "170px",
                }}
              >
                {collegeMutation.isLoading
                  ? "Registering..."
                  : "Register College"}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Card>
    </Box>
  );
};

export default RegisterCollege;
