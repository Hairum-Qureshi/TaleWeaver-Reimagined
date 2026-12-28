export type Starter = {
	id: string;
	content: string;
	character_id: string | null;
	tags: string[] | null;
	owner_id: string;
	num_likes: number;
	created_at: Date;
	updated_at: Date;
};
