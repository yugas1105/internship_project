import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Box,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import FormatIndentIncreaseIcon from "@mui/icons-material/FormatIndentIncrease";
import FormatIndentDecreaseIcon from "@mui/icons-material/FormatIndentDecrease";
// import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PersonIcon from "@mui/icons-material/Person";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  collegeMenuItems,
  facultyMenuItems,
  govtMenuItems,
  industryMenuItems,
  studentMenuItems,
} from "../utils/MenuItemList.jsx";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../reduxwork/UserSlice.jsx";

const drawerWidth = 240;

const MainLayout = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(true);
  const [openSubMenus, setOpenSubMenus] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userData } = useSelector((state) => state.user);

  const toggleDrawer = () => setOpen((prev) => !prev);

  const handleSubMenuClick = (key) => {
    setOpenSubMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const avatarMenuOpen = Boolean(anchorEl);

  let finalMenuItems = [];
  if (userData?.role === "student") finalMenuItems = studentMenuItems;
  else if (userData?.role === "faculty") finalMenuItems = facultyMenuItems;
  else if (userData?.role === "college") finalMenuItems = collegeMenuItems;
  else if (userData?.role === "industry") finalMenuItems = industryMenuItems;
  else if (userData?.role === "govt") finalMenuItems = govtMenuItems;

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={toggleDrawer}>
            {open ? <FormatIndentDecreaseIcon /> : <FormatIndentIncreaseIcon />}
          </IconButton>

          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Prashikshan
          </Typography>

          <IconButton color="inherit">
            <Badge badgeContent={5} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* <Avatar
            sx={{ ml: 2, cursor: "pointer" }}
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            <PersonOutlineIcon />
          </Avatar> */}

          <Avatar
            sx={{ ml: 2, cursor: "pointer" }}
            onClick={(e) => setAnchorEl(e.currentTarget)}
            src={
              userData?.profileImage
                ? `http://localhost:5001/${userData.profileImage}`
                : ""
            }
          >
            {!userData?.profileImage && userData?.name?.charAt(0)}
          </Avatar>

          <Menu
            anchorEl={anchorEl}
            open={avatarMenuOpen}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem
              onClick={() => {
                navigate("profile");
                setAnchorEl(null);
              }}
            >
              <PersonIcon fontSize="small" sx={{ mr: 1 }} />
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                navigate("/setting");
                setAnchorEl(null);
              }}
            >
              <SettingsIcon fontSize="small" sx={{ mr: 1 }} />
              Settings
            </MenuItem>
            <MenuItem
              onClick={() => {
                dispatch(logoutUser());
                navigate("/");
                setAnchorEl(null);
              }}
            >
              <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="persistent"
        open={open}
        sx={{
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: open ? drawerWidth : 0,
            overflowX: "hidden",
            boxSizing: "border-box",
            top: 64,
            height: `calc(100vh - ${theme.mixins.toolbar.minHeight}px)`,
            transition: theme.transitions.create("width", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.standard,
            }),
          },
        }}
      >
        <List>
          {finalMenuItems.map((item) => (
            <React.Fragment key={item.text}>
              {item.children ? (
                <>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => handleSubMenuClick(item.text)}
                    >
                      <ListItemText primary={item.text} />
                      {openSubMenus[item.text] ? (
                        <ExpandLess />
                      ) : (
                        <ExpandMore />
                      )}
                    </ListItemButton>
                  </ListItem>
                  <Collapse in={openSubMenus[item.text]} unmountOnExit>
                    <List disablePadding>
                      {item.children.map((child) => (
                        <ListItem key={child.path} disablePadding>
                          <ListItemButton
                            component={Link}
                            to={child.path}
                            selected={location.pathname === child.path}
                            sx={{ pl: 4 }}
                          >
                            <ListItemText primary={child.text} />
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </>
              ) : (
                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    to={item.path}
                    selected={location.pathname === item.path}
                  >
                    <ListItemText primary={item.text} />
                  </ListItemButton>
                </ListItem>
              )}
            </React.Fragment>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 0,
          ml: open ? `${drawerWidth}px` : 0,
          transition: theme.transitions.create("margin", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.standard,
          }),
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
