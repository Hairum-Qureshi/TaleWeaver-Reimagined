import { IoMdCloseCircleOutline } from "react-icons/io";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { FaRegCheckCircle } from "react-icons/fa";

const allowedInStarters = [
	"Fantasy, sci-fi, mystery, comedy, fandom, and original characters",
	"Dark stories, if nothing is sexual and violence isn't graphic",
	"Romance between adult characters, if it isn't sexual",
	"Starters looking for someone to role-play with",
	"Introductions, story hooks, character bios, and world building",
	"Notes on writing style, reply length, preferred role-play partner gender, or time zone",
	"Genre & fandom tags",
	"Spelling, grammar, or translation tools for your own words"
];

const notAllowedInStarters = [
	"No sexual content or hints, kinks, or omegaverse. This includes tags.",
	"No age labels like 18+ or MDNI, since TaleWeaver is 18+ only",
	"No real-life dating, meetups, or friend-finding",
	"No romance or sexual content involving minors, even if the characters are fictional",
	"No phone numbers, links of any kind, and other personal contact info",
	"No selling, including commissions",
	"No self-promotion or advertising",
	"No mentions of wanting to role-play on other platforms",
	"No memes, venting, or drama about other users",
	"No text written or rewritten by AI",
	"No Content written in any language other than English"
];

export default function StarterRules() {
	return (
		<aside className="sticky top-5 self-start h-fit w-1/2 rounded-md border border-slate-700 bg-slate-900/90 p-5">
			<h1 className="flex items-center font-doppio text-xl">
				<IoIosInformationCircleOutline className="mr-2 inline-block" />
				Starter Rules
			</h1>

			<p className="my-3 text-sm font-doppio text-slate-400">
				Please read through this information carefully before creating your
				starter to ensure it's compliant with the starter guidelines.
			</p>

			<div className="flex flex-col gap-4">
				<div>
					<div className="mb-2 flex items-center gap-2">
						<FaRegCheckCircle className="text-green-500" />
						<h2 className="font-doppio text-lg font-medium text-slate-200">
							Allowed in your starters
						</h2>
					</div>

					<ul className="ml-6 list-disc space-y-1 font-doppio text-base text-slate-300">
						{allowedInStarters.map((item, index) => (
							<li key={index}>{item}</li>
						))}
					</ul>
				</div>
				<div>
					<div className="mb-2 flex items-center gap-2">
						<IoMdCloseCircleOutline className="text-xl text-red-500" />
						<h2 className="font-doppio text-lg font-medium text-slate-200">
							Not allowed in your starters
						</h2>
					</div>

					<ul className="ml-6 list-disc space-y-1 font-doppio text-base text-slate-300">
						{notAllowedInStarters.map((item, index) => (
							<li key={index}>{item}</li>
						))}
					</ul>
				</div>
			</div>
		</aside>
	);
}
