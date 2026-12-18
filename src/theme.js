import { createTheme, Paper } from "@mui/material";


const lightPalette = {
    mode: 'light',
    primary: {
        main: '#264764',
        light: '#7B9BB8',
        lighter: '#c6d0dc',
        dark: '#173146',
        darker: '#0F172A',
        contrastText: '#fff',
        hover: '#d5dfeb'
    },
    secondary: {
        main: '#EDF4FF',
        light: '#f6f9ff',
        dark: '#E2EFFF',
        darker: '#CEE5FF',
        contrastText: '#fff',
    },
    tertiary: {
        main: '#42474D',
        dark: '#18232c',
        light: '#73777E'
    },
    navBackground: {
        main: '#F7F9FFED'
    },
    footerbg: {
        main: '#EDF4FF'
    },
    white: {
        main: '#ffffff',
        dark: '#ffffff33',
        light: '#ffffffe6',
        hover: '#d6d0d0'
    },
    warning: {
        main: '#B34045',
        dark: '#291715',
        light: '#FEDAD7',
        clear: '#573F3D',
        hover: '#b45358'
    },
    success: {
        main: '#506761',
        light: '#CBE5DC',
        dark: '#4C635C26'
    },
    background: {
        default: '#ffffff'
    },
    text: {
        primary: '#42474D',
        dark: '#0E1D29'
    }
}
const darkPalette = {
    mode: 'dark',
    primary: {
        main: '#7B9BB8',
        light: '#A5BFD6',
        lighter: '#2A3F54',
        dark: '#5A7C9A',
        darker: '#3F5F7D',
        contrastText: '#0F172A',
        hover: '#2F4659',
    },
    secondary: {
        main: '#1E2D3B',
        light: '#2A3C4D',
        dark: '#17232F',
        darker: '#101A23',
        contrastText: '#D5DFEB',
    },
    tertiary: {
        main: '#8FA3B8',
        dark: '#0B141C',
        light: '#acafb2'
    },
    navBackground: {
        main: '#141E27',
    },
    footerbg: {
        main: '#101A23',
    },
    white: {
        main: '#A5BFD6',
        dark: '#7B9BB8',
        light: '#A5BFD6E6',
        hover: '#C5D8E8',
    },
    warning: {
        main: '#E0686D',
        light: '#3A1F20',
        dark: '#B34045',
        clear: '#D4B5B2',
        hover: '#E98388',
    },
    error: {
        main: '#F28B82',
    },
    success: {
        main: '#6EE7B7',
        light: '#132E25',
        dark: '#6E948833'
    },
    background: {
        default: '#141E27',
        paper: '#1C2A38',
    },
    text: {
        primary: '#D5DFEB',
        dark: '#F2F6FA',
    }
};
export const getTheme = (mode, direction) => {
    return createTheme({
        direction: direction,
        palette: mode === 'light' ? lightPalette : darkPalette,
        typography: {
            fontFamily: direction == "rtl" ? 'Cairo Variable' : 'Roboto',
            h1: {
                fontSize: '3.5rem',
                lineHeight: '3.5rem',
            },
            h2: {
                fontSize: '3rem',
                lineHeight: '3rem',
            },
            h3: {
                fontSize: '2rem',//32px
                lineHeight: '2.5rem',
                fontWeight: '700'
            },
            h4: {
                fontSize: '1.75rem', //28px
                lineHeight: '2rem',
                fontWeight: '600'
            },
            h5: {
                fontSize: '1.5rem', //24px
                lineHeight: '1.5rem',
                fontWeight: '600'
            },
            h6: {
                fontSize: '1rem',
                lineHeight: '1.5rem',
                fontWeight: '600'
            },
            h7: {
                fontSize: '0.875rem',//14px
                lineHeight: '1.25rem',
                fontWeight: '600'
            },
            body1: {
                fontSize: '1rem',
                lineHeight: '1.5rem'
            },
            body2: {
                fontSize: '0.75rem',//12px
                lineHeight: '1rem',
            },
            button: {
                fontSize: '1rem',
                lineHeight: '1.5rem',
                letterSpacing: '0.013rem',
                textTransform: "uppercase",
                fontWeight: 500

            }
        },
        shape: {
            borderRadius: 4
        },
        components: {
            MuiTextField: {
                defaultProps: {
                    fullWidth: true,
                    margin: 'normal',
                }
            }, MuiOutlinedInput: {
                styleOverrides: {
                    input: ({ theme }) => ({
                        '&:-webkit-autofill, &:-webkit-autofill:hover, &:-webkit-autofill:focus': {
                            WebkitBoxShadow: `0 0 0 100px ${theme.palette.secondary.main} inset`,
                            WebkitTextFillColor: theme.palette.text.primary,
                            caretColor: theme.palette.text.primary,
                        },
                    }),
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        borderRadius: 12
                    }
                }
            },
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 900
                    }
                }
            }
        },
    });
}

