import { useState } from "react";
import MainChatHeader from "./MainChatHeader";
import { FiSmile, FiSend } from "react-icons/fi";

export default function MainChat() {
	const [showMenu, setShowMenu] = useState(false);
	const chatSelected = false;

	return (
		<div
			className="flex-1 flex flex-col min-h-0"
			onClick={() => setShowMenu(false)}
		>
			{chatSelected ? (
				<>
					<MainChatHeader setShowMenu={setShowMenu} showMenu={showMenu} />

					<div className="flex-1 min-h-0 overflow-y-auto">
						<div className="flex flex-col gap-3 p-3">
							{/* <ChatBubble isOOC={true} you={true} />
					<ChatBubble isOOC={false} you={true} />
					<ChatBubble isOOC={true} />
					<ChatBubble isOOC={false} you={true} /> */}
						</div>
					</div>
					<div className="w-full shrink-0 border-t border-slate-700 bg-slate-900 p-3">
						<form className="overflow-hidden rounded-xl border border-slate-600 bg-slate-900 transition-colors focus-within:border-indigo-500">
							<textarea
								className="block w-full h-15 overflow-auto resize-none bg-transparent px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none [&::-webkit-scrollbar]:w-2
						[&::-webkit-scrollbar-track]:bg-slate-950
						[&::-webkit-scrollbar-thumb]:bg-slate-700"
								placeholder="Write a message..."
								rows={3}
							/>
							<div className="flex items-center justify-between px-3 pb-3">
								<button
									type="button"
									title="Add emoji"
									aria-label="Add emoji"
									className="cursor-pointer rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
								>
									<FiSmile size={21} />
								</button>
								<button
									type="submit"
									className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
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
