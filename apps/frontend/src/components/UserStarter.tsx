import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import type { StarterWithOwner } from "@repo/shared-types";
import { formatDistanceToNowStrict } from "date-fns";
import StarterMarkdown from "./StarterMarkdown";

export default function UserStarter({
	starter
}: {
	starter: StarterWithOwner;
}) {
	// TODO - add a tag style

	return (
		<div className="w-full border-2 border-slate-600 p-4 rounded-md bg-slate-900/90">
			<div className="flex items-center gap-4">
				<img
					src={starter.owner?.profile_picture as string}
					alt="User Avatar"
					referrerPolicy="no-referrer"
					className="w-12 h-12 rounded-full object-cover"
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
				<div className="ml-auto flex items-center gap-2">
					<FaEdit className="inline text-sky-500 mr-1 text-xl hover:text-sky-400 hover:cursor-pointer" />
					<MdDelete className="inline text-red-500 mr-1 text-xl hover:text-red-400 hover:cursor-pointer" />
				</div>
			</div>
			<div className="flex flex-col space-y-4">
				<div className="text-slate-300 font-doppio wrap-anywhere">
					<StarterMarkdown content={starter.content} />
				</div>
				<div className="flex ml-auto">
					<span className="flex items-center gap-1">
						<FaRegHeart className="inline text-red-500 mx-1 text-xl hover:text-red-400 hover:cursor-pointer" />
						<span className="text-sm text-slate-500 font-doppio">
							{starter.num_likes} Likes
						</span>
					</span>
				</div>
			</div>
		</div>
	);
}
