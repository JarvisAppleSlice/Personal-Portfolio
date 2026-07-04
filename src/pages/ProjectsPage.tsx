import { Link } from "react-router-dom";
import { liveProjects, inProgressProjects } from "../content/projects";
import { Section } from "../components/layout/Section";
import { ProjectList } from "../components/projects/ProjectList";

export function ProjectsPage() {
	return (
		<>
			<Link to="/" className="text-sm font-medium text-primary hover:underline">
				← Home
			</Link>

			<Section title="Projects">
				<ProjectList projects={liveProjects} />
			</Section>

			<Section title="In Progress">
				<ProjectList projects={inProgressProjects} />
			</Section>
		</>
	);
}
