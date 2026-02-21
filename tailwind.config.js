/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
            },
            animation: {
                'cloud-slow': 'moveRight 60s linear infinite',
                'cloud-medium': 'moveRight 45s linear infinite',
                'cloud-fast': 'moveRight 30s linear infinite',
            },
            keyframes: {
                moveRight: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(100vw)' },
                }
            }
        },
    },
    plugins: [],
}
