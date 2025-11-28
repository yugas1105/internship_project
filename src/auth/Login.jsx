import { Box, Button, Card, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useDispatch } from "react-redux";
import { loginUser } from "../reduxwork/UserSlice.jsx";
import { useNavigate } from "react-router-dom";

// import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatcher = useDispatch();
  const navigate = useNavigate();

  const loginUserData = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const loginData = Object.fromEntries(formData.entries());

    try {
      const result = await axios.post(
        `http://localhost:5001/api/dologin`,
        loginData
      );
      let { data } = result.data;
      dispatcher(loginUser(data));

      const roleRoutes = {
        student: "/student",
        faculty: "/faculty",
        college: "/college",
        industry: "/industry",
        govt: "/govt",
      };

      const redirectPath = roleRoutes[data.role] || "/";
      navigate(redirectPath);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#a4a6acff", // navy background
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
          onSubmit={loginUserData}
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
            type="password"
            name="password"
            label="Enter password"
            variant="outlined"
            fullWidth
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
                backgroundColor: "#014e2fff",
                color: "#f4f7ffff",
                fontWeight: "bold",
                width: "120px",
                "&:hover": { backgroundColor: "#FACC15" },
              }}
            >
              Login
            </Button>
          </Box>

          <Typography
            variant="caption"
            // onClick={() => navigator("/register")}
            sx={{
              textAlign: "center",
              color: "#0F172A",
              cursor: "pointer",
              fontWeight: "bold",
              "&:hover": { textDecoration: "underline", color: "#FCD34D" },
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
