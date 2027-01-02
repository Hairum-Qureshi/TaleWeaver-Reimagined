import { FiSend } from "react-icons/fi";

export default function MessageSendButton() {
	return (
		<button
			type="submit"
			className="flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
		>
			Send
			<FiSend size={16} />
		</button>
	);
}
