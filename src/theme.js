import { createTheme } from '@mui/material/styles';

const font = "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0a6b4c', dark: '#08573e', light: '#3d8c70', contrastText: '#ffffff' },
    error: { main: '#b3261e' },
    text: { primary: '#1d1d1f', secondary: '#6e6e73' },
    background: { default: '#fbfbfd', paper: '#ffffff' },
    divider: '#d2d2d7',
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: font,
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: '-0.01em' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 980,
          paddingInline: 22,
          minHeight: 44,
          fontSize: 17,
          transition: 'background-color 200ms, transform 160ms cubic-bezier(0.16,1,0.3,1)',
          '&:active': { transform: 'scale(0.97)' },
        },
        sizeSmall: { minHeight: 34, paddingInline: 16, fontSize: 15 },
        outlined: { borderColor: '#d2d2d7' },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d2d2d7' },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#86868b' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 980, fontWeight: 500, fontSize: 14 },
      },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 22 } },
    },
    MuiTooltip: {
      styleOverrides: { tooltip: { backgroundColor: '#1d1d1f', fontSize: 13 } },
    },
    MuiSnackbar: {
      defaultProps: { anchorOrigin: { vertical: 'bottom', horizontal: 'center' } },
    },
  },
});

export default theme;
