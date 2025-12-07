import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0F172A", // Dark Slate (Navbar / Buttons)
      contrastText: "#F9FAFB",
    },
    secondary: {
      main: "#FBBF24", // Amber Highlight
      contrastText: "#111827",
    },
    background: {
      default: "#F3F4F6",
      paper: "#FFFFFF", // Sidebar / Cards
    },
    text: {
      primary: "#0F172A",
      secondary: "#4B5563",
    },
    divider: "#E5E7EB",
  },

  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    fontWeightMedium: 600,
  },

  components: {
    // Dark AppBar
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: "#0F172A",
          color: "#FFFFFF",
        },
      },
    },

    // Light Sidebar
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#FFFFFF",
          borderRight: "1px solid #E5E7EB",
        },
      },
    },

    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          paddingLeft: 20,
          "&:hover": {
            backgroundColor: "rgba(251, 191, 36, 0.08)", // Light amber hover
          },
          "&.Mui-selected": {
            backgroundColor: "rgba(251, 191, 36, 0.15)", // Stronger amber highlight
            borderLeft: "4px solid #FBBF24", // Amber indicator bar
            paddingLeft: 16, // Adjust for bar
            "&:hover": {
              backgroundColor: "rgba(251, 191, 36, 0.20)",
            },
          },
        },
      },
    },

    MuiListItemIcon: {
      styleOverrides: {
        root: {
          color: "#0F172A",
          minWidth: 40,
        },
      },
    },

    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontWeight: 500,
          color: "#0F172A",
        },
      },
    },
  },
});

export default theme;
