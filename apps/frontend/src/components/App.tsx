import { BrowserRouter, Route, Routes } from "react-router-dom";
import Guide from "../pages/Guide";
import FAQ from "../pages/FAQ";
import StarterForm from "../pages/StarterForm";
import Starter from "../pages/Starter";
import Notifications from "../pages/Notifications";
import AllRolePlayers from "../pages/AllRolePlayers";
import AllStarters from "../pages/AllStarters";
import Loading from "./Loading";
import AuthWrapper from "./middleware/AuthWrapper";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";
import TermsOfService from "../pages/TermsOfService";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { useAuthStore } from "../stores/auth.store";
import { useEffect } from "react";
import "../css/index.css";
import Navbar from "./Navbar";
import LikedAds from "../pages/LikedAds";
import Inbox from "../pages/Inbox";
import CharacterBios from "../pages/CharacterBios";
import WritingSamples from "../pages/WritingSamples";
import Templates from "../pages/Templates";
import useSocketStore from "../stores/socket.store";
import { useCurrentUser } from "../hooks/useCurrentUser";
import useInitializeAuth from "../hooks/useIntializeAuth";

export default function App() {
	const { error } = useInitializeAuth();
	const status = useAuthStore(state => state.status);
	const connectSocket = useSocketStore(state => state.connectSocket);
	const disconnectSocket = useSocketStore(state => state.disconnectSocket);
	const { data: user } = useCurrentUser(status === "authenticated");

	useEffect(() => {
		if (!user) return;

		connectSocket();

		return () => {
			disconnectSocket();
		};
	}, [user]);

	if (status === "initializing") {
		if (error) return <p>Unable to verify your session. Please reload.</p>;

		return <Loading />;
	}

	return (
		<BrowserRouter>
			<GoogleOAuthProvider
				clientId={import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID}
			>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/terms-of-service" element={<TermsOfService />} />
					<Route element={<Navbar />}>
						<Route path="/all-starters" element={<AllStarters />} />
						<Route element={<AuthWrapper />}>
							<Route path="/profile/:username" element={<Profile />} />
							<Route path="/liked-ads" element={<LikedAds />} />
							<Route path="/character-bios" element={<CharacterBios />} />
							<Route path="/writing-samples" element={<WritingSamples />} />
							<Route path="/starter/new" element={<StarterForm />} />
							<Route path="/starter/:starterId" element={<Starter />} />
							<Route path="/starter/:id/edit" element={<StarterForm />} />
							<Route path="/notifications" element={<Notifications />} />
							<Route path="/guide" element={<Guide />} />
							<Route path="/faq" element={<FAQ />} />
							<Route path="/created-templates" element={<Templates />} />
							<Route path="/role-players" element={<AllRolePlayers />} />
							<Route path="/inbox" element={<Inbox />} />
							<Route path="/inbox/:rpChatId/rp" element={<Inbox />} />
						</Route>
					</Route>

					<Route path="/privacy-policy" element={<PrivacyPolicy />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</GoogleOAuthProvider>
		</BrowserRouter>
	);
}
