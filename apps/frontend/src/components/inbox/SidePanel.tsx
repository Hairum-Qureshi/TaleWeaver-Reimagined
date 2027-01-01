import type { RolePlay } from "@repo/shared-types";
import { useGetAllRolePlays } from "../../api/generated";
import RolePlayCard from "./RolePlayCard";
import { Link } from "react-router-dom";
import useSocketStore from "../../stores/socket.store";
import { useInboxStore } from "../../stores/inbox.store";

export default function SidePanel() {
	const { data: rolePlays, isPending: roleplaysIsPending } =
		useGetAllRolePlays();

	const connectedUsers = useSocketStore(state => state.connectedUsers);
	const { setIsComposing } = useInboxStore();

	return (
		<div
			className="w-[22%] overflow-y-auto [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:bg-slate-950
            [&::-webkit-scrollbar-thumb]:bg-slate-700 border-r border-slate-700"
		>
			<div className="sticky bg-slate-900 h-14 z-10 top-0 p-1 flex flex-col gap-3 border-b border-r border-t border-slate-700">
				<h1 className="text-xl font-bold font-doppio m-2">Your Role-Plays</h1>
			</div>
			<div className="p-2.5 bg-slate-900/90 border-r border-gray-800">
				<input
					type="text"
					placeholder="Search Role-Plays"
					className="w-full px-2 py-1 bg-black/20 border rounded-md text-white outline-none border-slate-700"
				/>
			</div>
			{rolePlays && !rolePlays.length ? (
				<p className="text-center flex items-center justify-center my-20 font-doppio text-sm text-gray-400">
					You currently don't have any Role-Plays. Respond to a starter to view
					it here.
				</p>
			) : roleplaysIsPending ? (
				<p className="text-center flex items-center justify-center my-20 font-doppio text-sm text-gray-400">
					Loading role-plays...
				</p>
			) : (
				(rolePlays as unknown as RolePlay[])?.map(rolePlay => {
					const { chat } = rolePlay;
					const partner = chat.participants[0];
					const latestMessage = chat.latest_message;

					if (!partner) return null;

					return (
						<Link
							to={`/inbox/${chat.id}/rp`}
							draggable={false}
							onClick={() => setIsComposing(false)}
						>
							<RolePlayCard
								key={chat.id}
								profilePicture={partner.user.profile_picture}
								username={partner.user.username}
								messagePreview={latestMessage?.content ?? ""}
								latestMessageTime={latestMessage?.created_at ?? ""}
								isActive={connectedUsers.has(partner.user.id)}
							/>
						</Link>
					);
				})
			)}
		</div>
	);
}
