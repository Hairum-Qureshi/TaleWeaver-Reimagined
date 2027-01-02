import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import MainChatHeader from "./MainChatHeader";
import { FiSmile, FiSend } from "react-icons/fi";
import { useInboxStore } from "../../stores/inbox.store";
import {
	getCreateNewRolePlayMutationKey,
	getGetAllRolePlaysQueryKey,
	useCreateNewRolePlay,
	useGetRolePlayById
} from "../../api/generated";
import { queryClient } from "../../lib/queryClient";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import ChatBubble from "./ChatBubble";

export default function MainChat() {
	const [showMenu, setShowMenu] = useState(false);
	const { starterDetails, isComposing, setStarterDetails } = useInboxStore();
	const [replyMode, setReplyMode] = useState<"OOC" | "IC">("OOC");
	const { rpChatId } = useParams();
	const { data: user } = useCurrentUser();

	const [messageContent, setMessageContent] = useState("");

	const isChatSelected = isComposing || !!rpChatId;

	const { mutate: createNewRolePlay } = useCreateNewRolePlay();

	// TODO - need to show dynamic activity status on the chat header based on the user's activity

	const navigate = useNavigate();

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
								? data.messages.map(message => (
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
							{/* <ChatBubble isOOC={true} you={true} />
					<ChatBubble isOOC={false} you={true} />
					<ChatBubble isOOC={true} />
					<ChatBubble isOOC={false} you={true} /> */}
						</div>
					</div>
					<div
						className={`${isComposing ? "px-3 pb-4" : "p-3"} w-full shrink-0 border-t border-slate-700 bg-slate-900`}
					>
						{isComposing && (
							<div className="w-full my-4">
								<div className="flex flex-col gap-2">
									<label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 has-checked:border-blue-500 has-checked:bg-blue-500/10 has-checked:text-blue-200 font-doppio">
										<input
											type="radio"
											name="replyMode"
											value="OOC"
											className="h-4 w-4 accent-blue-500"
											checked={replyMode === "OOC"}
											onChange={() => setReplyMode("OOC")}
										/>
										<span>Reply in OOC (out of character)</span>
									</label>

									<label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 has-checked:border-indigo-500 has-checked:bg-indigo-500/10 has-checked:text-indigo-100 font-doppio">
										<input
											type="radio"
											name="replyMode"
											value="IC"
											className="h-4 w-4 accent-indigo-500"
											checked={replyMode === "IC"}
											onChange={() => setReplyMode("IC")}
										/>
										<span>Continue the story (IC) (in character)</span>
									</label>
								</div>
							</div>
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
								<button
									type="submit"
									className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
									onClick={e => {
										e.preventDefault();
										if (!starterDetails?.starterId) return;
										if (!messageContent) {
											alert("Message content cannot be empty.");
											return;
										}
										if (messageContent.length > 1000) {
											alert("Message content cannot exceed 1000 characters.");
											return;
										}
										if (messageContent.length < 10) {
											alert("Message content must be at least 10 characters.");
											return;
										}

										createNewRolePlay(
											{
												data: {
													starterId: starterDetails.starterId,
													messageContent,
													messageForm: replyMode
												}
											},
											{
												onSuccess: async rpLink => {
													console.log(rpLink);
													navigate(`/inbox/${rpLink}/rp`);
													setMessageContent("");
													setStarterDetails(null);
													await Promise.all([
														queryClient.invalidateQueries({
															queryKey: getGetAllRolePlaysQueryKey()
														}),
														queryClient.invalidateQueries({
															queryKey: getCreateNewRolePlayMutationKey()
														})
													]);
												},
												onError: error => {
													console.error(error);
												}
											}
										);
									}}
								>
									Send
									<FiSend size={16} />
								</button>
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
