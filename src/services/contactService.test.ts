import { afterEach, describe, expect, it, vi } from "vitest";
import { sendContactMessage } from "./contactService";
import { CONTACT_API_URL } from "./apiConfig";

describe("sendContactMessage", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("POSTs the payload as JSON to the contact API URL", async () => {
		const fetchMock = vi.fn().mockResolvedValue({ ok: true });
		vi.stubGlobal("fetch", fetchMock);

		const payload = { name: "Ada", email: "ada@example.com", message: "Hello there" };
		await sendContactMessage(payload);

		expect(fetchMock).toHaveBeenCalledWith(
			CONTACT_API_URL,
			expect.objectContaining({
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			}),
		);
	});

	it("throws when the response is not ok", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));

		await expect(
			sendContactMessage({ name: "Ada", email: "ada@example.com", message: "Hello there" }),
		).rejects.toThrow("Failed to send message.");
	});
});
