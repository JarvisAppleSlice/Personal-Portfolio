import type { Project } from "../types/project";

// Single source of truth for all project data, replacing the old
// index.js `projects`/`inProgressProjects` arrays and the separately
// hardcoded "Featured Projects" cards in index.html. Those two places
// had drifted out of sync (e.g. "Music Library Manager" and "Weather App"
// each had two different descriptions) — reconciled here into one entry apiece.
export const allProjects: Project[] = [
	{
		title: "React Recipe Database App",
		description:
			"React app with registration/login, recipe creation and storage, and an integrated database.",
		tags: ["React", "JavaScript", "Database"],
		status: "live",
		url: "https://recipe-db-three.vercel.app/",
		linkLabel: "View Project",
	},
	{
		title: "React Portfolio App",
		description:
			"React app with registration/login, basic messaging, and article sharing.",
		tags: ["React", "JavaScript"],
		status: "live",
		url: "https://react-final-chi-one.vercel.app/",
		linkLabel: "View Project",
	},
	{
		title: "Music Library Manager",
		description:
			"ASP.NET Core Razor Pages app with login/registration and song, album, and artist creation and storage.",
		tags: ["C#", "ASP.NET Core", "EF Core", "SQL"],
		status: "in-progress",
		featured: true,
		url: "https://github.com/JarvisAppleSlice/musiclibrarymanager.git",
		linkLabel: "View on GitHub",
	},
	{
		title: "Weather App",
		description:
			"API-driven weather app with dynamic UI updates, built during coursework at Bridgerland Applied Technology College.",
		tags: ["JavaScript", "REST APIs", "CSS"],
		status: "in-progress",
		featured: true,
		url: "https://github.com/JarvisAppleSlice/Weather-App.git",
		linkLabel: "View on GitHub",
	},
	{
		title: "Static Web App",
		description: "First Azure Static Web Apps deployment.",
		tags: ["Azure", "Static Web Apps"],
		status: "in-progress",
		url: "https://mango-forest-05e2a0210.4.azurestaticapps.net",
		linkLabel: "View Website",
	},
	{
		title: "Resume App",
		description: "Intro C# app.",
		tags: ["C#"],
		status: "in-progress",
		url: "https://github.com/JarvisAppleSlice/Resume-App.git",
		linkLabel: "View on GitHub",
	},
	{
		title: "Udemy HTML Project",
		description:
			"Intro HTML/CSS/JS project, including a birthday card/invite and a favorite-movies section with linked URLs.",
		tags: ["HTML", "CSS", "JavaScript"],
		status: "in-progress",
		url: "https://github.com/JarvisAppleSlice/html-portfolio.git",
		linkLabel: "View on GitHub",
	},
];

export const featuredProjects = allProjects.filter((p) => p.featured);
export const liveProjects = allProjects.filter((p) => p.status === "live");
export const inProgressProjects = allProjects.filter((p) => p.status === "in-progress");
