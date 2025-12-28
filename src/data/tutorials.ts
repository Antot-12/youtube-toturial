export type Tutorial = {
    id: string;
    title: string;
    level: "easy" | "medium";
    minutes: number;
    tags: string[];
    note: string;
};

export const tutorials: Tutorial[] = [
    {
        id: "t1",
        title: "Vite + React + TS старт",
        level: "easy",
        minutes: 8,
        tags: ["vite", "react", "ts"],
        note: "Створюємо проєкт, структура, перший запуск."
    },
    {
        id: "t2",
        title: "MUI тема: темна + неоновий акцент",
        level: "easy",
        minutes: 12,
        tags: ["mui", "theme"],
        note: "createTheme, CssBaseline, компоненти зі стилями."
    },
    {
        id: "t3",
        title: "Роутинг: сторінки Home / Tutorials / About",
        level: "easy",
        minutes: 10,
        tags: ["router"],
        note: "react-router-dom: Routes, Layout, навігація."
    },
    {
        id: "t4",
        title: "Пошук по списку",
        level: "medium",
        minutes: 14,
        tags: ["ui", "filter"],
        note: "TextField + фільтр по title/tags."
    }
];
