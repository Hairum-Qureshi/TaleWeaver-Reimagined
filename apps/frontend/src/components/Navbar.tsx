import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../stores/auth.store";
import { useCurrentUser } from "../hooks/useCurrentUser";
import {
	FaScroll,
	FaBell,
	FaUserFriends,
	FaHeart,
	FaIdCard,
	FaPenNib,
	FaQuestionCircle,
	FaBookOpen,
	FaCopy,
	FaInbox
} from "react-icons/fa";
import { FaPlus } from "react-icons/fa";

const navLinks = [
	{
		to: "/all-starters",
		label: "Role-Play Ads",
		icon: FaScroll
	},
	{
		to: "/notifications",
		label: "Notifications",
		icon: FaBell
	},
	{
		to: "/role-players",
		label: "View Role-Players",
		icon: FaUserFriends
	},
	{
		to: "/liked-ads",
		label: "Liked Ads",
		icon: FaHeart,
		needsAuth: true
	},
	{
		to: "/character-bios",
		label: "Character Bios",
		icon: FaIdCard
	},
	{
		to: "/writing-samples",
		label: "Writing Samples",
		icon: FaPenNib
	},
	{
		to: "/faq",
		label: "FAQ",
		icon: FaQuestionCircle
	},
	{
		to: "/guide",
		label: "Guide",
		icon: FaBookOpen
	},
	{
		to: "/created-templates",
		label: "Templates",
		icon: FaCopy
	},
	{
		to: "/inbox",
		label: "Inbox",
		icon: FaInbox,
		needsAuth: true
	}
];

export default function Navbar() {
	const status = useAuthStore(state => state.status);
	const isAuthenticated = status === "authenticated";
	const { data: user } = useCurrentUser(isAuthenticated);
	const navigate = useNavigate();
	const location = useLocation();
	const isInboxRoute =
		location.pathname === "/inbox" || location.pathname.startsWith("/inbox/");
	const collapsed = isInboxRoute;

	return (
		<div
			className={`${isAuthenticated ? "flex flex-row" : "flex flex-col"} h-screen`}
		>
			{!isAuthenticated ? (
				<nav className="bg-slate-950/95 w-full flex p-3 border-b-2 border-b-slate-800">
					<Link to="/" className="flex items-center">
						<h1 className="font-semibold mx-3 uppercase text-xl font-playfair text-center text-white">
							Tale Weaver
						</h1>
					</Link>
					<div className="flex ml-auto gap-4">
						<button className="text-white hover:text-gray-300 border-2 border-blue-900 bg-slate-900 rounded-md px-3 py-1">
							Google Login
						</button>
						<button className="text-white hover:text-gray-300 border-2 border-blue-900 bg-slate-900 rounded-md px-3 py-1">
							GitHub Login
						</button>
					</div>
				</nav>
			) : collapsed ? (
				<nav className="bg-slate-950/95 border-r-2 border-r-slate-800 p-4 w-[5%] min-h-screen flex flex-col">
					<div>
						<Link to="/">
							<h1 className="font-semibold uppercase text-2xl font-playfair text-center text-white">
								TW
							</h1>
						</Link>
					</div>
					<div className="flex flex-col flex-1 items-center justify-center">
						<ul className="flex flex-col  gap-2 uppercase text-base font-semibold w-full">
							<button
								onClick={() => navigate("/starter/new")}
								className="size-10 flex w-full items-center my-2 justify-center text-lg font-lligat text-white rounded-md bg-sky-500/90 hover:bg-sky-600 hover:cursor-pointer"
							>
								<FaPlus />
							</button>
							{navLinks.map(link => {
								const Icon = link.icon;
								return (
									<li key={link.to}>
										<Link
											to={link.to}
											className="flex items-center gap-3 px-4 font-lligat py-2 text-slate-300 hover:text-white hover:bg-[#0A1A3D] rounded-md justify-center"
											title={link.label}
										>
											<Icon className="shrink-0 text-xl" aria-hidden="true" />
										</Link>
									</li>
								);
							})}
						</ul>
					</div>
					{isAuthenticated && user && (
						<div
							className="flex justify-center hover:bg-[#0A1A3D] rounded-md hover:cursor-pointer"
							onClick={() => navigate(`/profile/${user.username}`)}
						>
							<img
								src={user.profile_picture as string}
								alt="User Avatar"
								referrerPolicy="no-referrer"
								className="w-10 h-10 object-cover rounded-full"
							/>
						</div>
					)}
				</nav>
			) : (
				<nav className="bg-slate-950/95 border-r-2 border-r-slate-800 p-4 w-1/6 min-h-screen flex flex-col">
					<div>
						<Link to="/">
							<h1 className="font-semibold mx-3 uppercase text-2xl font-playfair text-center text-white">
								Tale Weaver
							</h1>
						</Link>
						<p className="text-slate-300 font-lligat italic text-xs text-center mt-1">
							a community for role-players
						</p>
					</div>
					<div className="flex flex-col flex-1 items-center justify-center">
						<ul className="flex flex-col gap-2 uppercase text-base font-semibold w-full">
							<button
								onClick={() => navigate("/starter/new")}
								className="flex items-center my-2 px-1 py-1.5 justify-center text-lg font-lligat text-white hover:text-white rounded-md bg-sky-500/90 hover:bg-sky-600 hover:cursor-pointer"
							>
								Create Starter
							</button>
							{navLinks.map(link => {
								const Icon = link.icon;

								return (
									<li key={link.to}>
										<Link
											to={link.to}
											className="flex items-center gap-3 px-4 text-lg font-lligat py-2 text-slate-300 hover:text-white hover:bg-[#0A1A3D] rounded-md"
										>
											<Icon className="shrink-0 text-lg" aria-hidden="true" />
											<span>{link.label}</span>
										</Link>
									</li>
								);
							})}
						</ul>
					</div>
					{isAuthenticated && user && (
						<div
							className="flex flex-row hover:bg-[#0A1A3D] p-2 rounded-md hover:cursor-pointer"
							onClick={() => navigate(`/profile/${user.username}`)}
						>
							<img
								src={user.profile_picture as string}
								alt="User Avatar"
								referrerPolicy="no-referrer"
								className="w-10 h-10 rounded-full"
							/>
							<div className="flex flex-col justify-center ml-2 font-lligat">
								<p className="font-semibold text-white">@{user.username}</p>
								<p className="text-sm text-gray-400">
									{user.first_name} {user.last_name}
								</p>
							</div>
						</div>
					)}
				</nav>
			)}
			<div className="flex-1 bg-linear-to-bl from-gray-950 to-blue-950">
				<main
					className={`bg-black/30 overflow-y-auto h-full text-white ${isInboxRoute ? "p-0" : "p-20"}`}
				>
					<Outlet />
				</main>
			</div>
		</div>
	);
}
