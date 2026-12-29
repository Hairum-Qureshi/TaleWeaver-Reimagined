type Participant = {
	id: string;
	chat_id: string;
	user_id: string;
	chat_is_muted: boolean;
	chat_is_pinned: boolean;
	latest_message_read_id: string | null;
	created_at: Date;
	updated_at: Date;
};

export type { Participant };
