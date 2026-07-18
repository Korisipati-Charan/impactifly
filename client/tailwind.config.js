/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#142033",
        muted: "#64748b",
        brand: "#0f766e",
        action: "#2563eb"
      },
      borderRadius: {
        card: "8px"
      }
    }
  },
  plugins: []
};
