import { Box, Button, Card, TextField, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { loginUser } from "../reduxwork/UserSlice.jsx";
import { useNavigate } from "react-router-dom";
import { loginuser } from "../apiCalls/UserApi.jsx";
import { useMutation } from "@tanstack/react-query";
import { useAlert } from "../components/CustomAlert.jsx";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";

// import Register from "./Register.jsx";

const Login = () => {
  const dispatcher = useDispatch();
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: loginuser,
    onSuccess: (response) => {
      const user = response.data;
      const userRole = user.role;

      dispatcher(loginUser(user));

      const roleRoutes = {
        student: "/student",
        faculty: "/faculty",
        college: "/college",
        industry: "/industry",
        govt: "/govt",
      };

      navigate(roleRoutes[userRole] || "/govt");
      showAlert("Login Successfull", "success");
    },
    onError: (error) => {
      const backendMsg =
        error?.response?.data?.message || error.message || "Login failed";
      showAlert(backendMsg, "error");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const loginData = Object.fromEntries(formData.entries());

    loginMutation.mutate(loginData);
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
          borderRadius: "16px",
          width: 400,
          p: 3,
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              color: "#0F172A", // navy heading
              textAlign: "center",
              mb: 1,
            }}
          >
            User Login
          </Typography>

          <TextField
            type="email"
            name="email"
            label="Enter your email"
            variant="outlined"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#0F172A",
                "& fieldset": { borderColor: "#0F172A" },
                "&:hover fieldset": { borderColor: "#014e2fff" },
                "&.Mui-focused fieldset": { borderColor: "#014e2fff" },
              },
              "& .MuiInputLabel-root": { color: "#0F172A" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#014e2fff" },
            }}
          />

          <TextField
            type={showPassword ? "text" : "password"}
            name="password"
            label="Enter password"
            variant="outlined"
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#0F172A",
                "& fieldset": { borderColor: "#0F172A" },
                "&:hover fieldset": { borderColor: "#014e2fff" },
                "&.Mui-focused fieldset": { borderColor: "#014e2fff" },
              },
              "& .MuiInputLabel-root": { color: "#014e2fff" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#014e2fff" },
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#010b4eff",
                color: "#f4f7ffff",
                fontWeight: "bold",
                width: "120px",
                "&:hover": { backgroundColor: "#098c2aff" },
              }}
            >
              Login
            </Button>
          </Box>

          <Typography
            variant="caption"
            onClick={() => navigate("/register")}
            sx={{
              textAlign: "center",
              color: "#0F172A",
              cursor: "pointer",
              fontWeight: "bold",
              "&:hover": { textDecoration: "underline", color: "#6279ffff" },
            }}
          >
            Don't have an account? Register here
          </Typography>
        </Box>
      </Card>
    </Box>
  );
};

export default Login;
