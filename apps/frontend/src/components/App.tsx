import { BrowserRouter, Route, Routes } from "react-router-dom";
import AllStarters from "../pages/AllStarters";
import Loading from "./Loading";
import AuthWrapper from "./middleware/AuthWrapper";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";
import TermsOfService from "../pages/TermsOfService";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import { GoogleOAuthProvider } from "@react-oauth/google";
import useInitializeAuth from "../hooks/useIntializeAuth";
import { useAuthStore } from "../stores/auth.store";
import "../css/index.css";
import Navbar from "./Navbar";

export default function App() {
	const { error } = useInitializeAuth();
	const status = useAuthStore(state => state.status);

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
						</Route>
					</Route>
					<Route path="/privacy-policy" element={<PrivacyPolicy />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</GoogleOAuthProvider>
		</BrowserRouter>
	);
}
