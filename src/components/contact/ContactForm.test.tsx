import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "./ContactForm";
import { sendContactMessage } from "../../services/contactService";

vi.mock("../../services/contactService", () => ({
	sendContactMessage: vi.fn(),
}));

describe("ContactForm", () => {
	it("shows validation errors and does not submit when fields are invalid", async () => {
		const user = userEvent.setup();
		render(<ContactForm />);

		await user.click(screen.getByRole("button", { name: /send message/i }));

		expect(await screen.findAllByRole("alert")).toHaveLength(3);
		expect(sendContactMessage).not.toHaveBeenCalled();
	});

	it("submits valid input and shows a success message", async () => {
		vi.mocked(sendContactMessage).mockResolvedValueOnce(undefined);
		const user = userEvent.setup();
		render(<ContactForm />);

		await user.type(screen.getByLabelText(/name/i), "Ada Lovelace");
		await user.type(screen.getByLabelText(/email/i), "ada@example.com");
		await user.type(screen.getByLabelText(/message/i), "Hello, I'd like to connect.");
		await user.click(screen.getByRole("button", { name: /send message/i }));

		expect(await screen.findByRole("status")).toHaveTextContent("Message sent successfully!");
		expect(sendContactMessage).toHaveBeenCalledWith({
			name: "Ada Lovelace",
			email: "ada@example.com",
			message: "Hello, I'd like to connect.",
		});
	});

	it("shows an error message when submission fails", async () => {
		vi.mocked(sendContactMessage).mockRejectedValueOnce(new Error("network error"));
		const user = userEvent.setup();
		render(<ContactForm />);

		await user.type(screen.getByLabelText(/name/i), "Ada Lovelace");
		await user.type(screen.getByLabelText(/email/i), "ada@example.com");
		await user.type(screen.getByLabelText(/message/i), "Hello, I'd like to connect.");
		await user.click(screen.getByRole("button", { name: /send message/i }));

		expect(await screen.findByRole("alert")).toHaveTextContent("Failed to send message");
	});
});
