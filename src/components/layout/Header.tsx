import { NavLink } from "react-router-dom";
import { bio } from "../../content/bio";

export function Header() {
	return (
		<header className="bg-gradient-to-r from-slate-800 to-primary-dark px-4 py-8 text-center text-white shadow">
			<h1 className="text-3xl font-bold">{bio.name}</h1>
			<p className="mt-2 text-slate-200">{bio.tagline}</p>

			<nav className="mt-4">
				<ul className="flex flex-wrap justify-center gap-4">
					<li>
						<NavLink to="/" className="font-medium text-white hover:text-accent-yellow">
							Home
						</NavLink>
					</li>
					<li>
						<NavLink
							to="/projects"
							className="font-medium text-white hover:text-accent-yellow"
						>
							Projects
						</NavLink>
					</li>
					<li>
						<a
							href="https://github.com/JarvisAppleSlice"
							target="_blank"
							rel="noreferrer"
							className="font-medium text-white hover:text-accent-yellow"
						>
							GitHub
						</a>
					</li>
				</ul>
			</nav>
		</header>
	);
}
