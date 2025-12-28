import { Card, CardProps } from "@mui/material";

export default function NeonCard(props: CardProps) {
    return (
        <Card
            {...props}
            variant="outlined"
            sx={{
                borderColor: "rgba(0,245,255,0.28)",
                boxShadow:
                    "0 0 0 1px rgba(0,245,255,0.10), 0 18px 60px rgba(0,0,0,0.35)",
                overflow: "hidden",
                position: "relative",
                "&:before": {
                    content: '""',
                    position: "absolute",
                    inset: -2,
                    background:
                        "linear-gradient(135deg, rgba(0,245,255,0.22), rgba(22,255,179,0.10), rgba(0,0,0,0))",
                    filter: "blur(18px)",
                    opacity: 0.6,
                    pointerEvents: "none"
                },
                ...props.sx
            }}
        />
    );
}
