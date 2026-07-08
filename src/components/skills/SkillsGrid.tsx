import { skillCategories } from "../../content/skills";

export function SkillsGrid() {
	return (
		<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
			{skillCategories.map((category) => (
				<div
					key={category.title}
					className="rounded-xl border border-t-4 border-border border-t-primary bg-white p-4"
				>
					<h3 className="mb-2 font-semibold text-text">{category.title}</h3>
					<ul className="space-y-1">
						{category.items.map((item) => (
							<li key={item} className="text-muted">
								{item}
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}
