import { create } from "zustand";

type ChatState = {
	starterDetails: {
		id: string;
		username: string;
		profilePicture: string;
		userStatus: string | null;
	};
	setStarterDetails: (details: {
		id: string;
		username: string;
		profilePicture: string;
		userStatus: string | null;
	}) => void;
	isComposing: boolean;
	setIsComposing: (composing: boolean) => void;
};

export const useInboxStore = create<ChatState>(set => ({
	starterDetails: {
		id: "",
		username: "",
		profilePicture: "",
		userStatus: ""
	},
	setStarterDetails: details => set({ starterDetails: details }),
	isComposing: false,
	setIsComposing: composing => set({ isComposing: composing })
}));
