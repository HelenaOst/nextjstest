// context/ThemeProvider.tsx
'use client'

import {useEffect, useState} from "react";
import {ThemeContext} from "@/context/ThemeContext";

export const ThemeProvider = ({ children }: {children:React.ReactNode}) => {
    const [theme, setTheme] = useState('light-mode');

    // Зчитуємо тему з localStorage при першому завантаженні (БЕЗ document.body.className!)
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || 'light-mode';
        setTheme(savedTheme);
    }, [])


    // Зберігаємо тему в localStorage і оновлюємо клас body
    const changeTheme = (newTheme:string) => {
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.body.className = newTheme; // Цей рядок залишаємо для динамічної зміни
    }

    return (
        <ThemeContext.Provider value={{theme, changeTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}