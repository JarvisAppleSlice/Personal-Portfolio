import type { PropsWithChildren, ReactNode } from "react";

interface SectionProps extends PropsWithChildren {
	title: string;
	action?: ReactNode;
}

export function Section({ title, action, children }: SectionProps) {
	return (
		<section className="rounded-xl border border-border bg-card p-6 shadow">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold text-text">{title}</h2>
				{action}
			</div>
			<div className="mt-4">{children}</div>
		</section>
	);
}
