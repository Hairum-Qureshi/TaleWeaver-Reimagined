import { useInboxStore } from "../../stores/inbox.store";
import { useCreateNewRolePlay } from "../../api/generated";
import { queryClient } from "../../lib/queryClient";
import {
	getCreateNewRolePlayMutationKey,
	getGetAllRolePlaysQueryKey
} from "../../api/generated";
import { useNavigate } from "react-router-dom";
import { FiSend } from "react-icons/fi";

export default function ComposingSendButton({
	messageContent,
	setMessageContent,
	replyMode,
    starterDetails
}: {
	messageContent: string;
	setMessageContent: (content: string) => void;
	replyMode: "OOC" | "IC";
    starterDetails: { starterId: string } | null;
}) {
	const { setStarterDetails } = useInboxStore();
	const { mutate: createNewRolePlay } = useCreateNewRolePlay();
	const navigate = useNavigate();

	return (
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
	);
}
