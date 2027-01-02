import { CiGlobe } from "react-icons/ci";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { format } from "date-fns";
import { getTimezoneOffset } from "../../lib/timezone-offset-finder";

export default function ChatBubble({
	isOOC,
	you,
	content,
	senderPfp,
	sentAt,
	messageIsPinned,
	isLastMessage,
	partnerTimezone
}: {
	isOOC: boolean;
	you: boolean;
	content: string;
	senderPfp: string;
	sentAt: string;
	messageIsPinned: boolean;
	isLastMessage: boolean;
	partnerTimezone: string;
}) {
	// TODO - Implement right click custom context menu for:
	// * Editing message/
	// * Deleting message
	// * Pinning message
	// * Reacting to message
	// * Changing message to OOC/IC

	// TODO - handle UI for showing a pinned message
    // TODO - add logic for displaying a message bubble with a response

	const currUserTimezoneOffset = getTimezoneOffset(
		Intl.DateTimeFormat().resolvedOptions().timeZone
	);
	const timezoneOffset = getTimezoneOffset(partnerTimezone);
	const difference = timezoneOffset - currUserTimezoneOffset;

	return (
		<div
			className={`flex w-3/4 min-w-0 gap-3 p-2 ${
				you ? "self-end flex-row-reverse" : "self-start"
			}`}
		>
			<img
				src={senderPfp}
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
						{content}
					</p>
				</div>
				<div
					className={`flex items-center gap-1 ${
						you ? "self-start flex-row" : "self-end flex-row-reverse"
					}`}
				>
					{isLastMessage && (
						<IoCheckmarkDoneOutline className="text-slate-300 text-sm shrink-0" />
					)}
					<p className="text-white flex flex-row items-center font-doppio text-xs my-1 bg-gray-900 w-fit px-1 rounded-md">
						{format(new Date(sentAt), "hh:mm a")}{" "}
						{!you && (
							<span className="flex flex-row items-center text-gray-400">
								{difference !== 0 && (
									<>
										{difference > 0 && (
											<>
												<span className="text-white">/</span>
												<CiGlobe className="mx-1 inline text-slate-300" />
											</>
										)}
										<span className="ml-1">
											{difference > 0
												? `+${difference} HOURS AHEAD`
												: `${difference} HOURS BEHIND`}
										</span>
									</>
								)}
							</span>
						)}
					</p>
				</div>
			</div>
		</div>
	);
}
