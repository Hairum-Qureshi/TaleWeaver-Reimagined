import { FaDiscord } from "react-icons/fa";

export default function DiscordOAuthButton() {
	return (
		<button
			className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-indigo-300/20 bg-indigo-500 px-4 py-3.5 font-medium text-white shadow-lg shadow-indigo-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-400 hover:shadow-xl active:translate-y-0"
			onClick={() =>
				(window.location.href = import.meta.env.VITE_DISCORD_OAUTH2_URL)
			}
		>
			<span className="flex h-5 w-5 items-center justify-center font-bold">
				<FaDiscord />
			</span>
			Sign in with Discord
		</button>
	);
}
