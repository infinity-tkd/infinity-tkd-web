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
                prime: '#131950',    // Infinity Dark Blue (Main Brand)
                accent: '#3B82F6',   // Bright Blue (For Gradients/Fades - No Red/Gold)
                dark: '#020617',     // Rich Black (Slate-950)
                silver: '#F8FAFC',   // Slate-50 (White alternative)
            },
            fontFamily: {
                sans: ['Outfit', 'Roboto', 'sans-serif'],
            }
        }
    },
    plugins: [],
    darkMode: 'class' // Manual toggle if needed, or disabled as per request (we just won't add the toggle)
}
