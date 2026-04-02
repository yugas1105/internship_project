import {
  Box,
  Typography,
  Avatar,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import { useSelector } from "react-redux";

const FacultyProfile = () => {
  const { userData } = useSelector((state) => state.user);

  return (
    <Box sx={{ display: "flex", justifyContent: "center",  }}>
      <Card sx={{ width: 400, p: 2, borderRadius: 3,  }}>
        <CardContent>

          {/* Profile Image */}
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            <Avatar
              src={userData?.profileImage}
              sx={{ width: 80, height: 80 }}
            />
          </Box>

          {/* Name */}
          <Typography variant="subtitle2">Name</Typography>
          <Typography>{userData?.name}</Typography>
          <Divider sx={{ my: 1 }} />

          {/* Email */}
          <Typography variant="subtitle2">Email</Typography>
          <Typography>{userData?.email}</Typography>
          <Divider sx={{ my: 1 }} />

          {/* Role */}
          <Typography variant="subtitle2">Role</Typography>
          <Typography>{userData?.role}</Typography>
          <Divider sx={{ my: 1 }} />

          {/* Phone */}
          <Typography variant="subtitle2">Phone</Typography>
          <Typography>{userData?.phone || "Not provided"}</Typography>
          <Divider sx={{ my: 1 }} />

          {/* Verified */}
          <Typography variant="subtitle2">Verified</Typography>
          <Typography color={userData?.verified ? "green" : "red"}>
            {userData?.verified ? "Yes " : "No "}
          </Typography>
          <Divider sx={{ my: 1 }} />

          {/* Created At */}
          {/* <Typography variant="subtitle2">Created At</Typography>
          <Typography>
            {new Date(userData?.createdAt).toLocaleString()}
          </Typography>
          <Divider sx={{ my: 1 }} /> */}

          {/* Updated At */}
          {/* <Typography variant="subtitle2">Last Updated</Typography>
          <Typography>
            {new Date(userData?.updatedAt).toLocaleString()}
          </Typography>
          <Divider sx={{ my: 1 }} /> */}

          {/* Soft Deleted */}
          {/* <Typography variant="subtitle2">Soft Deleted</Typography>
          <Typography>
            {userData?.softDeleted ? "Yes" : "No"}
          </Typography>
          <Divider sx={{ my: 1 }} /> */}

          {/* Meta (if exists) */}
          <Typography variant="subtitle2">Meta</Typography>
          <Typography>
            {userData?.meta ? JSON.stringify(userData.meta) : "N/A"}
          </Typography>

        </CardContent>
      </Card>
    </Box>
  );
};

export default FacultyProfile;