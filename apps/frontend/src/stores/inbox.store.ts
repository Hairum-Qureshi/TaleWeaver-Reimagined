import { create } from "zustand";

type ChatState = {
	starterDetails: {
		starterId: string;
		userId: string;
		username: string;
		profilePicture: string;
		userStatus: string | null;
	};
	setStarterDetails: (details: {
		starterId: string;
		userId: string;
		username: string;
		profilePicture: string;
		userStatus: string | null;
	}) => void;
	isComposing: boolean;
	setIsComposing: (composing: boolean) => void;
};

export const useInboxStore = create<ChatState>(set => ({
	starterDetails: {
		starterId: "",
		userId: "",
		username: "",
		profilePicture: "",
		userStatus: null
	},
	setStarterDetails: details => set({ starterDetails: details }),
	isComposing: false,
	setIsComposing: composing => set({ isComposing: composing })
}));
