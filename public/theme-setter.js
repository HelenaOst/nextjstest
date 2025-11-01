// Це буде інлайн-скрипт.
// Його функція: миттєво додати клас теми до <body>,
// щоб запобігти "червоному мерехтінню".

(function() {
    // Функція, яка зчитує тему з localStorage і застосовує її
    function getThemeClass() {
        try {
            // Безпечне зчитування теми з localStorage
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark-mode' || savedTheme === 'light-mode') {
                return savedTheme;
            }
        } catch (e) {
            // Ігноруємо помилки, якщо localStorage недоступний
        }
        // Дефолтна тема, якщо нічого не знайдено
        return 'light-mode';
    }

    // Застосовуємо клас до body негайно
    document.documentElement.setAttribute('data-theme', getThemeClass());
    document.body.className = getThemeClass();
})();