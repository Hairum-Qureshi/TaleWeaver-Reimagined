export default function FormsRadioButtons({
	setReplyMode,
	replyMode
}: {
	setReplyMode: (mode: "OOC" | "IC") => void;
	replyMode: "OOC" | "IC";
}) {
	return (
		<div className="w-full my-4">
			<div className="flex flex-col gap-2">
				<label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 has-checked:border-blue-500 has-checked:bg-blue-500/10 has-checked:text-blue-200 font-doppio">
					<input
						type="radio"
						name="replyMode"
						value="OOC"
						className="h-4 w-4 accent-blue-500"
						checked={replyMode === "OOC"}
						onChange={() => setReplyMode("OOC")}
					/>
					<span>Reply in OOC (out of character)</span>
				</label>

				<label className="flex cursor-pointer items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 has-checked:border-indigo-500 has-checked:bg-indigo-500/10 has-checked:text-indigo-100 font-doppio">
					<input
						type="radio"
						name="replyMode"
						value="IC"
						className="h-4 w-4 accent-indigo-500"
						checked={replyMode === "IC"}
						onChange={() => setReplyMode("IC")}
					/>
					<span>Continue the story (IC) (in character)</span>
				</label>
			</div>
		</div>
	);
}
