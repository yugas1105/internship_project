import { useState } from "react";
import {
  Box,
  Paper,
  Grid,
  Typography,
  Avatar,
  Divider,
  Button,
  List,
  ListItem,
  MenuItem,
} from "@mui/material";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Chip from "@mui/material/Chip";
import CloudUpload from "@mui/icons-material/CloudUpload";
import { useSelector } from "react-redux";
import { useAlert } from "../../components/CustomAlert.jsx";
import {
  uploadStudentDocuments,
  updateStudentSkills,
} from "../../apiCalls/StudentApi.jsx";
import EditIcon from "@mui/icons-material/Edit";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import IconButton from "@mui/material/IconButton";
import { updateStudentProfileImage } from "../../apiCalls/UserApi.jsx";
import { useDispatch } from "react-redux";
import { loginUser } from "../../reduxwork/UserSlice.jsx";

const StudentProfile = () => {
  const { userData } = useSelector((state) => state.user);
  const { showAlert } = useAlert();
  const [showUploadUI, setShowUploadUI] = useState(false);
  const studentData = userData?.profileKey;
  const dispatch = useDispatch();

  const [profileImage, setProfileImage] = useState(
    userData?.profileImage || "",
  );
  const [imageUploading, setImageUploading] = useState(false);

  const [skills, setSkills] = useState(
    studentData?.skills?.map((s) => s.name) || [],
  );
  const [skillLevel, setSkillLevel] = useState("Beginner");
  const [isEditingSkills, setIsEditingSkills] = useState(false);

  const [files, setFiles] = useState([]);
  const [uploadedDocs, setUploadedDocs] = useState(
    studentData?.documents || [],
  );
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    if (!files.length) {
      showAlert("Please select files first", "warning");
      return;
    }

    try {
      setLoading(true);

      const res = await uploadStudentDocuments(
        studentData._id,
        studentData.enrollmentNumber,
        files,
      );

      setUploadedDocs(res.documents);
      setFiles([]);
      showAlert("Documents uploaded successfully", "success");
    } catch (err) {
      showAlert(err?.response?.data?.message || "Upload failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleProfileImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setImageUploading(true);

      const res = await updateStudentProfileImage(userData._id, file);

      setProfileImage(res.user.profileImage);
      dispatch(loginUser(res.user));
      showAlert("Profile image updated", "success");
    } catch (err) {
      showAlert("Failed to update profile image", "error");
    } finally {
      setImageUploading(false);
    }
  };

  const formatDate = (dateString) =>
    dateString
      ? new Date(dateString).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-";

  const staticSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "Express.js",
    "Java",
    "Python",
    "DevOps",
  ];

  const handleSaveSkills = async () => {
    try {
      const formattedSkills = skills.map((skill) => ({
        name: skill,
        level: skillLevel,
      }));

      await updateStudentSkills(studentData._id, formattedSkills);

      showAlert("Skills updated successfully", "success");
    } catch (error) {
      showAlert("Failed to update skills", "error");
    }
  };

  return (
    <Box>
      <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
        <Grid container spacing={4}>
          <Grid
            item
            xs={12}
            md={3}
            sx={{
              textAlign: "center",
            }}
          >
            <Box sx={{ position: "relative", width: 110, mx: "auto" }}>
              <Avatar
                src={
                  profileImage
                    ? `http://localhost:5001/${profileImage}`
                    : ""
                }
                sx={{
                  width: 110,
                  height: 110,
                  bgcolor: "primary.main",
                  fontSize: 40,
                }}
              >
                {!profileImage && userData?.name?.charAt(0)}
              </Avatar>

              {!profileImage && (
                <IconButton
                  component="label"
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    bgcolor: "background.paper",
                    boxShadow: 2,
                    "&:hover": { bgcolor: "primary.light" },
                  }}
                  disabled={imageUploading}
                >
                  <PhotoCamera fontSize="small" />

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleProfileImageChange}
                  />
                </IconButton>
              )}
            </Box>

            <Typography fontWeight={700} mt={2}>
              {userData?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {studentData?.program}
            </Typography>
          </Grid>

          <Grid item xs={12} md={9}>
            <Typography variant="h5" fontWeight={700} mb={2}>
              Student Profile
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Typography fontWeight={600}>Personal Information</Typography>

            <Grid container spacing={15} mt={1}>
              <Grid item xs={6}>
                <Typography variant="caption">Email</Typography>
                <Typography>{userData?.email}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography variant="caption">Mobile</Typography>
                <Typography>{userData?.phone}</Typography>
              </Grid>

              <Grid item xs={12}>
                <Typography variant="caption">Date of Birth</Typography>
                <Typography>{formatDate(studentData?.dob)}</Typography>
              </Grid>

              <Grid item xs={12}>
                <Typography variant="caption">Gender</Typography>
                <Typography>{studentData?.gender}</Typography>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography fontWeight={600}>Academic Information</Typography>

            <Grid container spacing={15} mt={1}>
              <Grid item xs={6}>
                <Typography variant="caption">Enrollment No</Typography>
                <Typography>{studentData?.enrollmentNumber}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography variant="caption">Department</Typography>
                <Typography>{studentData?.department}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography variant="caption">Year</Typography>
                <Typography>{studentData?.year}</Typography>
              </Grid>

              <Grid item xs={6}>
                <Typography variant="caption">Program</Typography>
                <Typography>{studentData?.program}</Typography>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />
            <Typography fontWeight={600} mb={1}>
              Skills
            </Typography>

            {!isEditingSkills && (
              <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
                {skills.length > 0 ? (
                  skills.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      variant="outlined"
                      color="primary"
                    />
                  ))
                ) : (
                  <Typography color="text.secondary">
                    No skills added
                  </Typography>
                )}

                <EditIcon
                  sx={{
                    cursor: "pointer",
                    color: "text.secondary",
                    ml: 1,
                    fontSize: "20px",
                    "&:hover": { color: "primary.main" },
                  }}
                  onClick={() => setIsEditingSkills(true)}
                />
              </Box>
            )}

            {isEditingSkills && (
              <>
                <Autocomplete
                  multiple
                  freeSolo
                  options={staticSkills}
                  value={skills}
                  onChange={(event, newValue) => {
                    setSkills([...new Set(newValue)]);
                  }}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        label={option}
                        {...getTagProps({ index })}
                        key={option}
                      />
                    ))
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select or Add Skills"
                      placeholder="Type and press Enter"
                    />
                  )}
                  sx={{ width: 450 }}
                />

                <Box mt={2} display="flex" gap={2} alignItems="center">
                  <TextField
                    select
                    label="Skill Level"
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value)}
                    size="small"
                    sx={{ width: 200 }}
                  >
                    <MenuItem value="Beginner">Beginner</MenuItem>
                    <MenuItem value="Intermediate">Intermediate</MenuItem>
                    <MenuItem value="Advanced">Advanced</MenuItem>
                  </TextField>

                  <Button
                    variant="contained"
                    onClick={async () => {
                      await handleSaveSkills();
                      setIsEditingSkills(false);
                    }}
                  >
                    Save Skills
                  </Button>

                  <Button
                    variant="text"
                    color="secondary"
                    onClick={() => setIsEditingSkills(false)}
                  >
                    Cancel
                  </Button>
                </Box>
              </>
            )}

            <Divider sx={{ my: 3 }} />

            <Typography fontWeight={600} mb={2}>
              Documents
            </Typography>

            {/* CASE: Documents uploaded */}
            {uploadedDocs.length > 0 && (
              <>
                <Typography fontWeight={500} color="success.main" mb={2}>
                  Your documents are uploaded
                </Typography>

                {/* <Grid container spacing={2}>
                  {uploadedDocs.map((doc, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: "1px solid #E5E7EB",
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                          height: 64,
                          transition: "all 0.2s ease",
                          "&:hover": {
                            borderColor: "primary.main",
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      >
                        <InsertDriveFileIcon
                          color="primary"
                          sx={{ fontSize: 28 }}
                        />

                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 500,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {doc}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid> */}
              </>
            )}

            {/* CASE 2: No documents yet & upload UI not opened */}
            {uploadedDocs.length === 0 && !showUploadUI && (
              <Typography
                color="text.secondary"
                sx={{
                  cursor: "pointer",
                  textDecoration: "underline",
                  color: "#b42828ff",
                }}
                onClick={() => setShowUploadUI(true)}
              >
                No Documents Uploaded
              </Typography>
            )}

            {/* CASE 3: Upload UI visible */}
            {uploadedDocs.length === 0 && showUploadUI && (
              <>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUpload />}
                  sx={{ mr: 2 }}
                >
                  Select Documents
                  <input
                    type="file"
                    hidden
                    multiple
                    accept=".png,.jpg,.jpeg"
                    onChange={handleFileChange}
                  />
                </Button>

                <Button
                  variant="contained"
                  disabled={loading}
                  onClick={handleUpload}
                >
                  {loading ? "Uploading..." : "Upload"}
                </Button>
              </>
            )}
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default StudentProfile;
