import { useMemo } from 'react';
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material';

const SERIF = '"Newsreader Variable", "Iowan Old Style", Georgia, serif';
const SANS = '"Geist Variable", system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO = '"Geist Mono Variable", ui-monospace, SFMono-Regular, Menlo, monospace';

const TOKENS = {
  light: {
    bg: '#F7F5F0',
    paper: '#FFFFFF',
    subtle: '#EFEBE3',
    text: '#1B1A17',
    muted: '#5F5B53',
    line: 'rgba(27, 26, 23, 0.12)',
    accent: '#C2410C',
    accentHover: '#9A3412',
    accentSoft: 'rgba(194, 65, 12, 0.08)',
    onAccent: '#FFFFFF',
  },
  dark: {
    bg: '#121110',
    paper: '#1A1917',
    subtle: '#23211E',
    text: '#EDEAE3',
    muted: '#A39E93',
    line: 'rgba(237, 234, 227, 0.12)',
    accent: '#FB8A5C',
    accentHover: '#FDA47F',
    accentSoft: 'rgba(251, 138, 92, 0.12)',
    onAccent: '#121110',
  },
};

const serifHeading = (fontSize, lineHeight) => ({
  fontFamily: SERIF,
  fontWeight: 500,
  fontSize,
  lineHeight,
  letterSpacing: '-0.02em',
});

const getTheme = (mode) => {
  const t = TOKENS[mode];
  return createTheme({
    palette: {
      mode,
      primary: { main: t.accent, dark: t.accentHover, contrastText: t.onAccent },
      secondary: { main: t.text, contrastText: t.bg },
      background: { default: t.bg, paper: t.paper, subtle: t.subtle, accentSoft: t.accentSoft },
      text: { primary: t.text, secondary: t.muted },
      divider: t.line,
    },
    typography: {
      fontFamily: SANS,
      fontFamilySerif: SERIF,
      fontFamilyMono: MONO,
      h1: serifHeading('clamp(2.6rem, 6vw, 4.5rem)', 1.04),
      h2: serifHeading('clamp(2rem, 4vw, 3rem)', 1.1),
      h3: serifHeading('clamp(1.6rem, 2.8vw, 2.1rem)', 1.18),
      h4: serifHeading('1.5rem', 1.25),
      h5: serifHeading('1.25rem', 1.3),
      h6: { fontWeight: 600, fontSize: '1.05rem', lineHeight: 1.4 },
      body1: { fontSize: '1.0625rem', lineHeight: 1.65 },
      body2: { fontSize: '0.9375rem', lineHeight: 1.6 },
      overline: {
        fontFamily: MONO,
        fontSize: '0.75rem',
        fontWeight: 500,
        letterSpacing: '0.08em',
        lineHeight: 1.6,
      },
      caption: { fontSize: '0.8125rem' },
      button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '::selection': { background: t.accentSoft, color: t.text },
          body: { backgroundColor: t.bg },
          a: { color: 'inherit' },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 999, paddingInline: 20 },
          sizeLarge: { paddingInline: 26, paddingBlock: 11, fontSize: '1rem' },
          outlined: { borderColor: t.line, color: t.text, '&:hover': { borderColor: t.text, background: 'transparent' } },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 999, fontWeight: 500 },
          outlined: { borderColor: t.line },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { borderRadius: 16, border: `1px solid ${t.line}`, backgroundColor: t.paper },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: { borderRadius: 12, backgroundColor: t.paper },
          notchedOutline: { borderColor: t.line },
        },
      },
      MuiLink: { defaultProps: { underline: 'hover' } },
      MuiTooltip: { defaultProps: { arrow: true } },
    },
  });
};

const MUIRoot = ({ children, mode = 'light' }) => {
  const theme = useMemo(() => getTheme(mode), [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default MUIRoot;
