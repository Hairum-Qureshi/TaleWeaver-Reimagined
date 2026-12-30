import { create } from "zustand";

type ChatState = {
	starterDetails: {
		starterId: string;
		userId: string;
		username: string;
		profilePicture: string;
		userStatus: string | null;
	} | null;
	setStarterDetails: (details: {
		starterId: string;
		userId: string;
		username: string;
		profilePicture: string;
		userStatus: string | null;
	} | null) => void;
	isComposing: boolean;
	setIsComposing: (composing: boolean) => void;
};

export const useInboxStore = create<ChatState>(set => ({
	starterDetails: null,
	setStarterDetails: details => set({ starterDetails: details }),
	isComposing: false,
	setIsComposing: composing => set({ isComposing: composing })
}));
