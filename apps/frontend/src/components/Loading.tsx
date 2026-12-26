import { Zoomies } from "ldrs/react";
import "ldrs/react/Zoomies.css";

export default function Loading() {
	return (
		<div className="bg-zinc-950 h-screen w-full">
			<div className="flex flex-col gap-3 items-center justify-center h-full">
				<h1 className="text-zinc-400 font-playfair text-xl">Loading...</h1>
				<Zoomies
					size="100"
					stroke="5"
					bgOpacity="0.1"
					speed="1.2"
					color="#C609EB"
				/>
				;
			</div>
		</div>
	);
}
