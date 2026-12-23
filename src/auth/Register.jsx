import {
  Avatar,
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
import { useState } from "react";
import PhotoCamera from "@mui/icons-material/PhotoCamera";

const Register = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const [profileImage, setProfileImage] = useState(null);

  const registerMutation = useMutation({
    mutationFn: registeruser,
    onSuccess: (response, variables) => {
      showAlert("Registered Successfully!", "success");

      const user = response?.data;

      console.log("REGISTER RESPONSE USER:", user);

      const userId = user?._id;
      const userRole = user?.role;

      const Name = variables.get("name");
      const Phone = variables.get("phone");
      const Email = variables.get("email");

      if (userRole === "college") {
        navigate("/registercollege", {
          state: { userId, Name, Phone, Email },
        });
      } else if (userRole === "industry") {
        navigate("/registerindustry", {
          state: { userId, Name, Phone, Email },
        });
      } else {
        console.warn("Unknown role:", userRole);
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

    const form = e.currentTarget;
    const formData = new FormData(form);

    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    registerMutation.mutate(formData);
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
          padding: "15px 20px 15px 20px",
          borderRadius: "8px",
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
            gap: 2.3,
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

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              variant="outlined"
              component="label"
              startIcon={<PhotoCamera />}
            >
              Choose Profile Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => setProfileImage(e.target.files[0])}
              />
            </Button>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              variant="contained"
              type="submit"
              fullWidth
              sx={{
                backgroundColor: "#70a8b1",
                color: "#f4f7ffff",
                fontWeight: "bold",
                // py: 1.2,
                borderRadius: "10px",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                }
                // "&:hover": { backgroundColor: "#098c2aff" },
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
              "&:hover": { textDecoration: "underline", color: "#70a8b1" },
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
