import {
  Box,
  Button,
  Card,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { registeruser } from "../apiCalls/UserApi.jsx";
import { useMutation } from "@tanstack/react-query";
import { useAlert } from "../components/CustomAlert.jsx";

const Register = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const registerMutation = useMutation({
    mutationFn: registeruser,
    onSuccess: (response, variables) => {
      showAlert("Registered Successfully!", "success");

      const userRole = variables.role;
      const Name = variables.name;
      const Phone = variables.phone;
      const Email = variables.email;

      if (userRole === "college") {
        const facultyId = response?.user?._id;
        navigate("/registercollege", {
          state: { facultyId, Name, Phone, Email },
        });
      } else if (userRole === "industry") {
        const industryId = response?.user?._id;
        navigate("/registerindustry", {
          state: { industryId, Name, Phone, Email },
        });
      } else {
        navigate("/");
      }
    },
    onError: (error) => {
      const backendMsg =
        error?.response?.data?.message ||
        error.message ||
        "Registration failed";
      showAlert(backendMsg, "error");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const reqFormData = Object.fromEntries(formData.entries());

    registerMutation.mutate(reqFormData);
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#bcc6e3ff",
      }}
    >
      <Card
        sx={{
          width: 450,
          p: 4,
          borderRadius: "18px",
          boxShadow: "0 4px 25px rgba(0,0,0,0.18)",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            mb: 3,
            color: "#0F172A",
          }}
        >
          Create an Account
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
          }}
        >
          <TextField
            size="small"
            name="name"
            label="Full Name"
            fullWidth
            required
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#0F172A" },
                "&:hover fieldset": { borderColor: "#014e2fff" },
                "&.Mui-focused fieldset": { borderColor: "#014e2fff" },
              },
              "& .MuiInputLabel-root": { color: "#0F172A" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#014e2fff" },
            }}
          />

          <TextField
            size="small"
            name="email"
            type="email"
            label="Email"
            fullWidth
            required
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#0F172A" },
                "&:hover fieldset": { borderColor: "#014e2fff" },
                "&.Mui-focused fieldset": { borderColor: "#014e2fff" },
              },
              "& .MuiInputLabel-root": { color: "#0F172A" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#014e2fff" },
            }}
          />

          <TextField
            size="small"
            name="phone"
            type="number"
            label="Phone Number"
            fullWidth
            required
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#0F172A" },
                "&:hover fieldset": { borderColor: "#014e2fff" },
                "&.Mui-focused fieldset": { borderColor: "#014e2fff" },
              },
              "& .MuiInputLabel-root": { color: "#0F172A" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#014e2fff" },
            }}
          />

          <TextField
            size="small"
            name="password"
            type="password"
            label="Password"
            fullWidth
            required
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#0F172A" },
                "&:hover fieldset": { borderColor: "#014e2fff" },
                "&.Mui-focused fieldset": { borderColor: "#014e2fff" },
              },
              "& .MuiInputLabel-root": { color: "#0F172A" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#014e2fff" },
            }}
          />

          <FormControl>
            <FormLabel sx={{ fontWeight: "bold", color: "#0F172A" }}>
              Select Role
            </FormLabel>
            <RadioGroup row name="role">
              <FormControlLabel
                value="college"
                control={<Radio sx={{ color: "#0F172A" }} />}
                label="College"
              />
              <FormControlLabel
                value="industry"
                control={<Radio sx={{ color: "#0F172A" }} />}
                label="Industry"
              />
            </RadioGroup>
          </FormControl>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
            <Button
              variant="contained"
              type="submit"
              fullWidth
              sx={{
                backgroundColor: "#010b4eff",
                color: "#f4f7ffff",
                fontWeight: "bold",
                py: 1.2,
                borderRadius: "10px",
                "&:hover": { backgroundColor: "#098c2aff" },
              }}
            >
              Register
            </Button>
          </Box>

          <Typography
            variant="caption"
            onClick={() => navigate("/")}
            sx={{
              textAlign: "center",
              color: "#0F172A",
              cursor: "pointer",
              mt: 1,
              "&:hover": { textDecoration: "underline", color: "#FCD34D" },
            }}
          >
            Already have an account? Login here
          </Typography>
        </Box>
      </Card>
    </Box>
  );
};

export default Register;
