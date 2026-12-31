import { create } from "zustand";
import { io, Socket } from "socket.io-client";
import { getGetAllStartersQueryKey } from "../api/generated";
import { queryClient } from "../lib/queryClient";

interface SocketStore {
	socket: Socket | null;
	connectSocket: () => void;
	disconnectSocket: () => void;
	setConnectedUsers: (users: string[]) => void;
	connectedUsers: Set<string>;
}

const useSocketStore = create<SocketStore>((set, get) => ({
	socket: null,
	setConnectedUsers: (users: string[]) => set({ connectedUsers: new Set(users) }),
	connectedUsers: new Set(),

	connectSocket: () => {
		const socket = io(import.meta.env.VITE_BACKEND_URL, {
			withCredentials: true
		});

		socket.on("connect", () => {
			console.log("Connected:", socket.id);

			socket.on("starter:created", async () => {
				await queryClient.invalidateQueries({
					queryKey: getGetAllStartersQueryKey()
				});
			});

			socket.on("notification:created", async () => {
				// TODO - refetch the current user's notifications cache when made
				console.log("You got a notification!");
			});

			socket.on("connectedUsers", data => {
				get().setConnectedUsers(data.users);
			});
		});

		socket.on("connect_error", err => {
			console.error("❌", err.message);
		});

		socket.on("disconnect", () => {
			console.log("Disconnected");
		});

		socket.on("connected", data => {
			console.log("Backend confirmed:", data);
		});

		socket.connect();
		set({ socket });
	},

	disconnectSocket: () => {
		const socket = get().socket;
		if (!socket) return;

		socket.disconnect();
		socket.removeAllListeners();
		set({ socket: null });
	}
}));

export default useSocketStore;
