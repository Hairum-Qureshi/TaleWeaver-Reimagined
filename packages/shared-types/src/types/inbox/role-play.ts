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

type RolePlayChat = {
	id: string;
	latest_message: string | null;
	starter_id: string;
	initiator_id: string;
	created_at: string;
	updated_at: string;
	ended_at: string | null;
	participants: RolePlayParticipantWithUser[];
};

type RolePlay = RolePlayParticipant & {
	chat: RolePlayChat;
};

export type {
	RolePlayUser,
	RolePlayParticipant,
	RolePlayParticipantWithUser,
	RolePlayChat,
	RolePlay
};
