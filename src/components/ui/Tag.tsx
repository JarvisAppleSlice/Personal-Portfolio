export function Tag({ label }: { label: string }) {
	return (
		<span className="rounded-full border border-border bg-bg px-2 py-1 text-xs font-medium text-muted">
			{label}
		</span>
	);
}
