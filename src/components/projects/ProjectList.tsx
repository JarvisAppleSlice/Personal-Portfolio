import type { Project } from "../../types/project";
import { ProjectAccordionItem } from "./ProjectAccordionItem";

export function ProjectList({ projects }: { projects: Project[] }) {
	return (
		<div className="flex flex-col gap-4">
			{projects.map((project) => (
				<ProjectAccordionItem key={project.title} project={project} />
			))}
		</div>
	);
}
