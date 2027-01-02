import type {
	RolePlayMessage,
	RolePlayParticipant,
	RolePlayUser,
} from "./role-play.js";
import type { UserPayload } from "../user.js";

type RolePlayParticipantUser = RolePlayUser & {
	activity_status: UserPayload["activity_status"];
};

type RolePlayDetailsParticipant = RolePlayParticipant & {
	user: RolePlayParticipantUser;
};

type RolePlayStarter = {
	id: string;
	content: string;
	character_id: string | null;
	owner_id: string;
	tags: string[] | null;
	num_likes: number;
	created_at: string;
	updated_at: string;
	owner: RolePlayUser & {
		timezone: string;
	};
};

type RolePlayChatMessageSender = RolePlayUser & {
	timezone: string;
};

type RolePlayChatMessage = RolePlayMessage & {
	chat_id: string;
	sender_id: string;
	is_pinned: boolean;
	reply_to_msg_id: string | null;
	sender: RolePlayChatMessageSender;
};

type RolePlayChatDetails = {
	id: string;
	created_at: string;
	updated_at: string;
	ended_at: string | null;
	starter: RolePlayStarter | null;
	participants: RolePlayDetailsParticipant[];
	messages: RolePlayChatMessage[];
};

export type {
	RolePlayStarter,
	RolePlayChatMessageSender,
	RolePlayChatMessage,
	RolePlayParticipantUser,
	RolePlayDetailsParticipant,
	RolePlayChatDetails,
};
