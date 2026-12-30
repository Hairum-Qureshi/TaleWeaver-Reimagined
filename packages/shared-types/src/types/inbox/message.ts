type Message = {
	id: string;
	chat_id: string;
	sender_id: string;
	content: string;
	is_pinned: boolean;
	reply_to_msg_id: string | null;
	form: "OOC" | "IC";
	created_at: Date;
	updated_at: Date;
};

export type { Message };
