import { useState } from "react";
import { useGetRolePlayById } from "../../api/generated";
import FormsRadioButtons from "./buttons/FormsRadioButtons";
import { useParams } from "react-router-dom";
import MainChatHeader from "./MainChatHeader";
import { FiSmile } from "react-icons/fi";
import { useInboxStore } from "../../stores/inbox.store";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import ChatBubble from "./ChatBubble";
import type { RolePlayChatMessage } from "@repo/shared-types";
import ComposingSendButton from "./buttons/ComposingSendButton";
import MessageSendButton from "./buttons/MessageSendButton";

export default function MainChat() {
	const [showMenu, setShowMenu] = useState(false);
	const { starterDetails, isComposing } = useInboxStore();
	const [replyMode, setReplyMode] = useState<"OOC" | "IC">("OOC");

	const { rpChatId } = useParams();
	const { data: user } = useCurrentUser();

	const [messageContent, setMessageContent] = useState("");

	const isChatSelected = isComposing || !!rpChatId;

	// TODO - need to show dynamic activity status on the chat header based on the user's activity
	// TODO - for an actual role-play and not a composing one, show the partner's starter in chat too
	// TODO - add emoji picker for composing messages

	const { data } = useGetRolePlayById(rpChatId as string);

	const partner = data?.participants?.filter(p => p.user.id !== user?.id)[0]
		?.user;
	console.log(data?.starter?.owner?.timezone);

	return (
		<div
			className="flex-1 flex flex-col min-h-0"
			onClick={() => setShowMenu(false)}
		>
			{isChatSelected ? (
				<>
					{isComposing && starterDetails ? (
						<MainChatHeader
							setShowMenu={setShowMenu}
							showMenu={showMenu}
							profilePicture={starterDetails?.profilePicture}
							username={starterDetails?.username}
							customStatus={starterDetails?.userStatus}
							hideMenu={isComposing}
							partnerTimezone={null}
						/>
					) : (
						<MainChatHeader
							setShowMenu={setShowMenu}
							showMenu={showMenu}
							profilePicture={partner?.profile_picture as string}
							username={partner?.username as string}
							customStatus={partner?.activity_status as string}
							hideMenu={false}
							partnerTimezone={data?.starter?.owner?.timezone as string}
						/>
					)}
					<div className="flex-1 min-h-0 overflow-y-auto">
						<div className="flex flex-col gap-3 p-3">
							{data?.messages?.length
								? data.messages.map((message: RolePlayChatMessage) => (
										<ChatBubble
											key={message.id}
											isOOC={message.form === "OOC"}
											you={message.sender_id === user?.id}
											content={message.content}
											senderPfp={message.sender.profile_picture}
											sentAt={message.created_at}
											messageIsPinned={message.is_pinned}
											isLastMessage={
												data?.messages?.[data.messages.length - 1]?.id ===
												message.id
											}
											partnerTimezone={message.sender?.timezone}
										/>
									))
								: null}
						</div>
					</div>
					<div
						className={`${isComposing ? "px-3 pb-4" : "p-3"} w-full shrink-0 border-t border-slate-700 bg-slate-900`}
					>
						{isComposing && (
							<FormsRadioButtons
								setReplyMode={setReplyMode}
								replyMode={replyMode}
							/>
						)}
						<form
							className={`overflow-hidden rounded-xl border transition-colors ${
								replyMode === "OOC"
									? "border-blue-700 bg-slate-900 bg-linear-to-r from-blue-900/15 to-blue-900/15 focus-within:border-blue-500"
									: "border-slate-600 bg-slate-900 focus-within:border-indigo-500"
							}`}
						>
							<textarea
								className="block w-full h-15 overflow-auto resize-none bg-transparent px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-700"
								placeholder={
									replyMode === "OOC"
										? "Write an OOC message..."
										: "Write an IC message..."
								}
								rows={3}
								value={messageContent}
								onChange={e => setMessageContent(e.target.value)}
							/>

							<div className="flex items-center justify-between px-3 pb-3">
								<button
									type="button"
									title="Add emoji"
									aria-label="Add emoji"
									className="cursor-pointer rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-slate-100"
								>
									<FiSmile size={21} />
								</button>
								{isComposing ? (
									<ComposingSendButton
										messageContent={messageContent}
										setMessageContent={setMessageContent}
										replyMode={replyMode}
										starterDetails={starterDetails}
									/>
								) : (
									<MessageSendButton />
								)}
							</div>
						</form>
					</div>
				</>
			) : (
				<h1 className="text-center flex items-center justify-center h-full text-3xl my-20 font-doppio text-sky-400">
					Select a chat to resume role-playing!
				</h1>
			)}
		</div>
	);
}
