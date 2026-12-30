import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import type { StarterWithOwner } from "@repo/shared-types";
import { formatDistanceToNowStrict } from "date-fns";
import StarterMarkdown from "./StarterMarkdown";
import { BsArrowReturnRight } from "react-icons/bs";
import { useAuthStore } from "../stores/auth.store";
import { useNavigate } from "react-router-dom";
import { useInboxStore } from "../stores/inbox.store";

export default function UserStarter({
	starter,
	owner
}: {
	starter: StarterWithOwner;
	owner: boolean;
}) {
	const status = useAuthStore(state => state.status);
	const navigate = useNavigate();
	const setStarterDetails = useInboxStore(state => state.setStarterDetails);
	const setIsComposing = useInboxStore(state => state.setIsComposing);

	return (
		<div className="w-full border-2 border-slate-600 p-4 rounded-md bg-slate-900/90">
			<div className="flex items-center gap-3">
				<img
					src={starter.owner?.profile_picture as string}
					alt="User Avatar"
					referrerPolicy="no-referrer"
					className="w-11 h-11 rounded-full object-cover border-2 border-slate-600"
				/>
				<div className="flex flex-col">
					<span className="font-bold font-doppio">
						@{starter.owner?.username}
					</span>
					<span className="text-sm text-slate-500 font-doppio">
						Posted{" "}
						{formatDistanceToNowStrict(new Date(starter.created_at), {
							addSuffix: true
						})}
					</span>
				</div>
				{owner && (
					<div className="ml-auto flex items-center gap-2">
						<FaEdit className="inline text-sky-500 mr-1 text-xl hover:text-sky-400 hover:cursor-pointer" />
						<MdDelete className="inline text-red-500 mr-1 text-xl hover:text-red-400 hover:cursor-pointer" />
					</div>
				)}
			</div>
			<div className="flex flex-col space-y-4">
				<div className="text-slate-300 font-doppio wrap-anywhere">
					<StarterMarkdown content={starter.content} />
				</div>
				{starter.tags && (
					<div>
						{starter.tags?.map(tag => (
							<span
								key={tag}
								className="inline-block bg-slate-700 text-slate-300 px-2 py-1 rounded-md text-sm font-doppio mr-2 hover:cursor-pointer"
							>
								#{tag}
							</span>
						))}
					</div>
				)}
				<div className="flex">
					{!owner && status === "authenticated" && (
						<button
							className="hover:cursor-pointer py-1 px-2 font-doppio bg-slate-800 text-sky-400  rounded-md mr-auto flex items-center gap-2 hover:bg-slate-700 active:bg-slate-800"
							onClick={() => {
								setStarterDetails({
									starterId: starter.id,
									userId: starter.owner?.id as string,
									username: starter.owner?.username as string,
									profilePicture: starter.owner?.profile_picture as string,
									userStatus: starter.owner?.user_status
								});
								setIsComposing(true);
								navigate("/inbox");
							}}
						>
							<BsArrowReturnRight className="inline text-sky-400 text-lg" />
							Respond to Starter
						</button>
					)}
					{status === "authenticated" && (
						<span className="flex items-center gap-1 ml-auto">
							<button>
								<FaRegHeart className="inline text-red-500 mx-1 text-xl hover:text-red-400 hover:cursor-pointer" />
							</button>
							<span className="text-sm text-slate-500 font-doppio">
								{starter.num_likes} Likes
							</span>
						</span>
					)}
				</div>
			</div>
		</div>
	);
}
