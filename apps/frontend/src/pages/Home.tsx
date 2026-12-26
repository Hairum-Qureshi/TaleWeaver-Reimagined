import GoogleOAuthButton from "../components/buttons/GoogleOAuthButton";
import { Link, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import { FaShield } from "react-icons/fa6";
import { FaDownload } from "react-icons/fa6";
import FeatureBullet from "../components/FeatureBullet";
import { TbAdCircleOff } from "react-icons/tb";
import DiscordOAuthButton from "../components/buttons/DiscordOAuthButton";
import { TbRobotOff } from "react-icons/tb";
import { useAuthStore } from "../stores/auth.store";

export default function Home() {
	const status = useAuthStore(state => state.status);
	const navigate = useNavigate();

	return (
		<div className="relative min-h-screen bg-linear-to-bl from-gray-950 to-blue-950">
			<main className="mx-auto flex min-h-screen max-w-[1600px] flex-col bg-black/30 lg:flex-row">
				<div className="flex w-full mx-10 flex-col p-6 sm:p-10 lg:w-1/2 lg:py-16">
					<h1 className="mx-auto max-w-2xl text-balance font-playfair text-5xl leading-[1.05] text-white sm:text-7xl">
						Great stories are written
						<em className="ml-2 block text-sky-200 sm:inline">together.</em>
					</h1>
					<div className="mx-auto w-full max-w-2xl">
						<p className="my-8 text-balance font-serif text-lg leading-relaxed text-slate-300 sm:text-xl">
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
				<div className="flex w-full flex-col lg:w-1/2">
					<div className="flex min-h-[40rem] items-center justify-center px-6 py-12 sm:px-12 lg:min-h-screen">
						<div className="relative flex w-full max-w-lg flex-col items-center rounded-3xl border border-white/10 bg-white/[0.055] px-6 py-10 shadow-2xl shadow-black/20 backdrop-blur-sm sm:px-10 sm:py-12">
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
								{status === "authenticated" ? (
									<button
										className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-white hover:cursor-pointer hover:bg-indigo-700"
										onClick={() => navigate("/all-starters")}
									>
										Go to Feed
									</button>
								) : (
									<div>
										<p className="mb-1 text-center font-serif text-sm text-slate-400">
											Choose a cozy way to join/login
										</p>
										<GoogleOAuthButton />
										<DiscordOAuthButton />
									</div>
								)}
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
			</main>

			<section className="w-full bg-slate-950 px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
				<div className="mx-auto max-w-6xl">
					<h2 className="mx-auto max-w-3xl text-balance text-center font-playfair text-4xl leading-tight text-white sm:text-5xl">
						How does TaleWeaver cater to fellow role-players?
					</h2>
					<div className="mt-12 grid gap-6 md:grid-cols-3">
						{/* <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
							<h3 className="text-balance font-playfair text-2xl text-indigo-200">
								Build characters together
							</h3>
							<p className="mt-3 text-pretty leading-relaxed text-slate-300">
								Create rich characters, share their stories, and collaborate with
								writers who match your style.
							</p>
						</div>
						<div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
							<h3 className="text-balance font-playfair text-2xl text-indigo-200">
								Keep every scene organized
							</h3>
							<p className="mt-3 text-pretty leading-relaxed text-slate-300">
								Use drafts and pinned messages to keep important details close without
								interrupting the story.
							</p>
						</div>
						<div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
							<h3 className="text-balance font-playfair text-2xl text-indigo-200">
								Role-play on your terms
							</h3>
							<p className="mt-3 text-pretty leading-relaxed text-slate-300">
								Choose who you connect with, set clear boundaries, and stay focused on
								shared creativity.
							</p>
						</div> */}
					</div>
				</div>
			</section>
		</div>
	);
}
