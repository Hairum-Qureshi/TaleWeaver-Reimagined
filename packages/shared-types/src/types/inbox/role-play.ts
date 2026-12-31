type RolePlayUser = {
	id: string;
	username: string;
	profile_picture: string;
};

type RolePlayParticipant = {
	id: string;
	chat_id: string;
	user_id: string;
	chat_is_muted: boolean;
	chat_is_pinned: boolean;
	latest_message_read_id: string | null;
	created_at: string;
	updated_at: string;
};

type RolePlayParticipantWithUser = RolePlayParticipant & {
	user: RolePlayUser;
};

type RolePlayMessage = {
	id: string;
	content: string;
	form: "IC" | "OOC";
	created_at: string;
	updated_at: string;
};

type RolePlayChat = {
	id: string;
	latest_message_id: string | null;
	starter_id: string;
	initiator_id: string;
	created_at: string;
	updated_at: string;
	ended_at: string | null;
	latest_message: RolePlayMessage | null;
	participants: RolePlayParticipantWithUser[];
};

type RolePlay = RolePlayParticipant & {
	chat: RolePlayChat;
};

export type {
	RolePlayUser,
	RolePlayParticipant,
	RolePlayParticipantWithUser,
	RolePlayMessage,
	RolePlayChat,
	RolePlay
};
