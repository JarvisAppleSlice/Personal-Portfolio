import { useState, type PropsWithChildren, type ReactNode } from "react";

interface AccordionProps extends PropsWithChildren {
	title: ReactNode;
	accentClassName?: string;
}

export function Accordion({ title, accentClassName, children }: AccordionProps) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div
			className={`overflow-hidden rounded-xl border border-l-4 border-border bg-card transition-shadow hover:shadow ${accentClassName ?? "border-l-primary"}`}
		>
			<button
				type="button"
				onClick={() => setIsOpen((open) => !open)}
				aria-expanded={isOpen}
				className="flex w-full items-center justify-between gap-4 bg-gradient-to-r from-primary to-primary-dark px-4 py-3 text-left font-medium text-white"
			>
				{title}
				<span className={`transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true">
					▾
				</span>
			</button>

			{isOpen && <div className="border-t border-border p-4">{children}</div>}
		</div>
	);
}
