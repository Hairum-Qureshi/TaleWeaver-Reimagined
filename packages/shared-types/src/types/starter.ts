export type StarterOwner = {
    id: string;
    username: string;
    profile_picture: string | null;
};

export type Starter = {
    id: string;
    content: string;
    character_id: string | null;
    tags: string[] | null;
    owner_id: string;
    num_likes: number;
    created_at: string;
    updated_at: string;
};

export type StarterWithOwner = Starter & {
    owner: StarterOwner;
};