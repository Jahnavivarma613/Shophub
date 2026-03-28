/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#3F51B5",
                    50: "#E8EAF6",
                    100: "#C5CAE9",
                    200: "#9FA8DA",
                    500: "#3F51B5",
                    600: "#3949AB",
                    700: "#303F9F",
                },
                secondary: {
                    DEFAULT: "#FF5722",
                    100: "#FFCCBC",
                    500: "#FF5722",
                    600: "#F4511E",
                    700: "#E64A19",
                },
                accent: {
                    DEFAULT: "#5E35B1",
                    500: "#5E35B1",
                    600: "#512DA8",
                    700: "#4527A0",
                },
            },
            fontFamily: {
                sans: ['Poppins', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
                poppins: ['Poppins', 'sans-serif'],
            },
        },
    },
    plugins: [],
};