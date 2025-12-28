import { IconButton, Tooltip } from "@mui/material";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";

export default function ThemeToggle({
                                        mode,
                                        onToggle
                                    }: {
    mode: "dark" | "light";
    onToggle: () => void;
}) {
    return (
        <Tooltip title={mode === "dark" ? "Світла тема" : "Темна тема"}>
            <IconButton onClick={onToggle} aria-label="toggle theme" color="inherit">
                {mode === "dark" ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
            </IconButton>
        </Tooltip>
    );
}
