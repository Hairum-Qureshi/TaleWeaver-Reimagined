import { FaPlus } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Editor from "../components/Editor";
import StarterRules from "../components/StarterRules";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { useCreateStarter } from "../api/generated/starters/starters";
import { ring2 } from "ldrs";

ring2.register();

export default function StarterForm() {
	const [tags, setTags] = useState<string[]>([]);
	const [starterText, setStarterText] = useState("");
	const {
		mutate: createStarterMutate,
		isPending: createStarterIsPending,
		isSuccess: createStarterIsSuccess
		// isError: createStarterIsError,
		// error: createStarterError
	} = useCreateStarter();

	const hasTemplates = false; // ! REVISIT

	const STARTER_MAX_LENGTH = 6_000;
	const STARTER_MIN_LENGTH = 100;

	const navigate = useNavigate();

	// TODO - add functionality to select a character (if the user has any); by default, null is being passed in
	// TODO - add functionality to save the starter as a template and have it display in the list of reusable templates
	// TODO - on success, redirect the user to the all starters page after the ad has been made
	// TODO - handle websockets so that all users on the all starters page see the ad appear without a page refresh

	return (
		<div className="flex flex-row items-start gap-5">
			<div className="flex flex-col gap-5 w-full">
				<div>
					<h1 className="text-2xl font-semibold tracking-tight font-doppio">
						Create a New Starter
					</h1>
					<p className="mt-1 text-sm text-slate-400 font-doppio">
						Create a starter to kick off a new role-play.
					</p>
				</div>
				<div className="space-y-2">
					<div className="flex flex-row items-center">
						<p className="text-sm font-medium text-slate-200 font-doppio">
							Your starter
						</p>
						{starterText.trim().length > 0 && (
							<p className="ml-auto text-sm font-doppio text-green-500 hover:cursor-pointer">
								Save as a template to reuse
							</p>
						)}
					</div>
					<Editor setStarterText={setStarterText} />
					<div className="flex flex-row items-center gap-1">
						<p className="mt-2 text-sm text-slate-400 font-doppio">
							This editor also supports Markdown syntax, but only limited to the
							features provided by the toolbar above.
						</p>
						<p
							className={`text-sm ${starterText.length >= STARTER_MAX_LENGTH ? "text-red-500" : "text-slate-400"} font-doppio`}
						>
							{starterText.length}/{STARTER_MAX_LENGTH.toLocaleString()}
						</p>
					</div>
				</div>
				<div className="space-y-2">
					<h1 className="text-2xl font-semibold tracking-tight font-doppio">
						Select a character
					</h1>
					<p className="mt-1 text-sm text-slate-400 font-doppio">
						Choose one of your characters you feel best fits this starter and
						would like to use/want someone to play as in your role-play.
					</p>
					<div className="my-4">
						<button className="w-full p-3 bg-zinc-950/50 hover:bg-slate-800/80 active:bg-slate-900 hover:cursor-pointer flex items-center rounded-md text-white border-2 border-slate-800 justify-center gap-3 font-lligat">
							<FaPlus />
							Select Character
						</button>
					</div>
				</div>
				<div className="space-y-2">
					<h1 className="text-2xl font-semibold tracking-tight font-doppio">
						Hashtags
					</h1>
					<p className="mt-1 text-sm text-slate-400 font-doppio">
						Add relevant hashtags to categorize your starter and make it easier
						for others to find. This is also optional, but may benefit your
						starter's visibility. <br /> <br /> Max of 5 hashtags are allowed
						and a minimum of 3 characters per hashtag is required.
					</p>
					<div className="flex flex-wrap gap-2">
						{tags.map((hashtag, index) => (
							<span
								key={index}
								className="px-2 py-1 bg-slate-800 rounded-md text-slate-200"
							>
								{hashtag}
								<button
									onClick={() => {
										setTags(tags.filter((_, i) => i !== index));
									}}
									className="ml-2 text-red-500"
								>
									<IoMdCloseCircleOutline className="inline-block hover:cursor-pointer" />
								</button>
							</span>
						))}
					</div>
					<input
						type="text"
						placeholder="Enter a hashtag and hit enter"
						className="mt-2 w-full p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200"
						onKeyDown={e => {
							if (e.key === "Enter") {
								e.preventDefault();
								const value = (e.target as HTMLInputElement).value.trim();
								if (value && !tags.includes(value)) {
									if (
										!tags.includes(value.trim()) &&
										tags.length < 5 &&
										value.length >= 3
									)
										setTags([
											...tags,
											value.replace("#", "").replace(/\s+/g, "-").toLowerCase()
										]);
								}
								(e.target as HTMLInputElement).value = "";
							}
						}}
					/>
					{tags.length >= 5 && (
						<p className="text-sm text-red-600 font-doppio">
							You can only add up to 5 hashtags.
						</p>
					)}
				</div>
				<div className="space-y-2 bg-zinc-950/50 border-2 border-slate-800 p-4 rounded-md">
					<h1 className="text-2xl font-semibold tracking-tight font-doppio">
						Saved Templates
					</h1>
					<p className="mt-1 text-sm text-slate-400 font-doppio">
						Here you can view any of your saved templates for starters and reuse
						them. You can use these templates to quickly create new starters
						without having to re-enter all the details.
					</p>
					<div className="my-10">
						{hasTemplates ? (
							<p className="text-sm text-slate-400 font-doppio text-center">
								Your saved templates will appear here.
							</p>
						) : (
							<p className="text-sm text-slate-400 font-doppio text-center">
								You have no saved templates yet.
							</p>
						)}
					</div>
				</div>
				<div className="flex justify-end">
					<button
						className="text-white bg-sky-700 hover:cursor-pointer hover:bg-sky-600 rounded-md px-4 py-2"
						disabled={createStarterIsPending}
						onClick={() => {
							(() => {
								if (!starterText.trim().length) {
									alert("Content cannot be empty");
									return;
								}

								if (starterText.trim().length < STARTER_MIN_LENGTH) {
									alert(
										`Content must be at least ${STARTER_MIN_LENGTH} characters long`
									);
									return;
								}

								if (starterText.trim().length > STARTER_MAX_LENGTH) {
									alert(
										`Content cannot exceed ${STARTER_MAX_LENGTH} characters`
									);
									return;
								}

								createStarterMutate(
									{
										data: {
											content: starterText,
											characterId: null,
											tags
										}
									},
									{
										onSuccess: () => {
											navigate("/all-starters");
										},
										onError: error => {
											console.error("Failed to create starter:", error);
										}
									}
								);
							})();
						}}
					>
						{createStarterIsPending ? (
							<span className="flex items-center justify-center gap-2">
								<l-ring-2
									size="20"
									stroke="5"
									stroke-length="0.25"
									bg-opacity="0.1"
									speed="0.8"
									color="white"
								></l-ring-2>
								Creating Starter...
							</span>
						) : (
							"Submit Starter"
						)}
					</button>
				</div>
			</div>
			<StarterRules />
		</div>
	);
}
