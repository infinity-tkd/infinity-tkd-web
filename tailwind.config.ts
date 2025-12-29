import type { Config } from 'tailwindcss'

export default <Config>{
    content: [
        './components/**/*.{js,vue,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './plugins/**/*.{js,ts}',
        './app.vue',
        './error.vue'
    ],
    theme: {
        extend: {
            colors: {
                prime: '#101438',    // Deep Navy Blue
                accent: '#E31C25',   // Vibrant Red (Traditional TKD color)
                gold: '#C5A059',     // Premium Gold
                silver: '#E5E7EB',   // Cool Silver
                dark: '#050505',     // Rich Black
            },
            fontFamily: {
                sans: ['Outfit', 'Roboto', 'sans-serif'],
            }
        }
    },
    plugins: [],
    darkMode: 'class' // Manual toggle if needed, or disabled as per request (we just won't add the toggle)
}
