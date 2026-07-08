import { useContactForm } from "../../hooks/useContactForm";

export function ContactForm() {
	const { values, errors, status, updateField, handleSubmit } = useContactForm();

	return (
		<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
			<label className="flex flex-col gap-1 text-sm">
				Name
				<input
					type="text"
					value={values.name}
					onChange={(e) => updateField("name", e.target.value)}
					className="rounded-md border border-border px-3 py-2 focus:border-primary focus:outline-none"
				/>
				{errors.name && (
					<span role="alert" className="text-sm text-accent-red">
						{errors.name}
					</span>
				)}
			</label>

			<label className="flex flex-col gap-1 text-sm">
				Email
				<input
					type="email"
					value={values.email}
					onChange={(e) => updateField("email", e.target.value)}
					className="rounded-md border border-border px-3 py-2 focus:border-primary focus:outline-none"
				/>
				{errors.email && (
					<span role="alert" className="text-sm text-accent-red">
						{errors.email}
					</span>
				)}
			</label>

			<label className="flex flex-col gap-1 text-sm">
				Message
				<textarea
					rows={5}
					value={values.message}
					onChange={(e) => updateField("message", e.target.value)}
					className="rounded-md border border-border px-3 py-2 focus:border-primary focus:outline-none"
				/>
				{errors.message && (
					<span role="alert" className="text-sm text-accent-red">
						{errors.message}
					</span>
				)}
			</label>

			<button
				type="submit"
				disabled={status === "submitting"}
				className="self-start rounded-md bg-primary px-4 py-2 font-medium text-white hover:bg-primary-dark disabled:opacity-60"
			>
				{status === "submitting" ? "Sending…" : "Send Message"}
			</button>

			{status === "success" && (
				<p role="status" className="text-sm font-medium text-green-600">
					Message sent successfully!
				</p>
			)}
			{status === "error" && (
				<p role="alert" className="text-sm font-medium text-accent-red">
					Failed to send message. Please try again.
				</p>
			)}
		</form>
	);
}
