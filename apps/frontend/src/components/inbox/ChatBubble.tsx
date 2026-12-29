import { CiGlobe } from "react-icons/ci";
import { IoCheckmarkDoneOutline } from "react-icons/io5";

export default function ChatBubble({
	isOOC,
	you
}: {
	isOOC: boolean;
	you?: boolean;
}) {
	// TODO - Implement right click custom context menu for:
	// * Editing message/
	// * Deleting message
	// * Pinning message
	// * Reacting to message
	// * Changing message to OOC/IC

	return (
		<div
			className={`flex w-3/4 min-w-0 gap-3 p-2 ${
				you ? "self-end flex-row-reverse" : "self-start"
			}`}
		>
			<img
				src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuMkCDwhnXqeBWSpz1wff8IpFq3qyNv3cFODGE-G-OSg&s=10"
				draggable={false}
				className={`${!you ? "w-10 h-10 object-cover rounded-full shrink-0" : "w-10 h-10 object-cover rounded-full shrink-0"}`}
			/>
			<div className="flex flex-col">
				<div
					className={`flex-1 min-w-0 rounded-md border p-2 ${isOOC ? "bg-blue-950/70 border-blue-600/60" : "bg-purple-950/70 border-purple-600/60"}`}
				>
					{isOOC && (
						<p className="text-blue-400 font-doppio text-xs mb-1 bg-blue-900 border border-blue-700 w-fit px-1 rounded-md">
							OOC
						</p>
					)}
					<p className="text-white font-doppio text-sm wrap-anywhere whitespace-pre-wrap">
						Your message content here.
						loremawrawrawrwarwloremawrawrawrwarwarwarawrloremawrawrawrwarwarwarawrloremawrawrawrwarwarwarawrloremawrawrawrwarwarwarawrloremawrawrawrwarwarwarawrarwarawr
					</p>
				</div>
				<div
					className={`flex items-center gap-1 ${
						you ? "self-start flex-row" : "self-end flex-row-reverse"
					}`}
				>
					<IoCheckmarkDoneOutline className="text-slate-300 text-sm shrink-0" />
					<p className="text-white flex flex-row items-center font-doppio text-xs my-1 bg-gray-900 w-fit px-1 rounded-md">
						10:30 PM{" "}
						{!you && (
							<span className="text-gray-400 flex flex-row items-center ml-1">
								<span className="text-white">{" /"}</span>
								<CiGlobe className="inline mx-1 text-slate-300" />
								<span>+2 hrs</span>
							</span>
						)}
					</p>
				</div>
			</div>
		</div>
	);
}
