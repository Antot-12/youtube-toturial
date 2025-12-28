import { Box, Button, Stack, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import NeonCard from "../components/NeonCard";

export default function Home() {
    return (
        <Stack spacing={3}>
            <NeonCard sx={{ p: { xs: 2.5, sm: 4 } }}>
                <Stack spacing={1.5}>
                    <Typography variant="h1">Neon / Minimal React + TS</Typography>
                    <Typography color="text.secondary">
                        Темна тема, бірюзовий неон, MUI-компоненти і простий роутинг.
                    </Typography>

                    <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} pt={1}>
                        <Button
                            component={NavLink}
                            to="/tutorials"
                            variant="contained"
                            sx={{
                                borderRadius: 999,
                                px: 2.2,
                                boxShadow: "0 0 22px rgba(0,245,255,0.25)"
                            }}
                        >
                            Відкрити Tutorials
                        </Button>

                        <Button
                            component={NavLink}
                            to="/about"
                            variant="outlined"
                            sx={{
                                borderRadius: 999,
                                px: 2.2,
                                borderColor: "rgba(0,245,255,0.40)"
                            }}
                        >
                            Про проект
                        </Button>
                    </Stack>
                </Stack>
            </NeonCard>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <NeonCard sx={{ flex: 1, p: 2.5 }}>
                    <Typography variant="h2">Що всередині</Typography>
                    <Box mt={1} />
                    <Typography color="text.secondary">
                        • Vite + React + TypeScript
                        <br />• MUI тема (dark/light)
                        <br />• Сторінки + фільтр по tutorial list
                    </Typography>
                </NeonCard>

                <NeonCard sx={{ flex: 1, p: 2.5 }}>
                    <Typography variant="h2">Стиль</Typography>
                    <Box mt={1} />
                    <Typography color="text.secondary">
                        Мінімалізм + неоновий акцент без “перевантаження”: легкі glow-ефекти,
                        чисті відступи і читабельні компоненти.
                    </Typography>
                </NeonCard>
            </Stack>
        </Stack>
    );
}
