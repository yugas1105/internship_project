import { Grid, Typography, Stack, Chip, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const Details = () => {
  const { state: mouData } = useLocation();
  const navigate = useNavigate();

  if (!mouData) {
    return <Typography>No MoU data found</Typography>;
  }

  return (
    <Grid
      container
      spacing={4}
      sx={{ display: "flex", flexDirection: "column" }}
    >
      {/* Company Info */}
      <Grid item xs={12} md={6}>
        <Typography variant="h6" fontWeight="bold">
          Company Information
        </Typography>

        <Typography>
          <strong>Name:</strong> {mouData.companyId?.name}
        </Typography>
        <Typography>
          <strong>Email:</strong> {mouData.companyId?.contactEmail}
        </Typography>
        <Typography>
          <strong>Website:</strong> {mouData.companyId?.website}
        </Typography>
        <Typography>
          <strong>Address:</strong> {mouData.companyId?.address}
        </Typography>
        <Typography>
          <strong>API Public Key:</strong> {mouData.companyId?.apiPublicKey}
        </Typography>
      </Grid>

      {/* MoU Meta */}
      <Grid item xs={12}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography>
            <strong>Status:</strong>
          </Typography>
          <Chip
            label={mouData.status}
            color={mouData.status === "Accepted" ? "success" : "default"}
          />

          <Typography>
            <strong>Signed On:</strong>{" "}
            {mouData.signedAt
              ? new Date(mouData.signedAt).toLocaleDateString()
              : "-"}
          </Typography>
        </Stack>
      </Grid>

      {/* Uploaded Documents */}
      <Grid item xs={12}>
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
          MoU Documents
        </Typography>

        {mouData.mouDocs?.length > 0 ? (
          <Stack spacing={1}>
            {mouData.mouDocs.map((doc, index) => (
              <Stack
                key={index}
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <Typography>{doc.docName}</Typography>

                <Button
                  size="small"
                  variant="outlined"
                  onClick={() =>
                    window.open(`http://localhost:5001${doc.docURL}`, "_blank")
                  }
                >
                  View PDF
                </Button>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Typography color="text.secondary">No documents uploaded</Typography>
        )}
      </Grid>

      {/* Back */}
      <Grid item xs={12}>
        <Button
          variant="text"
          onClick={() =>
            navigate("/college/mousandindustrypartners/activepartners")
          }
        >
          ← Go Back
        </Button>
      </Grid>
    </Grid>
  );
};

export default Details;
