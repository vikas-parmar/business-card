import { createTheme } from "@mui/material";

const PrimaryMainTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#605d6f",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#272534",
    },
    background: {
      default: "#272534",
      paper: "#262626",
    },
    text: {
      primary: "#ffffff",
      secondary: "#dedbe3",
    },
  },
  components: {
    MuiLink: {
      styleOverrides: {
        root: {
          "&.MuiLink-colorPrimary": {
            color: "#f3bf99",
          },
          "&.MuiLink-colorPrimary:hover": {
            color: "#ffffff",
          },
          "&:focus-visible": {
            outline: "2px solid #ffffff",
            outlineOffset: "3px",
            borderRadius: "2px",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: "2px solid #ffffff",
            outlineOffset: "3px",
          },
        },
      },
    },
  },
});

export { PrimaryMainTheme };

export const theme = createTheme(PrimaryMainTheme);