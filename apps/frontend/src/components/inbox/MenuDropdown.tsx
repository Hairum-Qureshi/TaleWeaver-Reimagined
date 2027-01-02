import {
	FaRegClock,
	FaThumbtack,
	FaBellSlash,
	FaDownload
} from "react-icons/fa6";
import { FaRegUserCircle, FaImage, FaTrash, FaFlag } from "react-icons/fa";
import { LuMessageSquareText } from "react-icons/lu";
import { MdOutlineBlock, MdLogout } from "react-icons/md";
import { Link } from "react-router-dom";
import { IoMdInformationCircleOutline } from "react-icons/io";

export default function MenuDropdown({
	timezoneDiff
}: {
	timezoneDiff: number;
}) {
	return (
		<div className="absolute top-13 right-3 w-1/6 rounded-lg border border-slate-700 bg-slate-900 p-2 font-doppio shadow-xl">
			<div className="my-2 flex flex-row justify-center">
				<span className="flex items-center space-x-2 text-slate-300">
					<FaRegClock size={17} />
					{timezoneDiff === 0 ? (
						<p className="text-sm">Same timezone as you</p>
					) : (
						timezoneDiff !== 0 && (
							<>
								{timezoneDiff > 0
									? `+${timezoneDiff} hours ahead of you`
									: `${Math.abs(timezoneDiff)} hours behind you`}
							</>
						)
						// <p className="text-sm">
						// 	They are {timezoneDiff} hours ahead of you
						// </p>
					)}
				</span>
			</div>

			<hr className="my-4 border-slate-700" />

			<div className="flex flex-row gap-2">
				<button className="flex flex-1 cursor-pointer flex-col items-center gap-2 rounded-lg bg-slate-800 p-3 text-slate-300 hover:bg-slate-700 hover:text-white">
					<FaThumbtack size={20} />
					<span className="text-xs">Pin Role-Play</span>
				</button>

				<button className="flex flex-1 cursor-pointer flex-col items-center gap-2 rounded-lg bg-slate-800 p-3 text-slate-300 hover:bg-slate-700 hover:text-white">
					<FaBellSlash size={20} />
					<span className="text-xs">Mute Role-Play</span>
				</button>
			</div>

			<hr className="my-4 border-slate-700" />

			<div className="flex flex-col">
				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-slate-300 hover:bg-slate-800 hover:text-white">
					<LuMessageSquareText size={20} />
					<span className="text-base">Message Partner OOC</span>
				</button>

				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-slate-300 hover:bg-slate-800 hover:text-white">
					<FaRegUserCircle size={20} />
					<span className="text-base">Message As Character</span>
				</button>

				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-slate-300 hover:bg-slate-800 hover:text-white">
					<FaImage size={20} />
					<span className="text-base">Change Wallpaper</span>
				</button>

				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-slate-300 hover:bg-slate-800 hover:text-white">
					<FaDownload size={17} />
					<span className="text-base">Download Transcript</span>
				</button>
			</div>

			<hr className="my-4 border-slate-700" />

			<div className="flex flex-col">
				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-red-500 hover:bg-slate-800 hover:text-red-400">
					<FaTrash size={16} />
					<span className="text-base">Clear Chat</span>
				</button>

				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-red-500 hover:bg-slate-800 hover:text-red-400">
					<FaFlag size={16} />
					<span className="text-base">Report User</span>
				</button>

				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-red-500 hover:bg-slate-800 hover:text-red-400">
					<MdOutlineBlock size={20} />
					<span className="text-base">Block User</span>
				</button>

				<button className="flex cursor-pointer flex-row items-center gap-2 rounded-lg p-3 text-red-500 hover:bg-slate-800 hover:text-red-400">
					<MdLogout size={20} />
					<span className="text-base">Leave Chat</span>
				</button>
			</div>

			<hr className="my-4 border-slate-700" />

			<div className="text-sm text-slate-300 text-center">
				<p className="mb-2 flex items-center justify-center">
					<IoMdInformationCircleOutline className="inline mr-1 text-lg" />
					For information, read the
					<Link to="/guide" className="text-sky-400 underline ml-1">
						guide
					</Link>
				</p>
			</div>
		</div>
	);
}
