import { createTheme } from "@mui/material/styles";

const neon = {
    aqua: "#00F5FF",
    mint: "#16FFB3"
};

export function createAppTheme(mode: "dark" | "light") {
    const isDark = mode === "dark";

    return createTheme({
        palette: {
            mode,
            primary: { main: neon.aqua },
            secondary: { main: neon.mint },
            background: {
                default: isDark ? "#070A0F" : "#F6FAFF",
                paper: isDark ? "#0B0F14" : "#FFFFFF"
            },
            text: {
                primary: isDark ? "#EAF2FF" : "#0B1220",
                secondary: isDark ? "rgba(234,242,255,0.72)" : "rgba(11,18,32,0.68)"
            }
        },
        shape: { borderRadius: 16 },
        typography: {
            fontFamily:
                'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Apple Color Emoji","Segoe UI Emoji"',
            h1: { fontSize: "2.2rem", fontWeight: 800, letterSpacing: -0.5 },
            h2: { fontSize: "1.35rem", fontWeight: 750 }
        },
        components: {
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        backgroundImage: isDark
                            ? "linear-gradient(180deg, rgba(0,245,255,0.10), rgba(0,0,0,0))"
                            : "linear-gradient(180deg, rgba(0,245,255,0.10), rgba(255,255,255,0))",
                        backdropFilter: "blur(10px)"
                    }
                }
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: isDark
                            ? "radial-gradient(700px circle at 20% -10%, rgba(0,245,255,0.12), transparent 50%), radial-gradient(600px circle at 100% 0%, rgba(22,255,179,0.10), transparent 45%)"
                            : "radial-gradient(700px circle at 20% -10%, rgba(0,245,255,0.10), transparent 50%), radial-gradient(600px circle at 100% 0%, rgba(22,255,179,0.08), transparent 45%)"
                    }
                }
            },
            MuiButton: {
                styleOverrides: {
                    root: {
                        textTransform: "none",
                        fontWeight: 650
                    }
                }
            },
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        borderRadius: 14
                    }
                }
            },
            MuiLink: {
                defaultProps: {
                    underline: "hover"
                }
            }
        }
    });
}

