'use client'

import { useState } from "react"; // useEffect більше не потрібен для ініціалізації
import { ThemeContext } from "@/context/ThemeContext";

// Функція для ледачої ініціалізації стану
const getInitialTheme = () => {
    // Цей код виконується лише один раз при першому рендерингу
    // У Next.js він виконається лише на клієнті (оскільки це 'use client')
    if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem("theme") || 'light-mode';
    }
    return 'light-mode'; // Дефолтне значення для SSR або якщо localStorage недоступний
};

export const ThemeProvider = ({ children }: {children:React.ReactNode}) => {

    // Ініціалізуємо стан, передаючи функцію, яка повертає початкове значення
    // Це замінює старий useEffect
    const [theme, setTheme] = useState(getInitialTheme);


    // Зберігаємо тему в localStorage і оновлюємо клас body
    const changeTheme = (newTheme:string) => {
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);

        if (typeof document !== 'undefined') {
            document.body.className = newTheme;
        }
    }

    return (
        <ThemeContext.Provider value={{theme, changeTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}