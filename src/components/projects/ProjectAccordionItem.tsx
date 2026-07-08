import type { Project } from "../../types/project";
import { Accordion } from "../ui/Accordion";
import { Tag } from "../ui/Tag";

export function ProjectAccordionItem({ project }: { project: Project }) {
	return (
		<Accordion title={project.title}>
			<p className="text-muted">{project.description}</p>

			<div className="mt-3 flex flex-wrap gap-2">
				{project.tags.map((tag) => (
					<Tag key={tag} label={tag} />
				))}
			</div>

			{project.url && (
				<a
					href={project.url}
					target="_blank"
					rel="noreferrer"
					className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
				>
					{project.linkLabel ?? "View Project"} →
				</a>
			)}
		</Accordion>
	);
}
