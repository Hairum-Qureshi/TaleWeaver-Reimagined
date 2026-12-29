type Chat = {
	id: string;
	latest_message: string | null;
	starter_id: string | null;
	initiator_id: string;
	created_at: Date;
	updated_at: Date;
	ended_at: Date | null;
};

export type { Chat };
