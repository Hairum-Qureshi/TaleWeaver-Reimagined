export default function FeatureBullet({
	icon,
	header,
	text
}: {
	icon: React.ReactNode;
	header: string;
	text: string;
}) {
	return (
		<div className="flex items-center gap-4 text-white">
			<div className="text-2xl border border-slate-600 bg-slate-800 rounded-md p-3">
				{icon}
			</div>
			<div className="flex flex-col space-y-0.5">
				<h2 className="text-lg font-semibold text-sky-200 font-lligat">
					{header}
				</h2>
				<p className="font-serif text-base">{text}</p>
			</div>
		</div>
	);
}
