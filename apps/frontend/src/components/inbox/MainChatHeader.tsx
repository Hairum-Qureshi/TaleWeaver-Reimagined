import { FaBell } from "react-icons/fa";
import { GoKebabHorizontal } from "react-icons/go";
import MenuDropdown from "./MenuDropdown";
import { getTimezoneOffset } from "../../lib/timezone-offset-finder";

export default function MainChatHeader({
	setShowMenu,
	showMenu,
	profilePicture,
	username,
	customStatus,
	hideMenu,
	partnerTimezone
}: {
	setShowMenu: (show: boolean) => void;
	showMenu: boolean;
	profilePicture: string;
	username: string;
	customStatus: string | null;
	hideMenu: boolean;
	partnerTimezone: string | null;
}) {
	if (!partnerTimezone) return null;

	const currUserTimezoneOffset = getTimezoneOffset(
		Intl.DateTimeFormat().resolvedOptions().timeZone
	);
	const timezoneOffset = getTimezoneOffset(partnerTimezone);
	const difference = timezoneOffset - currUserTimezoneOffset;

	return (
		<div className="w-full h-14 shrink-0 px-3 border-b border-t border-slate-700 bg-slate-900 flex items-center gap-2">
			<img
				src={profilePicture}
				draggable={false}
				className="w-9 h-9 object-cover rounded-full"
			/>
			<div className="flex flex-col">
				<h1 className="text-base font-bold font-doppio">@{username}</h1>
				<p className="text-sm text-slate-400 font-doppio [font-variant-ligatures:none]">
					{customStatus ?? "No status"}
				</p>
			</div>
			{!hideMenu && (
				<>
					<div className="ml-auto flex flex-row items-center space-x-3 font-doppio">
						{/* Bell for notifying user if they've been quiet for X days */}
						<button className="hover:cursor-pointer rounded-lg p-2 text-slate-300 border-2 border-slate-700 hover:bg-slate-800">
							<FaBell size={18} />
						</button>
						<button
							className="hover:cursor-pointer rounded-lg p-2 text-slate-300 border-2 border-slate-700 hover:bg-slate-800"
							onClick={e => {
								e.stopPropagation();
								setShowMenu(!showMenu);
							}}
						>
							<GoKebabHorizontal size={18} />
						</button>
						{/* <p className="text-xs text-slate-400">
						@username is 2 hours ahead of you
					</p>
					<p className="text-xs text-slate-400">Their timezone is GMT+2</p> */}
					</div>
					{showMenu && <MenuDropdown timezoneDiff={difference} />}
				</>
			)}
		</div>
	);
}
