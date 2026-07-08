import type { Config } from "tailwindcss";

export default {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
				primary: "var(--primary)",
				"primary-dark": "var(--primary-dark)",
				"accent-red": "var(--accent-red)",
				"accent-yellow": "var(--accent-yellow)",
				bg: "var(--bg)",
				card: "var(--card)",
				text: "var(--text)",
				muted: "var(--muted)",
				border: "var(--border)",
			},
			borderRadius: {
				DEFAULT: "var(--radius)",
			},
			boxShadow: {
				DEFAULT: "var(--shadow)",
			},
		},
	},
	plugins: [],
} satisfies Config;
