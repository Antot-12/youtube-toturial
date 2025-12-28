import {
    Chip,
    Stack,
    TextField,
    Typography,
    CardContent,
    Divider
} from "@mui/material";
import { useMemo, useState } from "react";
import NeonCard from "../components/NeonCard";
import { tutorials } from "../data/tutorials";

export default function Tutorials() {
    const [q, setQ] = useState("");

    const filtered = useMemo(() => {
        const query = q.trim().toLowerCase();
        if (!query) return tutorials;

        return tutorials.filter((t) => {
            const inTitle = t.title.toLowerCase().includes(query);
            const inTags = t.tags.some((tag) => tag.toLowerCase().includes(query));
            return inTitle || inTags;
        });
    }, [q]);

    return (
        <Stack spacing={2.25}>
            <Stack spacing={0.5}>
                <Typography variant="h1">Tutorials</Typography>
                <Typography color="text.secondary">
                    Швидкий список для демо: пошук по назві або тегах.
                </Typography>
            </Stack>

            <TextField
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Пошук: mui, router, vite..."
                fullWidth
            />

            <Divider sx={{ borderColor: "rgba(0,245,255,0.12)" }} />

            <Stack spacing={1.5}>
                {filtered.map((t) => (
                    <NeonCard key={t.id}>
                        <CardContent>
                            <Stack spacing={1}>
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    spacing={1}
                                    alignItems={{ sm: "center" }}
                                >
                                    <Typography fontWeight={800}>{t.title}</Typography>
                                    <Stack direction="row" spacing={1} flexWrap="wrap">
                                        <Chip
                                            size="small"
                                            label={t.level}
                                            variant="outlined"
                                            sx={{ borderColor: "rgba(22,255,179,0.38)" }}
                                        />
                                        <Chip
                                            size="small"
                                            label={`${t.minutes} min`}
                                            variant="outlined"
                                            sx={{ borderColor: "rgba(0,245,255,0.38)" }}
                                        />
                                    </Stack>
                                </Stack>

                                <Typography color="text.secondary">{t.note}</Typography>

                                <Stack direction="row" spacing={1} flexWrap="wrap">
                                    {t.tags.map((tag) => (
                                        <Chip
                                            key={tag}
                                            size="small"
                                            label={`#${tag}`}
                                            sx={{ opacity: 0.9 }}
                                        />
                                    ))}
                                </Stack>
                            </Stack>
                        </CardContent>
                    </NeonCard>
                ))}

                {filtered.length === 0 && (
                    <Typography color="text.secondary">
                        Нічого не знайдено. Спробуй: <b>mui</b> або <b>router</b>.
                    </Typography>
                )}
            </Stack>
        </Stack>
    );
}
