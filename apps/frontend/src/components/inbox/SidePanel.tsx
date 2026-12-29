import RolePlayCard from "./RolePlayCard";

export default function SidePanel() {
	return (
		<div
			className="w-[22%] overflow-y-auto [&::-webkit-scrollbar]:w-2
            [&::-webkit-scrollbar-track]:bg-slate-950
            [&::-webkit-scrollbar-thumb]:bg-slate-700 border-r border-slate-700"
		>
			<div className="sticky bg-slate-900 h-14 z-10 top-0 p-1 flex flex-col gap-3 border-b border-r border-t border-slate-700">
				<h1 className="text-xl font-bold font-doppio m-2">Your Role-Plays</h1>
			</div>
			<div className="p-2.5 bg-slate-900/90 border-r border-gray-800">
				<input
					type="text"
					placeholder="Search Role-Plays"
					className="w-full px-2 py-1 bg-black/20 border rounded-md text-white outline-none border-slate-700"
				/>
			</div>
			<p className="text-center flex items-center justify-center my-20 font-doppio text-sm text-gray-400">You currently don't have any Role-Plays. Respond to a starter to view it here.</p>
			{/* <RolePlayCard />
			<RolePlayCard />
			<RolePlayCard /> */}
		</div>
	);
}
