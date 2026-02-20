/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                // Deep sidebar color
                sidebar: '#1e293b', // slate-800
                // Background
                'app-bg': '#f3f4f6', // gray-100
                // Primary accents
                primary: '#3b82f6', // blue-500
                secondary: '#6366f1', // indigo-500
                success: '#10b981', // emerald-500
                warning: '#f59e0b', // amber-500
                danger: '#ef4444', // red-500
                // Chart specific colors matching the image
                chart1: '#3b82f6',
                chart2: '#10b981',
                chart3: '#f59e0b',
                chart4: '#8b5cf6',
            },
            boxShadow: {
                'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
            },
            borderRadius: {
                'xl': '12px',
                '2xl': '16px',
            }
        },
    },
    plugins: [],
}
