import { Box, Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f9fafb",
        px: 2,
      }}
    >
      <Stack
        spacing={3}
        alignItems="center"
        textAlign="center"
        sx={{
          maxWidth: 420,

          animation: "fadeSlide 0.6s ease-out",

          "@keyframes fadeSlide": {
            from: {
              opacity: 0,
              transform: "translateY(30px)",
            },
            to: {
              opacity: 1,
              transform: "translateY(0)",
            },
          },
        }}
      >
        <Typography
          sx={{
            fontSize: "120px",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1,

            // 🔥 floating animation
            animation: "float 3s ease-in-out infinite",

            "@keyframes float": {
              "0%": { transform: "translateY(0px)" },
              "50%": { transform: "translateY(-10px)" },
              "100%": { transform: "translateY(0px)" },
            },
          }}
        >
          404
        </Typography>

        <Typography variant="h5" fontWeight={600}>
          Page not found
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Sorry, we couldn’t find the page you’re looking for.
        </Typography>

        <Stack direction="row" spacing={2} mt={2}>
          <Button
            variant="contained"
            onClick={() => navigate("/")}
            sx={{
              px: 3,
              borderRadius: 2,
              background: "#4f46e5",
              textTransform: "none",
              fontWeight: 500,
              transition: "0.3s",

              "&:hover": {
                background: "#4338ca",
                transform: "translateY(-2px) scale(1.02)",
                boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
              },
            }}
          >
            Go Home
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            sx={{
              px: 3,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 500,
              transition: "0.3s",

              "&:hover": {
                transform: "translateY(-2px)",
              },
            }}
          >
            Go Back
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PageNotFound;