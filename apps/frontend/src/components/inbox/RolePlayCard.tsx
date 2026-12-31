import { useState } from "react";
import { motion } from "motion/react";
import { MdOutlineLogout } from "react-icons/md";
import { IoPin } from "react-icons/io5";
import { FaBell } from "react-icons/fa";
import { FaBellSlash } from "react-icons/fa6";
import { formatDistanceToNowStrict } from "date-fns/formatDistanceToNowStrict";

const ACTION_WIDTH = 180;
const SWIPE_THRESHOLD = 60;

export default function RolePlayCard({
	profilePicture,
	username,
	messagePreview,
	latestMessageTime,
	isActive
}: {
	profilePicture: string;
	username: string;
	messagePreview: string;
	latestMessageTime: string;
	isActive: boolean;
}) {
	const [isOpen, setIsOpen] = useState(false);
	// TODO - need to show pinned icon
	// TODO - need to update the last sent message time
	// TODO - need to add a notification bubble
	// TODO - display user's activity status
	// TODO - later for the activity status, we'll need to handle the case where users set their status to DND or Idle

	return (
		<div className="relative overflow-hidden border border-gray-700">
			<div className="absolute inset-y-0 right-0 flex">
				<button
					type="button"
					className="w-15 bg-blue-600/80 hover:cursor-pointer hover:bg-blue-600 text-white flex flex-col items-center justify-center gap-1"
					onClick={() => {
						console.log("Pin DM");
						setIsOpen(false);
					}}
				>
					<IoPin size={18} />
					<span className="text-xs">Pin</span>
				</button>

				<button
					type="button"
					className="w-15 bg-gray-600/80 hover:cursor-pointer hover:bg-gray-600 text-white flex flex-col items-center justify-center gap-1"
					onClick={() => {
						console.log("Mute DM");
						setIsOpen(false);
					}}
				>
					<FaBellSlash size={18} />
					<span className="text-xs">Mute</span>
				</button>

				<button
					type="button"
					className="w-15 bg-red-600/80 hover:cursor-pointer hover:bg-red-600 text-white flex flex-col items-center justify-center gap-1"
					onClick={() => {
						console.log("Leave DM");
						setIsOpen(false);
					}}
				>
					<MdOutlineLogout size={18} />
					<span className="text-xs">Leave</span>
				</button>
			</div>
			<motion.div
				drag="x"
				dragConstraints={{
					left: -ACTION_WIDTH,
					right: 0
				}}
				dragElastic={0}
				dragMomentum={false}
				animate={{
					x: isOpen ? -ACTION_WIDTH : 0
				}}
				onDragEnd={(_, info) => {
					if (info.offset.x < -SWIPE_THRESHOLD) {
						setIsOpen(true);
					} else if (info.offset.x > SWIPE_THRESHOLD) {
						setIsOpen(false);
					}
				}}
				transition={{
					type: "spring",
					stiffness: 400,
					damping: 35
				}}
				className="relative z-10 p-3 flex flex-row bg-gray-900 touch-pan-y cursor-grab active:cursor-grabbing select-none"
			>
				<div className="relative">
					<img
						src={profilePicture}
						referrerPolicy="no-referrer"
						draggable={false}
						className="w-10 h-10 object-cover rounded-full shrink-0"
					/>
					<div
						className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ${isActive ? "bg-green-500" : "bg-red-500"}`}
					/>
				</div>
				<div className="flex flex-col gap-1 ml-3 min-w-0 flex-1">
					<p className="text-sm text-gray-400">@{username}</p>

					<p className="text-xs text-gray-500 truncate">{messagePreview}</p>
				</div>
				<div className="ml-2 text-xs text-gray-500 shrink-0">
					{formatDistanceToNowStrict(new Date(latestMessageTime), {
						addSuffix: true
					})
						.replace(/\bseconds?\b/g, "sec")
						.replace(/\bminutes?\b/g, "min.")
						.replace("hours", "hrs")
						.replace("hour", "hr.")}
				</div>
			</motion.div>
		</div>
	);
}
