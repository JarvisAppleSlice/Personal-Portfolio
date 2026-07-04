import type { Project } from "../../types/project";
import { Tag } from "../ui/Tag";

export function ProjectCard({ project }: { project: Project }) {
	return (
		<div className="rounded-lg border border-l-4 border-border border-l-primary bg-card p-4">
			<h3 className="font-semibold text-text">{project.title}</h3>
			<p className="mt-1 text-sm text-muted">{project.description}</p>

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
		</div>
	);
}
