import {
  Box,
  Button,
  Card,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useDispatch } from "react-redux";
import { loginUser } from "../reduxwork/UserSlice.jsx";
import { loginuser } from "../apiCalls/UserApi.jsx";
import { useAlert } from "../components/CustomAlert.jsx";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showAlert } = useAlert();

  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const loginData = Object.fromEntries(formData.entries());

    try {
      const res = await loginuser(loginData);

      const user = res.data;

      dispatch(loginUser(user));

      // role-based navigation
      if (user.role === "student") navigate("/student");
      else if (user.role === "faculty") navigate("/faculty");
      else if (user.role === "college") navigate("/college");
      else if (user.role === "industry") navigate("/industry");
      else navigate("/");
    } catch (error) {
      console.log(error);
      showAlert("Login failed", "error");
    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* LEFT SIDE */}
      <Box
        sx={{
          flex: 2,
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#0A2342",
          color: "white",
          p: 6,
        }}
      >
        <Typography variant="h3" fontWeight={700} mb={2}>
          Prashikshan
        </Typography>

        <Typography
          variant="h6"
          sx={{ opacity: 0.8, textAlign: "center", maxWidth: 400 }}
        >
          Learn. Build. Grow. Your journey to success starts here 🚀
        </Typography>
      </Box>

      {/* RIGHT SIDE */}
      <Box
        sx={{
          flex: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f8fafc",
        }}
      >
        <Card
          sx={{
            width: 440,
            p: 4,
            borderRadius: 4,
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          }}
        >
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            {/* Title */}
            <Typography
              variant="h5"
              fontWeight={700}
              textAlign="center"
              color="#111827"
              sx={{ mb: 2 }}
            >
              Welcome Back 👋
            </Typography>

            {/* Email */}
            <TextField name="email" label="Email address" fullWidth />

            {/* Password */}
            <TextField
              type={showPassword ? "text" : "password"}
              name="password"
              label="Password"
              fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Options */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 10,
              }}
            >
              <Typography sx={{ cursor: "pointer",fontSize:12, }}>Remember me</Typography>
              <Typography
                sx={{
                  cursor: "pointer",
                  color: "#70a8b1",
                  fontWeight: 180,
                  fontSize:12,
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                Forgot password?
              </Typography>
            </Box>

            {/* Login Button */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                py: 1.2,
                borderRadius: 2,
                fontWeight: 600,
                background: "#70a8b1",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                },
              }}
            >
              Login
            </Button>

            {/* Divider */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Box sx={{ flex: 1, height: 1, bgcolor: "#e5e7eb" }} />
              <Typography variant="caption">OR</Typography>
              <Box sx={{ flex: 1, height: 1, bgcolor: "#e5e7eb" }} />
            </Box>

            {/* Google Button */}
            <Button
              fullWidth
              variant="outlined"
              sx={{
                textTransform: "none",
                borderRadius: 2,
                py: 1.2,
                fontWeight: 500,
                display: "flex",
                gap: 1.5,
                justifyContent: "center",
                alignItems: "center",
                borderColor: "#e5e7eb",
                backgroundColor: "#fff",
                color: "#111827",
                "&:hover": {
                  backgroundColor: "#f9fafb",
                  borderColor: "#d1d5db",
                  transform: "translateY(-1px)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                },
              }}
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="google"
                style={{ width: 20, height: 20 }}
              />
              Continue with Google
            </Button>

            {/* Register */}
            <Typography textAlign="center" fontSize={14}>
              Don’t have an account?{" "}
              <span
                style={{
                  color: "#70a8b1",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
                onClick={() => navigate("/register")}
                onMouseEnter={(e) =>
                  (e.target.style.textDecoration = "underline")
                }
                onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
              >
                Register
              </span>
            </Typography>
          </Box>
        </Card>
      </Box>
    </Box>
  );
};

export default Login;
