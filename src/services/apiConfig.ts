// Points at the existing, standalone-deployed Azure Function. Milestone 6
// of the rebuild plan switches this to a same-origin "/api/Contact" call
// once the Function is migrated into Azure Static Web Apps' integrated API.
const DEFAULT_CONTACT_API_URL =
	"https://portfoliofunction-dwgkftdfeybtaba3.westus2-01.azurewebsites.net/api/Contact";

export const CONTACT_API_URL: string =
	import.meta.env.VITE_CONTACT_API_URL ?? DEFAULT_CONTACT_API_URL;
