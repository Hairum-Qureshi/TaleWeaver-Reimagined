export type StarterPayload = {
	id: string;
	content: string;
	character_id: string | null;
	tags: string[] | null;
	owner_id: string;
	created_at: Date;
	updated_at: Date;
};
