import React, { useMemo } from 'react';
import { ThemeProvider, createTheme, responsiveFontSizes } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import useMediaQuery from '@mui/material/useMediaQuery';
import useSettingsStore from '../store/useSettingsStore';

const COLOR_MAP = {
  blue: '#2563EB',
  green: '#10B981',
  purple: '#8B5CF6',
  orange: '#F59E0B',
  teal: '#14B8A6'
};

const RADIUS_MAP = {
  small: 4,
  medium: 12,
  large: 24
};

const FONT_SCALES = {
  small: 0.85,
  medium: 1,
  large: 1.15
};

export default function CustomThemeProvider({ children }) {
  const { appearance } = useSettingsStore();
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  const theme = useMemo(() => {
    const isDark = appearance.themeMode === 'system' ? prefersDarkMode : appearance.themeMode === 'dark';
    const primaryColor = COLOR_MAP[appearance.primaryColor] || COLOR_MAP.blue;
    const fontMultiplier = FONT_SCALES[appearance.fontSize] || 1;
    
    // We adjust the spacing base value so that all padding/margin across MUI scale down in compact mode
    const spacingBase = appearance.compactMode ? 6 : 8;

    let baseTheme = createTheme({
      spacing: spacingBase,
      palette: {
        mode: isDark ? 'dark' : 'light',
        primary: {
          main: primaryColor,
        },
        secondary: {
          main: '#14B8A6',
        },
        success: { main: '#10B981' },
        warning: { main: '#F59E0B' },
        info: { main: '#3B82F6' },
        error: { main: '#EF4444' },
        background: {
          default: isDark ? '#0F172A' : '#F8FAFC',
          paper: isDark ? '#1E293B' : '#ffffff',
        },
        divider: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)',
      },
      typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        htmlFontSize: 16 * fontMultiplier,
        h1: { fontSize: `${2.5 * fontMultiplier}rem`, fontWeight: 700, letterSpacing: '-0.02em' },
        h2: { fontSize: `${2 * fontMultiplier}rem`, fontWeight: 700, letterSpacing: '-0.01em' },
        h3: { fontSize: `${2 * fontMultiplier}rem`, fontWeight: 700, letterSpacing: '-0.01em' },
        h4: { fontSize: `${1.5 * fontMultiplier}rem`, fontWeight: 600, letterSpacing: '-0.01em' },
        h5: { fontSize: `${1.25 * fontMultiplier}rem`, fontWeight: 600 },
        h6: { fontSize: `${1.125 * fontMultiplier}rem`, fontWeight: 600 },
        body1: { fontSize: `${1 * fontMultiplier}rem`, lineHeight: 1.6 },
        body2: { fontSize: `${0.9375 * fontMultiplier}rem`, lineHeight: 1.6 },
        subtitle1: { fontSize: `${1 * fontMultiplier}rem`, fontWeight: 500 },
        subtitle2: { fontSize: `${0.875 * fontMultiplier}rem`, fontWeight: 500 },
        button: { fontSize: `${0.875 * fontMultiplier}rem`, fontWeight: 600 },
        caption: { fontSize: `${0.8125 * fontMultiplier}rem`, fontWeight: 500 },
        overline: { fontSize: `${0.75 * fontMultiplier}rem`, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' },
      },
      shape: {
        borderRadius: RADIUS_MAP[appearance.borderRadius] || RADIUS_MAP.medium,
      },
      components: {
        MuiCssBaseline: {
          styleOverrides: {
            body: {
              scrollBehavior: 'smooth',
              '&::-webkit-scrollbar': {
                width: '8px',
                height: '8px',
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent',
              },
              '&::-webkit-scrollbar-thumb': {
                background: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
                borderRadius: '4px',
                '&:hover': {
                  background: isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
                },
              },
            },
          },
        },
        MuiPaper: {
          defaultProps: {
            elevation: 0,
          },
          styleOverrides: {
            root: {
              backgroundImage: 'none',
            },
            elevation0: {
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
            },
            elevation1: {
              boxShadow: isDark 
                ? '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)' 
                : '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
            },
          },
        },
        MuiButton: {
          defaultProps: {
            disableElevation: true,
          },
          styleOverrides: {
            root: {
              textTransform: 'none',
              fontWeight: 600,
              padding: appearance.compactMode ? '6px 16px' : '8px 24px',
              minHeight: 40,
              borderRadius: RADIUS_MAP[appearance.borderRadius] || RADIUS_MAP.medium,
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                transform: 'translateY(-1px)',
              },
              '&:active': {
                transform: 'translateY(0)',
              },
              '&.Mui-focusVisible': {
                boxShadow: `0 0 0 3px ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
              },
            },
            containedPrimary: {
              boxShadow: `0 4px 12px ${primaryColor}40`,
              '&:hover': {
                boxShadow: `0 6px 16px ${primaryColor}60`,
              },
            },
          },
        },
        MuiIconButton: {
          styleOverrides: {
            root: {
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                transform: 'scale(1.05)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              }
            }
          }
        },
        MuiTableCell: {
          styleOverrides: {
            root: {
              padding: appearance.compactMode ? '12px' : '16px 24px',
              borderBottom: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'}`,
            },
            head: {
              fontWeight: 600,
              color: isDark ? '#94A3B8' : '#64748B',
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              textTransform: 'uppercase',
              fontSize: '0.75rem',
              letterSpacing: '0.05em',
            }
          }
        },
        MuiCard: {
          defaultProps: {
            elevation: 1,
          },
          styleOverrides: {
            root: {
              padding: appearance.compactMode ? '16px' : '24px',
              borderRadius: RADIUS_MAP[appearance.borderRadius] || RADIUS_MAP.medium,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: isDark 
                  ? '0 10px 15px -3px rgba(0, 0, 0, 0.6), 0 4px 6px -2px rgba(0, 0, 0, 0.4)' 
                  : '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              }
            }
          }
        },
        MuiDialog: {
          styleOverrides: {
            paper: {
              borderRadius: 16,
              boxShadow: isDark 
                ? '0 25px 50px -12px rgba(0, 0, 0, 0.8)' 
                : '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }
          }
        },
        MuiTooltip: {
          styleOverrides: {
            tooltip: {
              borderRadius: 8,
              padding: '6px 12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: isDark ? '#334155' : '#1E293B',
              color: '#F8FAFC',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }
          }
        }
      },
    });

    return responsiveFontSizes(baseTheme);
  }, [appearance, prefersDarkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
