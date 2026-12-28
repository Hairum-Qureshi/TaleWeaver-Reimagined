import { useGetAllStarters } from "../api/generated";
import UserStarter from "../components/UserStarter";
import { Link } from "react-router-dom";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useAuthStore } from "../stores/auth.store";

export default function AllStarters() {
	const { data: starters, isLoading } = useGetAllStarters();
	const status = useAuthStore(state => state.status);
	const { data: user } = useCurrentUser(status === "authenticated");

	// TODO - need to handle showing any attached characters that are apart of each starter (if any)
	// TODO - add pagination or infinite scrolling for starters list
	// TODO - add search and filter functionality for starters list
	// TODO - add delete and edit functionality for starters that you own (make sure to hide the buttons for starters you don't own)
	// TODO - add favorite functionality for starters

	return (
		<div className="flex flex-row gap-5">
			<div className="w-3/4 flex flex-col gap-4">
				<input
					type="text"
					placeholder="Search starters..."
					className="mb-4 p-2 border border-slate-600 rounded-md bg-slate-900 text-slate-300"
				/>
				{isLoading ? (
					<p className="text-slate-500 text-center font-doppio my-10">
						Loading starters...
					</p>
				) : starters?.length ? (
					starters.map(starter => (
						<UserStarter
							key={starter.id}
							starter={starter}
							owner={starter.owner_id === user?.id}
						/>
					))
				) : (
					<p className="text-slate-500 text-center font-doppio my-10">
						No starters found. <br />{" "}
						<Link to="/starter/new" className="text-sky-400">
							Click here to create one!
						</Link>
					</p>
				)}
			</div>

			<aside className="flex flex-col">
				<h2 className="text-xl font-bold mb-4">Sidebar Content</h2>
				<p className="text-slate-500">
					Additional information or links can go here.
				</p>
			</aside>
		</div>
	);
}
