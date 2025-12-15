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

const drawerWidth = 280; // increased from 240
const collapsedDrawerWidth = 0; // keep collapsed as before

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    ...(open && {
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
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
  width: `calc(100% - ${collapsedDrawerWidth}px)`,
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
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

const MainLayout = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [openSubMenus, setOpenSubMenus] = useState({});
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
            Prashikshan
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton color="inherit" sx={{ mr: 2 }}>
              <Badge badgeContent={5} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            <Avatar
              alt="User Name"
              src="/static/images/avatar/1.jpg"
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
                }}
              >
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
            // make sure there's no extra padding in paper
            paddingLeft: 0,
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
                Internship Portal
              </Typography>
            </Box>
          ) : (
            <Box sx={{ flexGrow: 1, textAlign: "center", py: 2 }}>
              <Typography variant="h6" noWrap component="div" color="#0F172A">
                - Prashikshan
              </Typography>
            </Box>
          )}

          <IconButton onClick={handleDrawerClose} sx={{ color: "#0F172A" }}>
            {theme.direction === "ltr" ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </IconButton>
        </DrawerHeader>

        {/* Remove left padding from the list so items attach to left edge */}
        <List sx={{ p: 0 }}>
          {finalMenuItems.map((item) => (
            <React.Fragment key={item.text}>
              {item.children ? (
                <>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => handleSubMenuClick(item.text)}
                      sx={{
                        pl: 1, // small left padding so icon isn't touching edge; adjust to 0 if you want fully flush
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 40,
                          justifyContent: "center",
                        }}
                      >
                        {item.icon}
                      </ListItemIcon>
                      {open && <ListItemText primary={item.text} />}
                      {open && (openSubMenus[item.text] ? <ExpandLess /> : <ExpandMore />)}
                    </ListItemButton>
                  </ListItem>

                  <Collapse in={openSubMenus[item.text]} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding sx={{ p: 0 }}>
                      {item.children.map((childItem) => (
                        <ListItem key={childItem.path} disablePadding>
                          <ListItemButton
                            component={Link}
                            to={childItem.path}
                            selected={location.pathname === childItem.path}
                            sx={{ pl: 4 }} // indentation for children
                          >
                            <ListItemIcon
                              sx={{
                                minWidth: 36,
                                mr: 1,
                              }}
                            />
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
                    sx={{ pl: 1 }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 40,
                        justifyContent: "center",
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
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
