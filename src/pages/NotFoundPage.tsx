import { Link } from "react-router-dom";

export function NotFoundPage() {
	return (
		<div className="rounded-xl border border-border bg-card p-6 text-center shadow">
			<h2 className="text-xl font-semibold text-text">Page not found</h2>
			<Link to="/" className="mt-2 inline-block text-primary hover:underline">
				Back to home →
			</Link>
		</div>
	);
}
