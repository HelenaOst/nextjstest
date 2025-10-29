'use client'

import {useEffect, useState} from "react";
import {ThemeContext} from "@/context/ThemeContext";

export const ThemeProvider = ({ children }: {children:React.ReactNode}) => {
    const [theme, setTheme] = useState('light-mode');

    // Зчитуємо тему з localStorage при першому завантаженні
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || 'light-mode';
        // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
        setTheme(savedTheme);
        // застосовуємо клас до body
        document.body.className = savedTheme;
    }, [])


    // Зберігаємо тему в localStorage і оновлюємо клас body
    const changeTheme = (newTheme:string) => {
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.body.className = newTheme;
    }

    return (
        <ThemeContext.Provider value={{theme, changeTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}