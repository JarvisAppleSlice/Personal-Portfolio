import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";

export default function App() {
	return (
		<BrowserRouter>
			<Header />
			<main className="mx-auto flex max-w-[1100px] flex-col gap-6 px-4 py-8">
				<AppRoutes />
			</main>
			<Footer />
		</BrowserRouter>
	);
}
