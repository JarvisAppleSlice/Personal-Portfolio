import { Link } from "react-router-dom";
import { bio } from "../content/bio";
import { featuredProjects } from "../content/projects";
import { Section } from "../components/layout/Section";
import { SkillsGrid } from "../components/skills/SkillsGrid";
import { ProjectCard } from "../components/projects/ProjectCard";
import { ContactForm } from "../components/contact/ContactForm";

export function HomePage() {
	return (
		<>
			<Section title="About Me">
				<div className="flex flex-col items-center gap-6 sm:flex-row">
					<img
						src="/images/1.JPG"
						alt="Samuel Jarvis"
						width={100}
						height={100}
						className="rounded-xl border border-border"
					/>
					<div className="space-y-3">
						{bio.aboutParagraphs.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
				</div>
			</Section>

			<Section title="Skills">
				<SkillsGrid />
			</Section>

			<Section
				title="Featured Projects"
				action={
					<Link to="/projects" className="text-sm font-medium text-primary hover:underline">
						View all →
					</Link>
				}
			>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					{featuredProjects.map((project) => (
						<ProjectCard key={project.title} project={project} />
					))}
				</div>
			</Section>

			<Section title="Currently Focused On">
				<ul className="flex flex-col gap-3">
					{bio.currentFocus.map((item) => (
						<li
							key={item}
							className="rounded-lg border border-l-4 border-border border-l-accent-yellow bg-white p-4"
						>
							{item}
						</li>
					))}
				</ul>
			</Section>

			<Section title="Contact">
				<ContactForm />
			</Section>
		</>
	);
}
