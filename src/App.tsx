import { CssBaseline, ThemeProvider } from "@mui/material";
import { useMemo } from "react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Home from "./pages/Home";
import Tutorials from "./pages/Tutorials";
import About from "./pages/About";
import { createAppTheme } from "./theme/createAppTheme";
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
    const [mode, setMode] = useLocalStorage<"dark" | "light">("yt-theme", "dark");

    const theme = useMemo(() => createAppTheme(mode), [mode]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Routes>
                <Route
                    element={
                        <AppLayout
                            mode={mode}
                            onToggle={() => setMode(mode === "dark" ? "light" : "dark")}
                        />
                    }
                >
                    <Route path="/" element={<Home />} />
                    <Route path="/tutorials" element={<Tutorials />} />
                    <Route path="/about" element={<About />} />
                    <Route path="*" element={<Home />} />
                </Route>
            </Routes>
        </ThemeProvider>
    );
}
