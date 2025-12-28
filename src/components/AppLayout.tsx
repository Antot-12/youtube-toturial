import {
    AppBar,
    Box,
    Container,
    Link,
    Stack,
    Toolbar,
    Typography
} from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const navLinkSx = {
    color: "inherit",
    opacity: 0.8,
    textDecoration: "none",
    "&.active": { opacity: 1 },
    "&:hover": { opacity: 1 }
};

export default function AppLayout({
                                      mode,
                                      onToggle
                                  }: {
    mode: "dark" | "light";
    onToggle: () => void;
}) {
    return (
        <Box minHeight="100vh">
            <AppBar position="sticky" elevation={0}>
                <Toolbar>
                    <Container maxWidth="md">
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <Typography
                                fontWeight={850}
                                letterSpacing={-0.3}
                                sx={{ userSelect: "none" }}
                            >
                                Youtube toturial
                            </Typography>

                            <Box flex={1} />

                            <Stack direction="row" spacing={2} alignItems="center">
                                <Link component={NavLink} to="/" sx={navLinkSx}>
                                    Home
                                </Link>
                                <Link component={NavLink} to="/tutorials" sx={navLinkSx}>
                                    Tutorials
                                </Link>
                                <Link component={NavLink} to="/about" sx={navLinkSx}>
                                    About
                                </Link>
                                <ThemeToggle mode={mode} onToggle={onToggle} />
                            </Stack>
                        </Stack>
                    </Container>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ py: 4 }}>
                <Outlet />
                <Box
                    component="footer"
                    sx={{
                        mt: 6,
                        pt: 2,
                        borderTop: "1px solid rgba(0,245,255,0.14)",
                        opacity: 0.9
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        © {new Date().getFullYear()} Youtube toturial — neon minimal MUI
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}
