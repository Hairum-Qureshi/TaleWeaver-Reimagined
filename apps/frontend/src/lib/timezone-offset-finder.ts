export function getTimezoneOffset(timeZone: string): number {
	if (timeZone === Intl.DateTimeFormat().resolvedOptions().timeZone) return 0;
	const date = new Date();

	const formatter = new Intl.DateTimeFormat("en-US", {
		timeZone,
		timeZoneName: "longOffset"
	});

	const parts = formatter.formatToParts(date);

	const offset = parts.find(part => part.type === "timeZoneName")?.value;

	const match = offset?.match(/GMT([+-])(\d{2}):(\d{2})/);

	if (!match) return 0;

	const [, sign, hours, minutes] = match;

	return (sign === "+" ? 1 : -1) * (Number(hours) + Number(minutes) / 60);
}
