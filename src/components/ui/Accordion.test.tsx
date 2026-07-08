import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "./Accordion";

describe("Accordion", () => {
	it("toggles content visibility when the title is clicked", async () => {
		const user = userEvent.setup();
		render(
			<Accordion title="Project title">
				<p>Hidden details</p>
			</Accordion>,
		);

		expect(screen.queryByText("Hidden details")).not.toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: "Project title" }));
		expect(screen.getByText("Hidden details")).toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: "Project title" }));
		expect(screen.queryByText("Hidden details")).not.toBeInTheDocument();
	});
});
