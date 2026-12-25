import GoogleOAuthButton from "../components/buttons/GoogleOAuthButton";
import { useAuthStore } from "../stores/auth.store";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { Link } from "react-router-dom";
import SignOutButton from "../components/buttons/SignOutButton";
import useGoogleAuth from "../hooks/useGoogleAuth";
import { FaUser } from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import { FaShield } from "react-icons/fa6";
import { FaDownload } from "react-icons/fa6";
import FeatureBullet from "../components/FeatureBullet";
import { TbAdCircleOff } from "react-icons/tb";
import DiscordOAuthButton from "../components/buttons/DiscordOAuthButton";
import { TbRobotOff } from "react-icons/tb";

export default function Home() {
	const status = useAuthStore(state => state.status);

	// When accessing current-user data inside a public route or component, you should pass an explicit enabled condition to the useCurrentUser hook. Without the enabled condition, every unauthenticated visitor could trigger a current-user request, receive a 401, and unnecessarily trigger the Axios refresh interceptor.
	const { data: user } = useCurrentUser(status === "authenticated");
	const { signOutIsError } = useGoogleAuth();

	return (
		<div className="min-h-screen max-h-screen bg-linear-to-bl from-gray-950 to-blue-950 relative overflow-hidden flex flex-col">
			<div className="bg-black/30 flex items-center">
				<div className="flex flex-col min-h-screen w-1/2 p-10">
					<h1 className="font-playfair mt-5 text-7xl text-white mx-8">
						Great stories are written
						<em className="text-sky-200 ml-3">together.</em>
					</h1>
					<div className="mx-8">
						<p className="text-slate-300 my-10 text-xl font-serif">
							Find your next writing partner and bring your characters to life
							in a site that has all the essentials a text-based role-player
							needs.
						</p>
						<div className="flex flex-col gap-4">
							<FeatureBullet
								icon={<FaUser />}
								header="Find your kind of writer"
								text="Discover partners who share your interests, genres, and writing style."
							/>
							<FeatureBullet
								icon={<MdMessage />}
								header="Write without distractions"
								text="Immerse yourself in stories with rich text, drafts, and pinned messages."
							/>
							<FeatureBullet
								icon={<FaShield />}
								header="Your space, your boundaries"
								text="Stay in control of who you interact with and how you connect."
							/>
							<FeatureBullet
								icon={<TbAdCircleOff />}
								header="Ad-Free experience"
								text="Enjoy an uninterrupted writing experience with no ads."
							/>
							<FeatureBullet
								icon={<FaDownload />}
								header="Download stories"
								text="Easily download your stories you've made with your writing partners."
							/>
							<FeatureBullet
								icon={<TbRobotOff />}
								header="No AI interference"
								text="Focus on human creativity without AI-generated content."
							/>
						</div>
					</div>
				</div>
				<div className="flex min-h-screen w-1/2 items-center justify-center px-12">
					<div className="relative flex w-full max-w-lg flex-col items-center rounded-3xl border border-white/10 bg-white/[0.055] px-10 py-12 shadow-2xl shadow-black/20 backdrop-blur-sm">
						{/* Branding */}
						<span className="font-playfair mb-5 text-3xl tracking-wide text-indigo-200">
							TaleWeaver
						</span>

						{/* Heading */}
						<h2 className="font-playfair text-center text-4xl leading-[1.18] tracking-tight text-white text-balance">
							Create stories that are{" "}
							<em className="text-indigo-200">worth getting lost in.</em>
						</h2>

						{/* Authentication */}
						<div className="mt-8 flex w-full max-w-sm flex-col gap-3">
							<p className="mb-1 text-center font-serif text-sm text-slate-400">
								Choose a cozy way to join/login
							</p>
							<GoogleOAuthButton />
							<DiscordOAuthButton />
						</div>

						{/* Legal disclaimer */}
						<p className="mt-7 max-w-sm text-center font-serif text-xs leading-relaxed text-slate-400">
							By continuing, you agree to our{" "}
							<Link
								to="/terms-of-service"
								className="text-slate-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
							>
								Terms of Service
							</Link>{" "}
							and{" "}
							<Link
								to="/privacy-policy"
								className="text-slate-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
							>
								Privacy Policy
							</Link>
							.
						</p>
					</div>
				</div>
			</div>

			{/* <div className="flex my-10 flex-col items-center gap-10">
				{status === "authenticated" && user ? (
					<h1 className="text-3xl font-bold">
						Welcome back, {user.first_name}!
					</h1>
				) : (
					<h1 className="text-3xl font-bold">Welcome to the website!</h1>
				)}
				{status === "authenticated" ? (
					<>
						<Link to="/profile" className="text-blue-500 hover:underline">
							Visit your profile
						</Link>
						<SignOutButton />
						{signOutIsError && status === "authenticated" && (
							<p className="text-sm text-red-500">
								Unable to sign out. Please try again.
							</p>
						)}
					</>
				) : (
					<>
						<h1 className="text-3xl font-semibold text-black">
							Click below to sign into Google!
						</h1>
						<GoogleOAuthButton />
					</>
				)}
			</div> */}
		</div>
	);
}
