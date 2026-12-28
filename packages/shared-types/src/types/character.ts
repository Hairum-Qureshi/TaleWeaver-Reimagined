export type Character = {
	id: string;
	name: string;
	picture: string;
	show_on_profile: boolean;
	about_me: string;
	original_or_canon: "original" | "canon";
	fandom: string | null;
	creator_id: string;
	gender: string;
	personality: string | null;
	traits: string | null;
	likes: string | null;
	dislikes: string | null;
	hobbies: string | null;
	created_at: Date;
	updated_at: Date;
};
