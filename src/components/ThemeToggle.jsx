"use client";

const ThemeToggle = () => {
    // Icons are swapped with CSS (dark: variant), so there's no hydration mismatch
    // and no need for state: the <html> class is the single source of truth.
    const toggle = () => {
        const isDark = document.documentElement.classList.toggle("dark");
        try {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        } catch {}
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="cursor-pointer rounded-full border border-gray-400 p-2 transition-colors hover:border-blue-700 hover:text-blue-700"
        >
            {/* Sun: shown in dark mode (click to go light) */}
            <svg className="hidden h-4 w-4 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            {/* Moon: shown in light mode (click to go dark) */}
            <svg className="block h-4 w-4 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
        </button>
    );
};

export default ThemeToggle;
