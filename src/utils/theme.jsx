import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0A2342",  // Arctic Navy
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#00B8D9", // Aqua accent
      contrastText: "#04202E",
    },
    background: {
      default: "#F6FAFB", // Clean and soft
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0A2342",
      secondary: "#475569",
    },
    divider: "#DDE5E7",
  },

  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    fontWeightMedium: 600,
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  components: {
    // 🌈 Gradient AppBar
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          background: "linear-gradient(90deg, #0A2342 0%, #0B3C5D 50%, #00B8D9 100%)",
          color: "#FFFFFF",
        },
      },
    },

    // 📌 Light Professional Sidebar (Related to AppBar colors)
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#E7F4F6", // Light Aqua-gray
          color: "#0A2342",
          borderRight: "1px solid #C7D9DB",
        },
      },
    },

    // 🌟 Sidebar Active Item Highlight
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          paddingLeft: 20,
          "&:hover": {
            backgroundColor: "rgba(0,184,217,0.12)", // Aqua hover
          },
          "&.Mui-selected": {
            backgroundColor: "rgba(0,184,217,0.22)", // Active aqua tint
            borderLeft: "4px solid #00B8D9",
            paddingLeft: 16,
            "&:hover": {
              backgroundColor: "rgba(0,184,217,0.28)",
            },
          },
        },
      },
    },

    MuiListItemIcon: {
      styleOverrides: {
        root: {
          color: "#0A2342",
          minWidth: 40,
        },
      },
    },

    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontWeight: 500,
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
        containedPrimary: {
          boxShadow: "0 2px 6px rgba(10,35,66,0.35)",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        },
      },
    },
  },
});

export default theme;
