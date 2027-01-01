import type {
	RolePlayMessage,
	RolePlayParticipantWithUser,
	RolePlayUser,
} from "./role-play.js";

type RolePlayStarter = {
	id: string;
	content: string;
	character_id: string | null;
	owner_id: string;
	tags: string[] | null;
	num_likes: number;
	created_at: string;
	updated_at: string;
	owner: RolePlayUser;
};

type RolePlayChatMessage = RolePlayMessage & {
	chat_id: string;
	sender_id: string;
	is_pinned: boolean;
	reply_to_msg_id: string | null;
	sender: RolePlayUser;
};

type RolePlayChatDetails = {
	id: string;
	created_at: string;
	updated_at: string;
	ended_at: string | null;
	starter: RolePlayStarter | null;
	participants: RolePlayParticipantWithUser[];
	messages: RolePlayChatMessage[];
};

export type {
	RolePlayStarter,
	RolePlayChatMessage,
	RolePlayChatDetails,
};
