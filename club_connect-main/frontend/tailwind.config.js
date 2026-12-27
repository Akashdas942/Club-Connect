/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        primaryHover: "#4338CA",
        heading: "#0F172A",
        body: "#475569",
        sidebar: "#1E1B4B",
        appbg: "#F8FAFC",
        surface: "#FFFFFF",
        accent: "#8B5CF6",
        link: "#2563EB",
        success: "#10B981",
        pending: "#F59E0B",
        danger: "#EF4444",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};
