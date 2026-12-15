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
        display: "flex",
        height: "100vh",
        width: "100%",
      }}
    >
      {/* ================= LEFT SIDE ================= */}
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
          sx={{
            opacity: 0.8,
            textAlign: "center",
            maxWidth: 400,
          }}
        >
          Learn. Build. Grow. Your journey to success starts here 🚀
        </Typography>
      </Box>

      {/* ================= RIGHT SIDE ================= */}
      <Box
        sx={{
          flex: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f8fafc",
          overflowY: "auto",
          py: 3,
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
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {/* TITLE */}
            <Typography
              variant="h5"
              fontWeight={700}
              textAlign="center"
              color="#111827"
              sx={{ mb: 2 }}
            >
              Create an Account
            </Typography>

            {/* FULL NAME */}
            
            <TextField name="name" label="Full Name" size="small" fullWidth required />

            {/* EMAIL */}
            <TextField
              name="email"
              type="email"
              label="Email address"
              size="small"
              fullWidth
              required
            />

            {/* PHONE */}
            <TextField
              name="phone"
              type="tel"
              label="Phone Number"
              size="small"
              fullWidth
              required
            />

            {/* PASSWORD */}
            <TextField
              name="password"
              type="password"
              label="Password"
              size="small"
              fullWidth
              required
            />

            {/* ROLE + PROFILE IMAGE */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              {/* ROLE */}
              <FormControl>
                <FormLabel
                  sx={{
                    fontWeight: 600,
                    color: "#111827",
                    mb: 0.5,
                  }}
                >
                  Select Role
                </FormLabel>

                <RadioGroup row name="role">
                  <FormControlLabel
                    value="college"
                    control={<Radio />}
                    label="College"
                  />

                  <FormControlLabel
                    value="industry"
                    control={<Radio />}
                    label="Industry"
                  />
                </RadioGroup>
              </FormControl>

              {/* PROFILE IMAGE */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCamera />}
                  sx={{
                    textTransform: "none",
                    borderRadius: 2,
                    py: 1.2,
                    fontWeight: 500,
                    borderColor: "#e5e7eb",
                    backgroundColor: "#fff",
                    color: "#111827",
                    whiteSpace: "nowrap",

                    "&:hover": {
                      backgroundColor: "#f9fafb",
                      borderColor: "#d1d5db",
                      transform: "translateY(-1px)",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    },
                  }}
                >
                  {profileImage ? "Change Image" : "Choose Image"}

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => {
                      setProfileImage(e.target.files[0]);
                    }}
                  />
                </Button>
              </Box>
            </Box>

            {/* SELECTED IMAGE NAME */}
            {profileImage && (
              <Typography
                variant="caption"
                sx={{
                  textAlign: "right",
                  color: "#6b7280",
                  mt: -1,
                }}
              >
                {profileImage.name}
              </Typography>
            )}

            {/* SELECTED FILE */}
            {profileImage && (
              <Typography variant="caption" textAlign="center" color="#6b7280">
                {profileImage.name}
              </Typography>
            )}

            {/* REGISTER BUTTON */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={registerMutation.isPending}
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

                "&.Mui-disabled": {
                  background: "#a5c5ca",
                  color: "#fff",
                },
              }}
            >
              {registerMutation.isPending ? "Registering..." : "Register"}
            </Button>

            {/* LOGIN LINK */}
            <Typography textAlign="center" fontSize={14}>
              Already have an account?{" "}
              <span
                style={{
                  color: "#70a8b1",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
                onClick={() => navigate("/")}
                onMouseEnter={(e) =>
                  (e.target.style.textDecoration = "underline")
                }
                onMouseLeave={(e) => (e.target.style.textDecoration = "none")}
              >
                Login
              </span>
            </Typography>
          </Box>
        </Card>
      </Box>
    </Box>
  );
};

export default Register;

// import {
//   Avatar,
//   Box,
//   Button,
//   Card,
//   FormControl,
//   FormControlLabel,
//   FormLabel,
//   Radio,
//   RadioGroup,
//   TextField,
//   Typography,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import { registeruser } from "../apiCalls/UserApi.jsx";
// import { useMutation } from "@tanstack/react-query";
// import { useAlert } from "../components/CustomAlert.jsx";
// import { useState } from "react";
// import PhotoCamera from "@mui/icons-material/PhotoCamera";

// const Register = () => {
//   const navigate = useNavigate();
//   const { showAlert } = useAlert();
//   const [profileImage, setProfileImage] = useState(null);

//   const registerMutation = useMutation({
//     mutationFn: registeruser,

//     onSuccess: (response, variables) => {
//       showAlert("Registered Successfully!", "success");

//       const user = response?.data;

//       console.log("REGISTER RESPONSE USER:", user);

//       const userId = user?._id;
//       const userRole = user?.role;

//       const Name = variables.get("name");
//       const Phone = variables.get("phone");
//       const Email = variables.get("email");

//       if (userRole === "college") {
//         navigate("/registercollege", {
//           state: { userId, Name, Phone, Email },
//         });
//       } else if (userRole === "industry") {
//         navigate("/registerindustry", {
//           state: { userId, Name, Phone, Email },
//         });
//       } else {
//         console.warn("Unknown role:", userRole);
//         navigate("/");
//       }
//     },

//     onError: (error) => {
//       const backendMsg =
//         error?.response?.data?.message ||
//         error.message ||
//         "Registration failed";

//       showAlert(backendMsg, "error");
//     },
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const formData = new FormData(form);

//     if (profileImage) {
//       formData.append("profileImage", profileImage);
//     }

//     registerMutation.mutate(formData);
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         width: "100%",
//         display: "flex",
//         flexDirection: { xs: "column", md: "row" },
//       }}
//     >
//       {/* ================= LEFT SIDE ================= */}
//       <Box
//         sx={{
//           width: { xs: "100%", md: "60%" },
//           minHeight: { xs: "30vh", md: "100vh" },
//           display: { xs: "none", md: "flex" },
//           flexDirection: "column",
//           justifyContent: "center",
//           alignItems: "center",
//           backgroundColor: "#0A2342",
//           color: "white",
//           p: 6,
//           boxSizing: "border-box",
//         }}
//       >
//         <Typography
//           variant="h2"
//           fontWeight={700}
//           mb={2}
//           sx={{
//             letterSpacing: "1px",
//           }}
//         >
//           Prashikshan
//         </Typography>

//         <Typography
//           variant="h6"
//           sx={{
//             opacity: 0.85,
//             textAlign: "center",
//             maxWidth: 450,
//             lineHeight: 1.6,
//           }}
//         >
//           Learn. Build. Grow.
//           <br />
//           Your journey to success starts here 🚀
//         </Typography>
//       </Box>

//       {/* ================= RIGHT SIDE ================= */}
//       <Box
//         sx={{
//           width: { xs: "100%", md: "50%" },
//           minHeight: "100vh",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           backgroundColor: "#bcc6e3",
//           p: { xs: 2, sm: 4 },
//           boxSizing: "border-box",
//         }}
//       >
//         <Card
//           sx={{
//             width: "100%",
//             maxWidth: 450,
//             p: { xs: 2, sm: 3 },
//             borderRadius: "12px",
//             boxShadow: "0 4px 25px rgba(0,0,0,0.18)",
//             boxSizing: "border-box",
//           }}
//         >
//           <Typography
//             variant="h5"
//             sx={{
//               textAlign: "center",
//               fontWeight: "bold",
//               mb: 3,
//               color: "#0F172A",
//             }}
//           >
//             Create an Account
//           </Typography>

//           <Box
//             component="form"
//             onSubmit={handleSubmit}
//             sx={{
//               display: "flex",
//               flexDirection: "column",
//               gap: 2.3,
//             }}
//           >
//             {/* NAME */}
//             <TextField
//               size="small"
//               name="name"
//               label="Full Name"
//               fullWidth
//               required
//               sx={{
//                 "& .MuiOutlinedInput-root": {
//                   "& fieldset": {
//                     borderColor: "#0F172A",
//                   },
//                   "&:hover fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                   "&.Mui-focused fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                 },
//                 "& .MuiInputLabel-root": {
//                   color: "#0F172A",
//                 },
//                 "& .MuiInputLabel-root.Mui-focused": {
//                   color: "#014e2f",
//                 },
//               }}
//             />

//             {/* EMAIL */}
//             <TextField
//               size="small"
//               name="email"
//               type="email"
//               label="Email"
//               fullWidth
//               required
//               sx={{
//                 "& .MuiOutlinedInput-root": {
//                   "& fieldset": {
//                     borderColor: "#0F172A",
//                   },
//                   "&:hover fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                   "&.Mui-focused fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                 },
//                 "& .MuiInputLabel-root": {
//                   color: "#0F172A",
//                 },
//                 "& .MuiInputLabel-root.Mui-focused": {
//                   color: "#014e2f",
//                 },
//               }}
//             />

//             {/* PHONE */}
//             <TextField
//               size="small"
//               name="phone"
//               type="tel"
//               label="Phone Number"
//               fullWidth
//               required
//               sx={{
//                 "& .MuiOutlinedInput-root": {
//                   "& fieldset": {
//                     borderColor: "#0F172A",
//                   },
//                   "&:hover fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                   "&.Mui-focused fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                 },
//                 "& .MuiInputLabel-root": {
//                   color: "#0F172A",
//                 },
//                 "& .MuiInputLabel-root.Mui-focused": {
//                   color: "#014e2f",
//                 },
//               }}
//             />

//             {/* PASSWORD */}
//             <TextField
//               size="small"
//               name="password"
//               type="password"
//               label="Password"
//               fullWidth
//               required
//               sx={{
//                 "& .MuiOutlinedInput-root": {
//                   "& fieldset": {
//                     borderColor: "#0F172A",
//                   },
//                   "&:hover fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                   "&.Mui-focused fieldset": {
//                     borderColor: "#014e2f",
//                   },
//                 },
//                 "& .MuiInputLabel-root": {
//                   color: "#0F172A",
//                 },
//                 "& .MuiInputLabel-root.Mui-focused": {
//                   color: "#014e2f",
//                 },
//               }}
//             />

//             {/* ROLE */}
//             <FormControl>
//               <FormLabel
//                 sx={{
//                   fontWeight: "bold",
//                   color: "#0F172A",
//                   mb: 0.5,
//                 }}
//               >
//                 Select Role
//               </FormLabel>

//               <RadioGroup row name="role">
//                 <FormControlLabel
//                   value="college"
//                   control={
//                     <Radio
//                       sx={{
//                         color: "#0F172A",
//                         "&.Mui-checked": {
//                           color: "#70a8b1",
//                         },
//                       }}
//                     />
//                   }
//                   label="College"
//                 />

//                 <FormControlLabel
//                   value="industry"
//                   control={
//                     <Radio
//                       sx={{
//                         color: "#0F172A",
//                         "&.Mui-checked": {
//                           color: "#70a8b1",
//                         },
//                       }}
//                     />
//                   }
//                   label="Industry"
//                 />
//               </RadioGroup>
//             </FormControl>

//             {/* PROFILE IMAGE */}
//             <Box
//               sx={{
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 gap: 1,
//               }}
//             >
//               <Button
//                 variant="outlined"
//                 component="label"
//                 startIcon={<PhotoCamera />}
//                 sx={{
//                   color: "#0F172A",
//                   borderColor: "#0F172A",
//                   "&:hover": {
//                     borderColor: "#70a8b1",
//                     backgroundColor: "rgba(112,168,177,0.08)",
//                   },
//                 }}
//               >
//                 Choose Profile Image

//                 <input
//                   type="file"
//                   hidden
//                   accept="image/*"
//                   onChange={(e) => {
//                     setProfileImage(e.target.files[0]);
//                   }}
//                 />
//               </Button>

//               {profileImage && (
//                 <Typography
//                   variant="caption"
//                   sx={{
//                     color: "#475569",
//                   }}
//                 >
//                   {profileImage.name}
//                 </Typography>
//               )}
//             </Box>

//             {/* REGISTER BUTTON */}
//             <Button
//               variant="contained"
//               type="submit"
//               fullWidth
//               disabled={registerMutation.isPending}
//               sx={{
//                 backgroundColor: "#70a8b1",
//                 color: "#f4f7ff",
//                 fontWeight: "bold",
//                 borderRadius: "10px",
//                 py: 1.2,
//                 transition: "0.3s",

//                 "&:hover": {
//                   backgroundColor: "#5d969f",
//                   transform: "translateY(-2px)",
//                   boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
//                 },
//               }}
//             >
//               {registerMutation.isPending ? "Registering..." : "Register"}
//             </Button>

//             {/* LOGIN */}
//             <Typography
//               variant="caption"
//               onClick={() => navigate("/")}
//               sx={{
//                 textAlign: "center",
//                 color: "#0F172A",
//                 cursor: "pointer",

//                 "&:hover": {
//                   textDecoration: "underline",
//                   color: "#70a8b1",
//                 },
//               }}
//             >
//               Already have an account? Login here
//             </Typography>
//           </Box>
//         </Card>
//       </Box>
//     </Box>
//   );
// };

// export default Register;
