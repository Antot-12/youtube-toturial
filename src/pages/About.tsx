import { Stack, Typography } from "@mui/material";
import NeonCard from "../components/NeonCard";

export default function About() {
    return (
        <Stack spacing={2}>
            <Typography variant="h1">About</Typography>

            <NeonCard sx={{ p: 3 }}>
                <Stack spacing={1}>
                    <Typography fontWeight={800}>Youtube toturial</Typography>
                    <Typography color="text.secondary">
                        Демонстраційний мінімалістичний шаблон: MUI тема + неоновий акцент,
                        роутинг, збереження теми в localStorage.
                    </Typography>

                    <Typography color="text.secondary">
                        Ідеально як база під лендинг/портфоліо/малий UI-проєкт.
                    </Typography>
                </Stack>
            </NeonCard>
        </Stack>
    );
}
