type UserPayload = {
	id: string;
	username: string;
	first_name: string;
	last_name: string;
	email: string;
	activity_status: "online" | "offline" | "away";
	provider: "google" | "discord";
	followers_count: number;
	following_count: number;
	starters_count: number;
	biography: string;
	timezone: string;
	age: string | null;
	provider_id: string;
	activity_status_text: string | null;
	gender: string | null;
	profile_picture: string | null;
	last_active_at: Date | null;
	created_at: Date;
	updated_at: Date;
};

export type { UserPayload };
