export type ProjectStatus = "live" | "in-progress";

export interface Project {
	title: string;
	description: string;
	tags: string[];
	status: ProjectStatus;
	featured?: boolean;
	url?: string;
	linkLabel?: string;
}
