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
  ListItemIcon,
  ListItemText,
  Collapse,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Box,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import DashboardIcon from "@mui/icons-material/Dashboard";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline"; // For default avatar icon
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
const collapsedDrawerWidth = 0; // Approximate collapsed width

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`, // Initial margin to hide drawer
    ...(open && {
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0, // When open, no margin
    }),
  })
);

const AppBarStyled = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  width: `calc(100% - ${collapsedDrawerWidth}px)`, // Default width (collapsed)

  marginLeft: collapsedDrawerWidth,
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

const MainLayout = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false); // Controls if drawer is open (expanded) or closed (collapsed)
  const [openSubMenus, setOpenSubMenus] = useState({}); // To manage collapsible list items
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  let { userData } = useSelector((state) => state.user);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleSubMenuClick = (key) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Avatar Menu State
  const [anchorEl, setAnchorEl] = useState(null);
  const avatarMenuOpen = Boolean(anchorEl);
  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleAvatarClose = () => {
    setAnchorEl(null);
  };

  // console.log("ROLE",userData);
  let finalMenuItems = [];
  if (userData?.role === "student") {
    finalMenuItems = studentMenuItems;
  } else if (userData?.role === "faculty") {
    finalMenuItems = facultyMenuItems;
  } else if (userData?.role === "college") {
    finalMenuItems = collegeMenuItems;
  } else if (userData?.role === "industry") {
    finalMenuItems = industryMenuItems;
  } else if (userData?.role === "govt") {
    finalMenuItems = govtMenuItems;
  } else {
    finalMenuItems = [];
  }

  return (
    <Box sx={{ display: "flex" }}>
      <AppBarStyled position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{ mr: 2, ...(open && { display: "none" }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Internship Portal
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton color="inherit" sx={{ mr: 2 }}>
              <Badge badgeContent={5} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            <Avatar
              alt="User Name"
              src="/static/images/avatar/1.jpg" // Replace with actual user image or leave empty for icon
              onClick={handleAvatarClick}
              sx={{ cursor: "pointer", bgcolor: theme.palette.primary.light }}
            >
              <PersonOutlineIcon />
            </Avatar>
            <Menu
              anchorEl={anchorEl}
              open={avatarMenuOpen}
              onClose={handleAvatarClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
            >
              <MenuItem  
              onClick={() => {
                  navigate("profile");
                }}>
                <ListItemIcon>
                  <PersonIcon fontSize="small" />
                </ListItemIcon>
                Profile
              </MenuItem>

              <MenuItem>
                <ListItemIcon>
                  <SettingsIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText onClick={() => navigate("/setting")}>
                  Settings
                </ListItemText>
              </MenuItem>

              <MenuItem
                onClick={() => {
                  dispatch(logoutUser());
                  navigate("/");
                }}
              >
                <ListItemIcon>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBarStyled>

      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            transition: theme.transitions.create("width", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
            ...(open ? {} : { width: collapsedDrawerWidth }),
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          {open ? (
            <Box sx={{ flexGrow: 1, textAlign: "center", py: 2 }}>
              <Typography variant="h6" noWrap component="div" color="#0F172A">
                Internship
              </Typography>
            </Box>
          ) : (
            <Box sx={{ flexGrow: 1, textAlign: "center", py: 2 }}>
              <Typography variant="h6" noWrap component="div" color="#0F172A">
                Portal
              </Typography>
            </Box>
          )}

          <IconButton onClick={handleDrawerClose} sx={{ color: "#0F172A" }}>
            {theme.direction === "ltr" ? (
              <ChevronLeftIcon />
            ) : (
              <ChevronRightIcon />
            )}
          </IconButton>
        </DrawerHeader>

        <List>
          {finalMenuItems.map((item, index) => (
            <React.Fragment key={item.text}>
              {item.children ? (
                <>
                  <ListItemButton onClick={() => handleSubMenuClick(item.text)}>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    {open && <ListItemText primary={item.text} />}
                    {open &&
                      (openSubMenus[item.text] ? (
                        <ExpandLess />
                      ) : (
                        <ExpandMore />
                      ))}
                  </ListItemButton>
                  <Collapse
                    in={openSubMenus[item.text]}
                    timeout="auto"
                    unmountOnExit
                  >
                    <List component="div" disablePadding>
                      {item.children.map((childItem) => (
                        <ListItem
                          key={childItem.path}
                          disablePadding
                          sx={{ pl: open ? 4 : 0 }}
                        >
                          <ListItemButton
                            component={Link}
                            to={childItem.path}
                            selected={location.pathname === childItem.path}
                          >
                            <ListItemIcon
                              sx={{
                                minWidth: open ? "auto" : 0,
                                mr: open ? 1 : "auto",
                              }}
                            />{" "}
                            {/* Empty icon for sub-item indentation */}
                            {open && <ListItemText primary={childItem.text} />}
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </>
              ) : (
                <ListItem key={item.path} disablePadding>
                  <ListItemButton
                    component={Link}
                    to={item.path}
                    selected={location.pathname === item.path}
                  >
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    {open && <ListItemText primary={item.text} />}
                  </ListItemButton>
                </ListItem>
              )}
            </React.Fragment>
          ))}
        </List>
      </Drawer>
      <Main open={open}>
        <DrawerHeader /> {/* To push content below the AppBar */}
        <Outlet /> {/* This is where your routed components will render */}
      </Main>
    </Box>
  );
};

export default MainLayout;
