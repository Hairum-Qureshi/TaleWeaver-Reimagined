import { useEffect, useState } from "react";

const sections = [
	{
		id: "section-1",
		title: "Information we collect"
	},
	{
		id: "section-2",
		title: "How we use your information"
	},
	{
		id: "section-3",
		title: "How we share information"
	},
	{
		id: "section-4",
		title: "Your choices and controls"
	},
	{
		id: "section-5",
		title: "Data retention"
	},
	{
		id: "section-6",
		title: "Security"
	},
	{
		id: "section-7",
		title: "International data transfers"
	},
	{
		id: "section-8",
		title: "Your U.S. state privacy rights (including California)"
	},
	{
		id: "section-9",
		title: "Your privacy rights in the EEA and UK (GDPR)"
	},
	{
		id: "section-10",
		title: "TaleWeaver is intended for users who are 18 years of age or older"
	},
	{
		id: "section-11",
		title: "Children’s privacy"
	},
	{
		id: "section-12",
		title: "Third-party services"
	},
	{
		id: "section-13",
		title: "Changes to this policy"
	},
	{
		id: "section-14",
		title: "Contact us"
	}
];

export default function PrivacyPolicy() {
	const [activeSection, setActiveSection] = useState("");
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		let frame = 0;
		const update = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				let current = "";
				for (const section of sections) {
					const element = document.getElementById(section.id);
					if (element && element.getBoundingClientRect().top <= 140)
						current = section.id;
				}
				if (
					window.scrollY + window.innerHeight >=
					document.documentElement.scrollHeight - 4
				) {
					current = sections[sections.length - 1].id;
				}
				setActiveSection(current);
			});
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);

	const renderNavigation = () => (
		<nav aria-label="Privacy policy sections">
			<ol className="space-y-1">
				{sections.map((section, index) => (
					<li key={section.id}>
						<a
							href={`#${section.id}`}
							onClick={() => setMobileOpen(false)}
							aria-current={
								activeSection === section.id ? "location" : undefined
							}
							className={`flex gap-3 rounded-md px-3 py-2 text-sm leading-5 transition-colors ${activeSection === section.id ? "bg-violet-500/10 text-violet-300" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"}`}
						>
							<span className="w-5 shrink-0 tabular-nums">
								{String(index + 1).padStart(2, "0")}
							</span>
							<span>{section.title}</span>
						</a>
					</li>
				))}
			</ol>
		</nav>
	);

	return (
		<main className="min-h-screen bg-zinc-950 text-zinc-300 selection:bg-violet-500/30">
			<style>{`@media (prefers-reduced-motion: no-preference) { html:has(#taleweaver-privacy) { scroll-behavior: smooth; } }`}</style>
			<div
				id="taleweaver-privacy"
				className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20"
			>
				<header className="mb-12 border-b border-zinc-800 pb-10">
					<p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
						TaleWeaver / Legal
					</p>
					<h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
						Privacy Policy
					</h1>
					<p className="mt-4 text-sm text-zinc-400">
						Last updated: December 25th, 2026
					</p>
				</header>
				<div className="grid items-start gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
					<aside className="hidden lg:sticky lg:top-8 lg:block lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:pr-3">
						<p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
							On this page
						</p>
						{renderNavigation()}
					</aside>
					<div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 lg:hidden">
						<button
							type="button"
							aria-expanded={mobileOpen}
							aria-controls="privacy-mobile-nav"
							onClick={() => setMobileOpen(!mobileOpen)}
							className="flex w-full items-center justify-between text-left font-medium text-zinc-100"
						>
							On this page{" "}
							<span aria-hidden="true">{mobileOpen ? "−" : "+"}</span>
						</button>
						<div id="privacy-mobile-nav" hidden={!mobileOpen} className="mt-4">
							{renderNavigation()}
						</div>
					</div>
					<article className="min-w-0 max-w-3xl text-[15px] leading-7 sm:text-base sm:leading-8">
						<div className="space-y-5">
							<p>
								TaleWeaver (“TaleWeaver,” “we,” “us,” or “our”) is an
								independently operated online role-playing platform based in the
								United States. This Privacy Policy describes the personal
								information we collect when you access or use the TaleWeaver
								website at{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="https://www.taleweaver-roleplays.com"
									target="_blank"
									rel="noopener noreferrer"
								>
									www.taleweaver-roleplays.com
								</a>{" "}
								(the “Website” or “Service”), how we use and disclose that
								information, and the choices and rights available to you.
							</p>
							<p>
								This Privacy Policy applies to registered users and visitors who
								access TaleWeaver without an account.
							</p>
							<p>
								Please read this Privacy Policy carefully before using
								TaleWeaver. If you do not agree with the data-handling practices
								described in this Privacy Policy, please discontinue your use of
								the Service.
							</p>
						</div>
						<section
							id="section-1"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-1"
						>
							<h2
								id="heading-1"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">1.</span> Information we
								collect
							</h2>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Information you provide to us
							</h3>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Account and sign-in.
									</strong>{" "}
									TaleWeaver uses Google and Discord as third-party
									authentication providers. When you register or sign in, we
									receive certain information associated with your account from
									your selected provider, including your email address, account
									identifier, account name, username where available, and
									profile picture. This information is used to establish your
									identity, create your TaleWeaver account, and facilitate
									future sign-ins. Your email address, provider account
									identifier, and provider account name and username are not
									displayed to other users. TaleWeaver does not collect or store
									your Google or Discord password. Each TaleWeaver account is
									associated with its respective authentication provider;
									linking multiple authentication providers to a single account
									is not currently supported.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Profile and account setup.
									</strong>{" "}
									During account registration, you are required to provide a
									TaleWeaver username, your month and year of birth, and your
									gender. Your TaleWeaver username is separate from the username
									or name associated with your authentication provider and may
									be changed through your account settings. Your birth
									information is used to assess whether you meet our minimum age
									requirement and to calculate your displayed age. Your
									calculated age and gender are visible on your profile, but
									your birth month and year are not disclosed to other users.
									TaleWeaver does not require or separately collect pronouns as
									a profile field.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Profile pictures.
									</strong>{" "}
									When your account is created, your Google or Discord profile
									picture is used as your default TaleWeaver avatar, where
									available. You may replace this picture with an image of your
									choosing. Images you upload are stored through our storage
									infrastructure and displayed as part of your TaleWeaver
									profile.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Biography and additional profile information.
									</strong>{" "}
									You may voluntarily provide additional information through
									your profile biography, writing samples, character profiles,
									and other available profile features. This information may
									contain personal or sensitive details that TaleWeaver does not
									specifically request. You are responsible for deciding what
									information you choose to disclose. We encourage you to avoid
									sharing information that could compromise your privacy or the
									privacy of others, including home addresses, telephone
									numbers, financial information, or other identifying details.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Role-play advertisements.
									</strong>{" "}
									We collect and store the role-play advertisements you create,
									including their written content, associated tags, and other
									information you choose to include. Advertisements are publicly
									accessible and may be viewed by individuals who do not have a
									TaleWeaver account. An account is required to interact with
									advertisements through the Website's available features.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Character profiles.
									</strong>{" "}
									We collect and store the character profiles you create,
									including character names, descriptions, biographies, images,
									and other information you voluntarily provide. Character
									information may be fictional or may contain information
									relating to real individuals. We encourage you not to include
									another person's private information without their permission.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Writing samples and starter templates.
									</strong>{" "}
									Writing samples and reusable role-play starter templates you
									create are stored in our database to make these features
									available to you. Information you voluntarily include in these
									materials is collected as part of the content you submit.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Messages and conversations.
									</strong>{" "}
									We collect and store the text messages you send through
									TaleWeaver, including rich text formatting and emojis.
									Messages are accessible to the participants of their
									respective conversations and may also be accessed by
									authorized TaleWeaver administrators. Messages are not
									end-to-end encrypted. TaleWeaver does not currently support
									sending images, file attachments, or voice recordings through
									private conversations.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Message reactions and pinned messages.
									</strong>{" "}
									We store the reactions you add to messages, including the
									associated emoji and your account identifier. Reactions are
									visible to both conversation participants. Pinned messages are
									shared between participants, meaning that a message pinned
									within a conversation may be viewed by either participant.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Favorited messages.
									</strong>{" "}
									When you save a message as a favorite, we store an association
									between your account and that message. Your list of favorited
									messages is personal to your account and is not displayed to
									your conversation partner or other ordinary users.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Social connections and interactions.
									</strong>{" "}
									We store information about your interactions with other users
									and their content, including the accounts you follow, your
									followers, advertisements you like, and accounts you block.
									This information is used to provide TaleWeaver's social
									features and manage interactions between accounts.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Account preferences.
									</strong>{" "}
									We collect and store preferences associated with your account,
									including notification preferences, activity visibility
									settings, and local time visibility settings.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Support and feedback submissions.
									</strong>{" "}
									We collect information you provide when contacting TaleWeaver,
									submitting a bug report, providing feedback, requesting
									assistance, or communicating with us about the Service. This
									may include your email address, account information,
									descriptions of technical issues, and any additional
									information you voluntarily include in your submission.
									Support and feedback communications may be processed through
									our email delivery provider, Resend.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Safety and moderation submissions.
									</strong>{" "}
									TBD.
								</li>
							</ul>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Information collected automatically
							</h3>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Technical and device information.
									</strong>{" "}
									When you access TaleWeaver, our servers and infrastructure
									providers may receive technical information associated with
									your request, including your IP address, browser type,
									operating system, device information, and request metadata.
									This information may be processed to deliver the Website,
									maintain its functionality, troubleshoot technical issues, and
									protect the Service against abuse.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										IP addresses and rate limiting.
									</strong>{" "}
									TaleWeaver collects IP addresses and uses request-related
									information to implement rate limiting, maintain security, and
									protect the availability of the Service. Rate limiting
									restricts the frequency of certain requests or actions to
									reduce excessive usage, automated activity, and potential
									abuse.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Activity status.
									</strong>{" "}
									TaleWeaver processes information about your current activity
									to determine whether you are online or offline. Your activity
									status may be visible to other users unless you disable its
									visibility through your account settings. TaleWeaver does not
									publicly display a historical last-active timestamp.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Time zone and local time.
									</strong>{" "}
									TaleWeaver automatically detects your time zone using
									information available through your browser and stores it in
									association with your account. You may manually change your
									time zone if the automatically detected value is incorrect or
									does not reflect your preferences. If you enable local time
									visibility, your conversation partners can view your local
									time and the difference between your respective time zones.
									This setting is independent of your online or offline status.
									Your time zone is not obtained through GPS or precise
									geographical location tracking.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Read receipts and unread messages.
									</strong>{" "}
									We store information indicating whether messages have been
									read and which messages remain unread. This information allows
									TaleWeaver to display unread message counts and enables
									conversation participants to determine whether their messages
									have been read. Read receipts are a standard messaging feature
									and cannot currently be disabled.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										In-app notification records.
									</strong>{" "}
									TaleWeaver stores notifications associated with your account,
									including notifications relating to messages, social
									interactions, and other relevant activity. These records may
									include identifiers associated with the relevant user,
									conversation, or content, together with timestamps and read or
									unread status. Notifications associated with your account are
									not displayed to other ordinary users.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Browser push notification subscriptions.
									</strong>{" "}
									If you enable browser push notifications, TaleWeaver uses the
									Web Push API to deliver notifications to your browser. We
									store the subscription endpoint and associated cryptographic
									information required to deliver these notifications. Browser
									push notifications are subject to your browser's permissions
									and may be delivered when the Website is not open, depending
									on your browser and device settings.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Safety and moderation records.
									</strong>{" "}
									TBD.
								</li>
							</ul>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Information received from third parties
							</h3>
							<p>
								TaleWeaver receives account information from Google and Discord
								when you authenticate through their respective sign-in services.
								The information received depends on the authentication provider
								and the permissions associated with the authentication request.
							</p>
							<p>
								This information is used to authenticate your identity, create
								or locate your TaleWeaver account, and provide the default
								profile information described above.
							</p>
							<p>
								The retention of access and refresh tokens issued directly by
								Google or Discord is TBD. These tokens are distinct from the
								authentication tokens issued by TaleWeaver.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Information stored in your browser
							</h3>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Authentication cookies.
									</strong>{" "}
									TaleWeaver uses cookies containing access and refresh tokens
									issued by our authentication system. These cookies allow us to
									identify authenticated requests, maintain your signed-in
									state, and renew your authentication when necessary. These
									cookies are used for account authentication and are not
									intended for advertising or cross-site tracking.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Message drafts.
									</strong>{" "}
									Messages you have started writing but have not sent are stored
									locally in your browser using browser storage, such as
									localStorage. This allows you to return to unfinished messages
									without submitting them to our servers. Drafts remain in your
									browser after you sign out and may persist until they are
									removed or you clear the Website's stored browser data.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Website preferences.
									</strong>{" "}
									Certain Website preferences may be stored locally in your
									browser. Where appearance settings, such as light or dark
									themes, are available, these preferences may also be stored
									locally. Locally stored preferences may remain after you sign
									out.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Browser notifications.
									</strong>{" "}
									When browser push notifications are enabled, your browser may
									maintain a service worker, notification permissions, and
									subscription information necessary to receive and display
									notifications.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Browser cache.
									</strong>{" "}
									Your browser may automatically retain temporary copies of
									Website resources, including pages, images, fonts, and other
									files, to improve loading performance.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Removing locally stored information.
									</strong>{" "}
									You may remove information stored locally by TaleWeaver
									through your browser's website data and cookie settings.
									Clearing this information may sign you out, remove unsent
									message drafts, and reset locally stored preferences. Clearing
									browser data does not delete information already stored in
									your TaleWeaver account or our database.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Shared and public devices.
									</strong>{" "}
									Because locally stored drafts and preferences may remain after
									signing out, we recommend clearing TaleWeaver's browser data
									after using the Service on a shared or public device. Signing
									out alone does not necessarily remove all locally stored
									information.
								</li>
							</ul>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Information we do not collect or use for certain purposes
							</h3>
							<p>TaleWeaver does not currently:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									Collect payment card details or process purchases,
									subscriptions, or financial transactions.
								</li>
								<li>Request access to your device's precise GPS location.</li>
								<li>
									Request access to your device's contacts, camera, or
									microphone.
								</li>
								<li>
									Use third-party analytics or advertising tracking services.
								</li>
								<li>Use dedicated third-party error-monitoring services.</li>
								<li>
									Use artificial intelligence services to process user-generated
									content.
								</li>
								<li>
									Display commercial advertisements or engage in targeted
									advertising.
								</li>
								<li>Sell personal information.</li>
							</ul>
							<p>
								Role-play advertisements created by users are
								community-generated content intended to facilitate connections
								between role-play partners. They are not commercial
								advertisements delivered through an advertising network.
							</p>
						</section>
						<section
							id="section-2"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-2"
						>
							<h2
								id="heading-2"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">2.</span> How we use your
								information
							</h2>
							<p>
								We process personal information to operate, maintain, secure,
								and provide TaleWeaver and its associated features.
							</p>
							<p>Specifically, we use information to:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>Create, authenticate, and maintain your account.</li>
								<li>
									Assess your eligibility to use TaleWeaver based on our minimum
									age requirement.
								</li>
								<li>Calculate and display your age.</li>
								<li>Create and maintain your user profile.</li>
								<li>
									Provide role-play advertisements, tag-based discovery,
									character profiles, writing samples, and reusable starter
									templates.
								</li>
								<li>Facilitate private conversations between users.</li>
								<li>
									Provide message reactions, shared pinned messages, personal
									favorites, read receipts, and unread message counts.
								</li>
								<li>
									Maintain social connections, including following, liking, and
									blocking.
								</li>
								<li>
									Deliver in-app notifications and browser push notifications
									according to your preferences.
								</li>
								<li>
									Display your activity status and local time according to your
									visibility settings.
								</li>
								<li>
									Respond to support requests, bug reports, feedback, and other
									communications.
								</li>
								<li>
									Diagnose technical issues and maintain the reliability of the
									Service.
								</li>
								<li>
									Implement rate limiting and protect our infrastructure against
									excessive requests and abuse.
								</li>
								<li>
									Comply with applicable legal obligations and enforce our
									agreements.
								</li>
								<li>
									Carry out other purposes described in this Privacy Policy or
									communicated to you when information is collected.
								</li>
							</ul>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Legal bases for processing
							</h3>
							<p>
								Where applicable data protection laws require a legal basis for
								processing personal information, including the General Data
								Protection Regulation (GDPR) and UK GDPR, we rely on one or more
								of the following:
							</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Performance of a contract.
									</strong>{" "}
									Processing necessary to provide the Service and its features
									to you.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Legitimate interests.
									</strong>{" "}
									Processing necessary for legitimate purposes such as
									maintaining Website security, preventing abuse, responding to
									technical issues, and operating the Service, where those
									interests are not overridden by your rights.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Consent.
									</strong>{" "}
									Processing based on your consent where consent is required,
									including certain optional features and permissions.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Legal obligations.
									</strong>{" "}
									Processing necessary to comply with applicable laws,
									regulations, and lawful requests.
								</li>
							</ul>
							<p>
								Where processing is based on consent, you may withdraw that
								consent at any time. Withdrawal does not affect the lawfulness
								of processing carried out before consent was withdrawn.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Safety, content moderation, and automated decisions
							</h3>
							<p>TBD.</p>
						</section>
						<section
							id="section-3"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-3"
						>
							<h2
								id="heading-3"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">3.</span> How we share
								information
							</h2>
							<p>
								TaleWeaver does not sell personal information or share personal
								information for targeted advertising. Information may be
								disclosed in the circumstances described below.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								With other users
							</h3>
							<p>
								Certain information is made available to other users as part of
								TaleWeaver's functionality.
							</p>
							<p>
								Registered users may view information associated with your
								profile, including your TaleWeaver username, profile picture,
								calculated age, gender, biography, and other profile content you
								choose to make available.
							</p>
							<p>
								Your social interactions, including follows and likes, may be
								visible to other users where necessary to provide the relevant
								features.
							</p>
							<p>
								Your online or offline status may be visible to other users
								unless you disable its visibility. Your local time and time zone
								difference are visible exclusively to your conversation partners
								when you enable that feature.
							</p>
							<p>
								Your email address, birth month and year, authentication
								credentials, and third-party authentication identifiers are not
								publicly displayed.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								With unauthenticated visitors
							</h3>
							<p>
								Role-play advertisements are publicly accessible to visitors who
								do not have a TaleWeaver account.
							</p>
							<p>
								Information you include in a publicly accessible advertisement
								may be viewed, copied, or shared by individuals outside the
								TaleWeaver community. Visitors without an account cannot access
								full user profiles or interact with advertisements through
								TaleWeaver's authenticated features.
							</p>
							<p>
								We encourage you to avoid including personal or sensitive
								information in publicly accessible advertisements.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								With conversation participants
							</h3>
							<p>
								Messages you send are made available to the other participant in
								the corresponding conversation.
							</p>
							<p>
								Conversation participants may also view message reactions,
								shared pinned messages, read receipts, and other information
								necessary to provide the messaging experience.
							</p>
							<p>
								Your personal list of favorited messages is not shared with your
								conversation partner.
							</p>
							<p>
								Although conversations are not publicly accessible, recipients
								may independently copy, screenshot, or otherwise retain
								information you share with them. TaleWeaver cannot control
								information that another user independently saves or distributes
								outside the Service.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								With authorized administrators
							</h3>
							<p>
								TaleWeaver messages are not end-to-end encrypted. Authorized
								TaleWeaver administrators have the technical ability to access
								private conversations and their contents.
							</p>
							<p>
								The circumstances, procedures, and restrictions governing
								administrator access for moderation purposes are TBD.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								With service providers
							</h3>
							<p>
								We use third-party service providers to support the operation,
								functionality, security, and delivery of TaleWeaver.
							</p>
							<p>
								These providers may process personal information to perform
								their respective services.
							</p>
							<p>Our service providers include:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Google:
									</strong>{" "}
									Third-party authentication, default profile pictures, and
									Google Fonts.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Discord:
									</strong>{" "}
									Third-party authentication and default profile pictures.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Vercel:
									</strong>{" "}
									Website frontend hosting and delivery.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Render:
									</strong>{" "}
									Backend application hosting and server infrastructure.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">Neon:</strong>{" "}
									PostgreSQL database infrastructure and associated storage
									services.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Redis:
									</strong>{" "}
									Caching and temporary data storage. The specific Redis hosting
									provider is TBD.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Cloudflare:
									</strong>{" "}
									Website networking, DNS, traffic delivery, and security
									services.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Resend:
									</strong>{" "}
									Email delivery for support communications, bug reports,
									feedback, and other applicable communications.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Browser push services:
									</strong>{" "}
									Delivery of browser push notifications through the Web Push
									API and the push infrastructure associated with your browser.
								</li>
							</ul>
							<p>
								These providers may process information on our behalf or under
								their own privacy policies, depending on the nature of the
								service.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Authentication providers
							</h3>
							<p>
								When you choose to sign in using Google or Discord, you interact
								with the selected provider's authentication service.
							</p>
							<p>
								These authentication services operate under their respective
								privacy policies and terms. TaleWeaver receives the account
								information authorized through the authentication process but
								does not receive your provider account password.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Google Fonts
							</h3>
							<p>
								TaleWeaver loads fonts directly from Google's servers to display
								typography on the Website.
							</p>
							<p>
								When your browser requests these fonts, Google may receive your
								IP address and technical information associated with the
								request. This processing is subject to Google's applicable
								privacy practices.
							</p>
							<p>
								Google Fonts is used to display Website typography, not as an
								advertising or analytics integration.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Profile images
							</h3>
							<p>
								Your initial profile picture may originate from Google or
								Discord. Where an image is loaded directly from an external
								provider's servers, that provider may receive the IP address and
								technical request information of the browser requesting the
								image.
							</p>
							<p>
								The storage and delivery implementation for default
								authentication-provider profile pictures is TBD.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								For legal and safety purposes
							</h3>
							<p>
								We may disclose information where reasonably necessary to comply
								with applicable laws, respond to valid legal requests, protect
								the rights or safety of TaleWeaver and its users, or establish,
								exercise, or defend legal claims.
							</p>
							<p>
								Additional disclosures associated with safety investigations and
								moderation are TBD.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Business or ownership transfers
							</h3>
							<p>
								If TaleWeaver undergoes a transfer of ownership, acquisition,
								restructuring, or similar transaction, information associated
								with the Service may be transferred as part of that transaction,
								subject to applicable privacy laws.
							</p>
						</section>
						<section
							id="section-4"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-4"
						>
							<h2
								id="heading-4"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">4.</span> Your choices and
								controls
							</h2>
							<p>
								TaleWeaver provides controls that allow you to manage certain
								information and features associated with your account.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Profile information
							</h3>
							<p>
								You may update your TaleWeaver username, replace your profile
								picture, and manage your biography and other editable profile
								information through the Website's available account and profile
								settings.
							</p>
							<p>
								Certain information required for account operation or
								eligibility verification may not be directly editable.
							</p>
							<p>
								You may contact us to request corrections to personal
								information that cannot be changed through the Website.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								User-generated content
							</h3>
							<p>
								You may manage the role-play advertisements, character profiles,
								writing samples, reusable starter templates, and other content
								you create through the relevant features of the Service.
							</p>
							<p>
								Information already viewed or independently retained by other
								individuals may remain outside TaleWeaver's control.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Blocking other users
							</h3>
							<p>
								TaleWeaver allows you to block other users to restrict
								interactions with your account.
							</p>
							<p>
								You may view and manage the accounts you have blocked through
								your account settings.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Editing and deleting messages
							</h3>
							<p>You may edit or delete messages you have sent.</p>
							<p>
								When you edit a message, its updated content replaces the
								previous version. TaleWeaver does not maintain a separate
								message edit history.
							</p>
							<p>
								When you delete a message, it is removed from the conversation
								and deleted from our active database.
							</p>
							<p>
								The treatment of information separately retained for moderation
								purposes, backups, or legal obligations is addressed in Section
								5.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Deleting conversations
							</h3>
							<p>
								Because a conversation is shared between two participants,
								deleting an entire conversation requires the agreement of both
								participants.
							</p>
							<p>
								This requirement does not prevent you from deleting your own
								individual messages.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Activity visibility
							</h3>
							<p>
								You may disable the visibility of your online or offline status
								through your account settings.
							</p>
							<p>
								Disabling activity visibility does not necessarily prevent
								TaleWeaver from processing information required to determine
								your activity status or operate the Service.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Local time visibility
							</h3>
							<p>
								You may enable or disable the display of your local time and
								time zone difference to conversation partners.
							</p>
							<p>You may also manually adjust your time zone.</p>
							<p>
								Local time visibility is managed independently of your online or
								offline status.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Read receipts
							</h3>
							<p>
								Read receipts are part of TaleWeaver's messaging functionality
								and cannot currently be disabled.
							</p>
							<p>
								When you read a message, the other participant may be able to
								determine that the message has been read.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Notifications
							</h3>
							<p>
								You may manage supported notification preferences through your
								account settings.
							</p>
							<p>
								You may disable notification popups that appear while browsing
								TaleWeaver and manage browser push notification permissions
								through your browser or device settings.
							</p>
							<p>
								Disabling notification popups or browser push notifications does
								not necessarily prevent the creation of in-app notification
								records.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Browser storage and cookies
							</h3>
							<p>
								You may manage or remove cookies and locally stored Website
								information through your browser settings.
							</p>
							<p>
								Removing authentication cookies may sign you out or prevent
								authenticated features from functioning correctly.
							</p>
							<p>
								Removing locally stored information may also delete unsent
								message drafts and reset Website preferences.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Account deletion
							</h3>
							<p>
								Account deletion procedures, the effects of account deletion on
								shared conversations and associated content, and the
								availability of account deletion through account settings are
								TBD.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Privacy requests
							</h3>
							<p>
								You may contact us to request access to, correction of, or
								deletion of personal information associated with your account,
								subject to applicable law.
							</p>
							<p>
								Certain information is necessary to maintain your account and
								provide the Service. Deleting such information may prevent
								specific features from functioning or require the deletion of
								your entire account.
							</p>
							<p>
								This does not limit any deletion or other privacy rights
								available to you under applicable law.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Moderation-related controls and appeals
							</h3>
							<p>TBD.</p>
						</section>
						<section
							id="section-5"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-5"
						>
							<h2
								id="heading-5"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">5.</span> Data retention
							</h2>
							<p>
								TaleWeaver retains personal information as necessary to provide
								the Service, maintain account functionality, fulfill the
								purposes described in this Privacy Policy, and comply with
								applicable legal obligations.
							</p>
							<p>
								Specific retention periods and account deletion procedures are
								currently TBD.
							</p>
							<p>
								The following provisions describe established aspects of
								TaleWeaver's data-handling practices:
							</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Account and profile information.
									</strong>{" "}
									Retention periods and deletion procedures following account
									deletion are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Messages.
									</strong>{" "}
									Messages are stored in our database to make conversations
									available to their participants. When a user deletes an
									individual message they have sent, the message is removed from
									the active database. Previous versions of edited messages are
									not retained as a separate edit history.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Conversations.
									</strong>{" "}
									Entire conversations may be deleted when both participants
									agree. The treatment of conversations following the deletion
									of one participant's account is TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										User-generated content.
									</strong>{" "}
									Role-play advertisements, character profiles, writing samples,
									starter templates, and other account-associated content are
									stored to provide the corresponding features. Specific
									retention periods and deletion procedures are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Uploaded images.
									</strong>{" "}
									Profile pictures, character images, and other supported
									uploaded images are stored through our storage infrastructure.
									Procedures governing the deletion of replaced images, deleted
									images, and images associated with deleted accounts are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Notification records.
									</strong>{" "}
									In-app notifications and associated information are stored in
									our database. Notification expiration and retention periods
									are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Browser push subscriptions.
									</strong>{" "}
									Subscription information is stored to facilitate browser push
									notification delivery. Subscription removal and expiration
									procedures are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										IP addresses and technical records.
									</strong>{" "}
									Retention periods for IP addresses, rate-limiting records, and
									other technical information are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Locally stored information.
									</strong>{" "}
									Message drafts and locally stored preferences may remain in
									your browser after you sign out. This information may persist
									until it is removed by the Website, deleted through browser
									settings, or otherwise cleared by your browser.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Inactive and incomplete accounts.
									</strong>{" "}
									Policies governing the retention or automatic deletion of
									inactive accounts and accounts that have not completed
									registration are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Moderation records and retained evidence.
									</strong>{" "}
									TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Database backups.
									</strong>{" "}
									Backup procedures, retention periods, and the treatment of
									deleted information contained in backups are TBD.
								</li>
							</ul>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Legal obligations.
									</strong>{" "}
									Information may be retained where required by applicable law
									or where otherwise lawfully necessary to comply with legal
									obligations or establish, exercise, or defend legal claims.
								</li>
							</ul>
						</section>
						<section
							id="section-6"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-6"
						>
							<h2
								id="heading-6"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">6.</span> Security
							</h2>
							<p>
								TaleWeaver uses technical safeguards designed to protect
								personal information and maintain the security and availability
								of the Service.
							</p>
							<p>
								These safeguards include third-party authentication,
								cookie-based access and refresh tokens, access controls, and
								request rate limiting.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Authentication security
							</h3>
							<p>
								TaleWeaver uses Google and Discord authentication rather than
								requiring users to create and maintain a separate password for
								the Service.
							</p>
							<p>
								Following successful authentication, TaleWeaver issues its own
								access and refresh tokens to maintain your authenticated
								session.
							</p>
							<p>
								You are responsible for maintaining the security of your Google
								or Discord account and any devices you use to access TaleWeaver.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Rate limiting
							</h3>
							<p>
								TaleWeaver implements rate limiting to restrict excessive
								requests and reduce potential abuse of the Service.
							</p>
							<p>
								These measures may involve processing IP addresses, account
								identifiers, request information, and temporary usage records.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Message security
							</h3>
							<p>
								Private conversations are not publicly accessible to ordinary
								users who are not participants in the conversation.
							</p>
							<p>
								However, messages are not end-to-end encrypted. Message contents
								are stored within our infrastructure and may be accessed by
								authorized administrators.
							</p>
							<p>
								You should not use TaleWeaver to transmit passwords, financial
								information, confidential documents, or other highly sensitive
								information that you would not want accessible through the
								Service.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Limitations
							</h3>
							<p>
								No website, authentication system, database, or method of
								electronic transmission can guarantee complete security.
							</p>
							<p>
								Although we take measures designed to protect personal
								information, we cannot guarantee that information will never be
								accessed, disclosed, altered, or destroyed through unauthorized
								activity.
							</p>
							<p>
								If you believe your account or personal information has been
								compromised, please contact us using the information provided in
								Section 14.
							</p>
						</section>
						<section
							id="section-7"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-7"
						>
							<h2
								id="heading-7"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">7.</span> International data
								transfers
							</h2>
							<p>
								TaleWeaver is independently operated from the United States and
								is available to users internationally.
							</p>
							<p>
								Our infrastructure and third-party service providers may process
								or store information in the United States or other countries.
							</p>
							<p>
								If you access TaleWeaver from outside the United States, your
								personal information may be transferred to jurisdictions whose
								privacy and data protection laws differ from those of your
								country of residence.
							</p>
							<p>
								Where applicable law requires safeguards for international
								transfers of personal information, such transfers must be
								subject to appropriate legal protections.
							</p>
							<p>
								The specific international transfer mechanisms applicable to
								TaleWeaver and its service providers are TBD.
							</p>
						</section>
						<section
							id="section-8"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-8"
						>
							<h2
								id="heading-8"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">8.</span> Your U.S. state
								privacy rights (including California)
							</h2>
							<p>
								Depending on your state of residence and the applicability of
								relevant privacy laws, you may have certain rights concerning
								your personal information.
							</p>
							<p>These rights may include:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									The right to know what categories of personal information are
									collected and how that information is used or disclosed.
								</li>
								<li>
									The right to access personal information associated with your
									account.
								</li>
								<li>
									The right to request correction of inaccurate personal
									information.
								</li>
								<li>
									The right to request deletion of personal information, subject
									to applicable exceptions.
								</li>
								<li>
									The right to receive a copy of certain personal information.
								</li>
								<li>
									The right to opt out of the sale of personal information or
									its use for targeted advertising, where applicable.
								</li>
								<li>
									The right to exercise applicable privacy rights without
									unlawful discrimination or retaliation.
								</li>
								<li>
									The right to appeal certain decisions concerning privacy
									requests, where applicable.
								</li>
							</ul>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Categories of personal information
							</h3>
							<p>
								The categories of personal information processed by TaleWeaver
								may include:
							</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Identifiers:
									</strong>{" "}
									Email addresses, account identifiers, usernames,
									authentication-provider identifiers, and IP addresses.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Demographic information:
									</strong>{" "}
									Birth month and year, calculated age, and gender.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Internet and electronic activity information:
									</strong>{" "}
									Website requests, account interactions, activity status, and
									notification-related information.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										User-generated content:
									</strong>{" "}
									Biographies, role-play advertisements, character profiles,
									writing samples, starter templates, and messages.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Visual information:
									</strong>{" "}
									Profile pictures, character images, and other supported
									uploaded images.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Communications:
									</strong>{" "}
									Support requests, feedback, bug reports, and correspondence
									with TaleWeaver.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Time zone information:
									</strong>{" "}
									Browser-detected or manually selected time zones.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Sensitive personal information:
									</strong>{" "}
									Information that may qualify as sensitive under applicable
									law, including certain private communications and personal
									details you voluntarily disclose through user-generated
									content.
								</li>
							</ul>
							<p>
								TaleWeaver does not sell personal information or share personal
								information for cross-context behavioral advertising or targeted
								advertising.
							</p>
							<p>
								We do not use personal information to create commercial
								advertising profiles.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Exercising your rights
							</h3>
							<p>
								To submit a privacy request, contact us at{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="mailto:taleweaver-rp@googlegroups.com"
								>
									taleweaver-rp@googlegroups.com
								</a>
								.
							</p>
							<p>
								We may request information necessary to verify your identity and
								confirm that you are authorized to make the request.
							</p>
							<p>
								Requests will be handled in accordance with applicable law,
								including relevant verification requirements, response periods,
								and permitted exceptions.
							</p>
							<p>
								Where applicable law permits you to use an authorized agent or
								appeal a decision concerning your request, you may contact us
								using the same email address.
							</p>
						</section>
						<section
							id="section-9"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-9"
						>
							<h2
								id="heading-9"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">9.</span> Your privacy rights
								in the EEA and UK (GDPR)
							</h2>
							<p>
								If you are located in the European Economic Area (EEA) or the
								United Kingdom, and the GDPR or UK GDPR applies to our
								processing of your personal information, you may have the
								following rights:
							</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<strong className="font-semibold text-zinc-100">
										Right of access:
									</strong>{" "}
									Request access to personal information we process about you.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Right to rectification:
									</strong>{" "}
									Request correction of inaccurate or incomplete personal
									information.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Right to erasure:
									</strong>{" "}
									Request deletion of personal information in circumstances
									provided by applicable law.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Right to restriction:
									</strong>{" "}
									Request that certain processing of your personal information
									be restricted.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Right to object:
									</strong>{" "}
									Object to certain processing activities, including processing
									based on legitimate interests.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Right to data portability:
									</strong>{" "}
									Request a copy of eligible personal information in a
									structured, commonly used, and machine-readable format.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Right to withdraw consent:
									</strong>{" "}
									Withdraw consent where processing relies on your consent.
								</li>
								<li>
									<strong className="font-semibold text-zinc-100">
										Right to lodge a complaint:
									</strong>{" "}
									Submit a complaint to the relevant data protection authority.
								</li>
							</ul>
							<p>
								These rights are subject to the conditions and exceptions
								established by applicable law.
							</p>
							<p>
								The data controller responsible for TaleWeaver is its
								independent operator, whose contact information is provided in
								Section 14.
							</p>
							<p>
								To exercise your rights, contact{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="mailto:taleweaver-rp@googlegroups.com"
								>
									taleweaver-rp@googlegroups.com
								</a>
								.
							</p>
						</section>
						<section
							id="section-10"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-10"
						>
							<h2
								id="heading-10"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">10.</span> TaleWeaver is
								intended for users who are 18 years of age or older
							</h2>
							<p>
								TaleWeaver is intended exclusively for individuals who are at
								least 18 years of age.
							</p>
							<p>
								Individuals under the age of 18 are not permitted to register
								for an account or use the Service.
							</p>
							<p>
								During account registration, you are required to provide your
								month and year of birth. This information is used to assess your
								eligibility to register and calculate the age displayed on your
								profile.
							</p>
							<p>
								Age information provided during registration is self-reported.
								TaleWeaver does not currently require government-issued
								identification or use third-party identity verification services
								to independently verify your age.
							</p>
							<p>
								You are responsible for providing accurate birth information and
								must not misrepresent your age to gain access to the Service.
							</p>
							<p>Your birth month and year are not publicly displayed.</p>
							<p>
								Procedures for handling accounts discovered to belong to
								individuals under the age of 18 are TBD.
							</p>
						</section>
						<section
							id="section-11"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-11"
						>
							<h2
								id="heading-11"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">11.</span> Children’s privacy
							</h2>
							<p>
								TaleWeaver is not directed toward children or individuals under
								the age of 18.
							</p>
							<p>
								We do not knowingly permit minors to register for accounts or
								knowingly collect account-related personal information from
								minors.
							</p>
							<p>
								If you believe that an individual under the age of 18 has
								registered for an account or provided personal information to
								TaleWeaver, please contact us at{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="mailto:taleweaver-rp@googlegroups.com"
								>
									taleweaver-rp@googlegroups.com
								</a>
								.
							</p>
							<p>
								We will take appropriate action in accordance with applicable
								law, including deleting personal information where required.
							</p>
							<p>
								Additional procedures concerning underage accounts and related
								safety matters are TBD.
							</p>
						</section>
						<section
							id="section-12"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-12"
						>
							<h2
								id="heading-12"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">12.</span> Third-party
								services
							</h2>
							<p>
								TaleWeaver relies on third-party services to provide
								authentication, hosting, database infrastructure, storage,
								networking, email delivery, typography, and browser push
								notifications.
							</p>
							<p>
								These services may process information according to their own
								privacy policies and applicable contractual arrangements.
							</p>
							<p>
								We encourage you to review the privacy policies of the relevant
								service providers:
							</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									<a
										className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
										href="https://policies.google.com/privacy"
										target="_blank"
										rel="noopener noreferrer"
									>
										Google Privacy Policy
									</a>
								</li>
								<li>
									<a
										className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
										href="https://discord.com/privacy"
										target="_blank"
										rel="noopener noreferrer"
									>
										Discord Privacy Policy
									</a>
								</li>
								<li>
									<a
										className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
										href="https://vercel.com/legal/privacy-policy"
										target="_blank"
										rel="noopener noreferrer"
									>
										Vercel Privacy Policy
									</a>
								</li>
								<li>
									<a
										className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
										href="https://render.com/privacy"
										target="_blank"
										rel="noopener noreferrer"
									>
										Render Privacy Policy
									</a>
								</li>
								<li>
									<a
										className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
										href="https://neon.com/privacy-policy"
										target="_blank"
										rel="noopener noreferrer"
									>
										Neon Privacy Policy
									</a>
								</li>
								<li>
									<a
										className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
										href="https://www.cloudflare.com/privacypolicy/"
										target="_blank"
										rel="noopener noreferrer"
									>
										Cloudflare Privacy Policy
									</a>
								</li>
								<li>
									<a
										className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
										href="https://resend.com/legal/privacy-policy"
										target="_blank"
										rel="noopener noreferrer"
									>
										Resend Privacy Policy
									</a>
								</li>
							</ul>
							<p>
								The privacy policy of our Redis hosting provider will be added
								once that provider has been finalized.
							</p>
							<p>
								Browser push notification delivery may also be subject to the
								privacy policies of your browser provider and its associated
								push notification infrastructure.
							</p>
							<p>
								TaleWeaver may contain links to external websites or resources,
								including links voluntarily included in user-generated content.
								We do not control the privacy practices of external websites and
								encourage you to review their respective privacy policies before
								providing personal information.
							</p>
							<p>
								TaleWeaver does not currently integrate commercial advertising
								networks, third-party analytics services, payment processors, or
								artificial intelligence services.
							</p>
						</section>
						<section
							id="section-13"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-13"
						>
							<h2
								id="heading-13"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">13.</span> Changes to this
								policy
							</h2>
							<p>
								We may revise this Privacy Policy from time to time to reflect
								changes to TaleWeaver's features, infrastructure, data-handling
								practices, legal obligations, or operational requirements.
							</p>
							<p>
								When this Privacy Policy is updated, we will revise the “Last
								updated” date displayed at the beginning of the policy.
							</p>
							<p>
								The most recent version of this Privacy Policy will be made
								available on the Website.
							</p>
							<p>
								Where required by applicable law, we will provide additional
								notice of material changes or obtain your consent before
								introducing changes that require consent.
							</p>
							<p>
								Users are encouraged to periodically review this Privacy Policy
								to remain informed about how their information is collected,
								used, and disclosed.
							</p>
							<p>
								Your continued use of TaleWeaver following an update is subject
								to the revised Privacy Policy, to the extent permitted by
								applicable law. Continued use does not replace any separate
								consent required by law.
							</p>
						</section>
						<section
							id="section-14"
							className="mt-12 scroll-mt-28 border-t border-zinc-800 pt-8 space-y-5"
							aria-labelledby="heading-14"
						>
							<h2
								id="heading-14"
								className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
							>
								<span className="text-violet-400">14.</span> Contact us
							</h2>
							<p>
								If you have questions, concerns, feedback, or requests regarding
								this Privacy Policy or the processing of your personal
								information, you may contact us using the following information:
							</p>
							<p>
								<strong className="font-semibold text-zinc-100">
									TaleWeaver
								</strong>
							</p>
							<p>Independently operated in the United States.</p>
							<p>
								<strong className="font-semibold text-zinc-100">
									Website:
								</strong>{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="https://www.taleweaver-roleplays.com"
									target="_blank"
									rel="noopener noreferrer"
								>
									www.taleweaver-roleplays.com
								</a>
							</p>
							<p>
								<strong className="font-semibold text-zinc-100">Email:</strong>{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="mailto:taleweaver-rp@googlegroups.com"
								>
									taleweaver-rp@googlegroups.com
								</a>
							</p>
						</section>
						<footer className="mt-12 border-t border-zinc-800 pt-6 text-sm text-zinc-500">
							TaleWeaver · Privacy Policy
						</footer>
					</article>
				</div>
			</div>
		</main>
	);
}
