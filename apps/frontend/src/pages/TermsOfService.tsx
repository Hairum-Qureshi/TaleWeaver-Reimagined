import { useEffect, useState } from "react";

const sections = [
	{
		id: "section-1",
		title: "Acceptance of these Terms"
	},
	{
		id: "section-2",
		title: "Eligibility: TaleWeaver is for adults (18+)"
	},
	{
		id: "section-3",
		title: "Your account"
	},
	{
		id: "section-4",
		title: "Community Rules and acceptable use"
	}
];

export default function TermsOfService() {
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
		<nav aria-label="Terms of service sections">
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
			<style>{`@media (prefers-reduced-motion: no-preference) { html:has(#taleweaver-terms) { scroll-behavior: smooth; } }`}</style>
			<div
				id="taleweaver-terms"
				className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20"
			>
				<header className="mb-12 border-b border-zinc-800 pb-10">
					<p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
						TaleWeaver / Legal
					</p>
					<h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
						Terms of Service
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
							aria-controls="terms-mobile-nav"
							onClick={() => setMobileOpen(!mobileOpen)}
							className="flex w-full items-center justify-between text-left font-medium text-zinc-100"
						>
							On this page{" "}
							<span aria-hidden="true">{mobileOpen ? "−" : "+"}</span>
						</button>
						<div id="terms-mobile-nav" hidden={!mobileOpen} className="mt-4">
							{renderNavigation()}
						</div>
					</div>
					<article className="min-w-0 max-w-3xl text-[15px] leading-7 sm:text-base sm:leading-8">
						<div className="space-y-5">
							<p>
								Welcome to TaleWeaver! These Terms of Service (the “Terms”)
								govern your access to and use of the TaleWeaver website at{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="https://www.taleweaver-roleplays.com"
									target="_blank"
									rel="noopener noreferrer"
								>
									www.taleweaver-roleplays.com
								</a>{" "}
								and its associated features and services (collectively, the
								“Website” or “Service”).
							</p>
							<p>
								TaleWeaver (“TaleWeaver,” “we,” “us,” or “our”) is an
								independently operated online platform based in the United
								States, dedicated to collaborative role-play, creative writing,
								and connecting role-play partners.
							</p>
							<p>
								Please read these Terms carefully. TaleWeaver is intended
								exclusively for individuals who are at least 18 years of age. We
								are committed to maintaining a respectful creative environment
								and prohibit harassment, exploitation, abusive behavior, and
								child sexual abuse and exploitation in any form.
							</p>
							<p>
								By accessing or using TaleWeaver, you agree to these Terms. If
								you do not agree, you must discontinue your use of the Service.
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
								<span className="text-violet-400">1.</span> Acceptance of these
								Terms
							</h2>
							<p>
								These Terms constitute an agreement between you and the
								independent operator of TaleWeaver concerning your access to and
								use of the Service.
							</p>
							<p>
								By creating an account, signing in, or otherwise accessing or
								using TaleWeaver, you acknowledge that you have read and
								understood these Terms and agree to be bound by them, to the
								extent permitted by applicable law.
							</p>
							<p>
								Any additional community rules, acceptable use policies, or
								other requirements expressly incorporated into these Terms also
								apply to your use of TaleWeaver.
							</p>
							<p>
								Our{" "}
								<a
									href="/privacy-policy"
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200"
								>
									Privacy Policy
								</a>{" "}
								describes how we collect, process, store, and disclose personal
								information, as well as the privacy rights and choices available
								to you.
							</p>
							<p>
								If you do not agree to these Terms, you must not create an
								account or continue using TaleWeaver.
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
								<span className="text-violet-400">2.</span> Eligibility:
								TaleWeaver is for adults (18+)
							</h2>
							<p>
								TaleWeaver is intended exclusively for individuals who are at
								least 18 years of age.
							</p>
							<p>By accessing or using TaleWeaver, you represent that:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>You are at least 18 years of age.</li>
								<li>
									You have the legal capacity to enter into a binding agreement.
								</li>
								<li>
									You are not prohibited from accessing or using the Service
									under applicable law.
								</li>
								<li>
									You are not accessing the Service to circumvent an existing
									suspension, restriction, or permanent ban.
								</li>
							</ul>
							<p>
								During account registration, you must provide your actual month
								and year of birth. Misrepresenting your age, providing
								deliberately inaccurate birth information, or assisting an
								underage individual in accessing TaleWeaver constitutes a
								serious violation of these Terms.
							</p>
							<p>
								Age information is self-reported. TaleWeaver does not currently
								require government-issued identification or independently verify
								users' ages through third-party identity verification services.
							</p>
							<p>
								The absence of independent age verification does not remove your
								obligation to provide accurate information or comply with our
								minimum age requirement.
							</p>
							<p>
								Individuals under the age of 18 are prohibited from using
								TaleWeaver, regardless of parental or guardian permission.
							</p>
							<p>
								Procedures for handling accounts discovered to belong to
								individuals under the age of 18 are TBD.
							</p>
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
								<span className="text-violet-400">3.</span> Your account
							</h2>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Account registration and authentication
							</h3>
							<p>
								TaleWeaver uses Google and Discord as third-party authentication
								providers.
							</p>
							<p>
								You must authenticate through one of the supported providers to
								create an account and access registered-user features.
							</p>
							<p>
								Your TaleWeaver username is separate from the username or
								account name associated with your authentication provider. You
								may change your TaleWeaver username through the available
								account settings.
							</p>
							<p>
								Your authentication-provider email address and account
								identifier are not publicly displayed to other users.
							</p>
							<p>
								You are responsible for maintaining the security of your
								authentication-provider account and any devices through which
								you access TaleWeaver.
							</p>
							<p>
								If you believe your TaleWeaver account has been accessed without
								authorization, contact us promptly at{" "}
								<a
									className="text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200 break-words"
									href="mailto:taleweaver-rp@googlegroups.com"
								>
									taleweaver-rp@googlegroups.com
								</a>
								.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Account information and accuracy
							</h3>
							<p>
								Information presented as factual information about yourself,
								including your age and gender, must be accurate.
							</p>
							<p>
								You may use a pseudonym, fictional username, or fictional
								character identity, provided that doing so does not constitute
								impersonation, fraud, deception, or another violation of these
								Terms.
							</p>
							<p>
								Fictional character information is not required to reflect your
								personal identity.
							</p>
							<p>
								You are not required to disclose your legal name to other users.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Multiple accounts
							</h3>
							<p>
								TaleWeaver permits individuals to maintain multiple accounts.
							</p>
							<p>
								However, each account remains subject to these Terms. You must
								not create or use additional accounts to:
							</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									Circumvent a suspension, permanent ban, or other enforcement
									action.
								</li>
								<li>
									Circumvent another user's block or communication restrictions.
								</li>
								<li>
									Harass, deceive, manipulate, or impersonate other users.
								</li>
								<li>
									Circumvent advertisement posting limits, reminder cooldowns,
									or other usage restrictions.
								</li>
								<li>
									Artificially manipulate engagement, likes, follows, or content
									visibility.
								</li>
								<li>
									Engage in conduct that would otherwise violate these Terms.
								</li>
							</ul>
							<p>
								Permission to maintain multiple accounts does not exempt you
								from any applicable community rules or restrictions.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Account ownership and transfer
							</h3>
							<p>Your account is personal to you.</p>
							<p>
								You may not sell, rent, transfer, distribute, or share access to
								your account with another individual.
							</p>
							<p>
								You are responsible for activity conducted through your account
								to the extent that such activity is attributable to you.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Usernames and profile content
							</h3>
							<p>
								We reserve the right to restrict, remove, reclaim, or require
								changes to usernames, profile pictures, biographies, character
								information, and other profile elements that violate these
								Terms, infringe the rights of others, or create a reasonable
								risk of harm to the community.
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
								<span className="text-violet-400">4.</span> Community Rules and
								acceptable use
							</h2>
							<p>
								TaleWeaver is intended to facilitate collaborative role-play and
								creative writing between real people.
							</p>
							<p>
								Users are expected to respect one another's boundaries, creative
								preferences, availability, and decisions concerning
								participation in role-play.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								General prohibited conduct
							</h3>
							<p>When accessing or using TaleWeaver, you must not:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									Violate applicable laws or regulations, or encourage or
									facilitate unlawful conduct.
								</li>
								<li>
									Harass, bully, threaten, intimidate, stalk, or defame another
									individual.
								</li>
								<li>
									Engage in hate speech or discriminatory abuse based on race,
									ethnicity, nationality, religion, gender, gender identity,
									sexual orientation, disability, age, or other protected
									characteristics.
								</li>
								<li>Send unwanted sexual messages, advances, or requests.</li>
								<li>
									Engage in child sexual abuse or exploitation, as described in
									Section 6.
								</li>
								<li>
									Engage in sextortion, sexual coercion, or nonconsensual
									distribution of intimate material.
								</li>
								<li>
									Create or distribute sexualized content depicting real
									individuals without their consent.
								</li>
								<li>
									Encourage, glorify, or facilitate suicide, self-harm, or
									eating disorders.
								</li>
								<li>
									Promote, endorse, glorify, threaten, or encourage real-world
									violence, terrorism, or violent extremism.
								</li>
								<li>
									Engage in fraud, phishing, scams, impersonation, or deceptive
									conduct.
								</li>
								<li>
									Send spam, chain messages, unsolicited promotions, or
									malicious links.
								</li>
								<li>
									Disclose another person's private or identifying information
									without authorization.
								</li>
								<li>
									Infringe copyright, trademark, privacy, publicity, or other
									intellectual property or legal rights.
								</li>
								<li>
									Upload or distribute malicious software, viruses, or other
									harmful material.
								</li>
								<li>
									Attempt to gain unauthorized access to accounts, systems,
									infrastructure, or information.
								</li>
								<li>
									Scrape, harvest, or collect information from TaleWeaver
									through unauthorized automated means.
								</li>
								<li>
									Operate unauthorized bots, scripts, automated clients, or
									similar tools.
								</li>
								<li>
									Intentionally exploit software bugs, security vulnerabilities,
									or unintended Website behavior.
								</li>
								<li>
									Circumvent rate limits, access controls, blocking features,
									moderation restrictions, or other technical safeguards.
								</li>
								<li>
									Reverse engineer, decompile, or modify the Service except
									where expressly permitted by applicable law.
								</li>
								<li>Use TaleWeaver for unauthorized commercial activity.</li>
								<li>
									Solicit money, donations, gifts, financial assistance, or
									other items of monetary value from users through the Service.
								</li>
							</ul>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Sexual and mature content
							</h3>
							<p>
								TaleWeaver is an adult-only platform, but its community-facing
								features are not intended for sexually explicit content or the
								solicitation of erotic role-play.
							</p>
							<p>
								Sexually explicit content and requests for erotic role-play are
								prohibited in:
							</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>Role-play advertisements.</li>
								<li>Usernames.</li>
								<li>Profile biographies.</li>
								<li>Profile pictures.</li>
								<li>Character names and biographies.</li>
								<li>Character pictures.</li>
								<li>Writing samples.</li>
								<li>Publicly displayed starter templates.</li>
								<li>Other community-facing content.</li>
							</ul>
							<p>
								Users must not publish advertisements seeking erotic role-play,
								sexually explicit scenarios, sexting, sexual photographs, or
								real-life sexual encounters.
							</p>
							<p>
								Nudity, pornographic imagery, sexually explicit artwork, and
								graphic depictions of violence are prohibited in uploaded
								images.
							</p>
							<p>
								Consensual fictional writing exchanged privately between adult
								users involving exclusively adult fictional characters is a
								matter for the participating users, subject to applicable law
								and all other provisions of these Terms.
							</p>
							<p>
								This limited distinction for private fictional writing does not
								permit harassment, coercion, exploitation, unsolicited sexual
								advances, prohibited content involving minors, or the
								solicitation of real-life sexual activity.
							</p>
							<p>
								TaleWeaver does not guarantee that private conversations are
								free from objectionable content, nor does it guarantee that all
								violations will be detected.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Dark themes and fictional violence
							</h3>
							<p>
								TaleWeaver permits fictional stories involving dark themes,
								conflict, suspense, horror, and fictional violence, subject to
								these Terms.
							</p>
							<p>Users must not use fictional storytelling as a means to:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>Endorse or encourage real-world violence.</li>
								<li>Glorify actual violent attacks or their perpetrators.</li>
								<li>
									Recreate or romanticize real-world terrorist activity or
									violent attacks.
								</li>
								<li>Promote violent extremist organizations or ideologies.</li>
								<li>Target, threaten, or harass real individuals.</li>
								<li>Encourage unlawful or harmful real-world conduct.</li>
							</ul>
							<p>
								Fictional conflict between characters is distinct from abusive
								conduct directed toward the individuals participating in a
								role-play.
							</p>
							<p>
								Where appropriate, users must apply relevant mature-content tags
								or content warnings to advertisements involving potentially
								sensitive themes.
							</p>
							<p>
								Content warnings and tags do not authorize content that is
								otherwise prohibited under these Terms.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Role-play advertisements
							</h3>
							<p>
								Role-play advertisements are intended exclusively to help users
								find compatible role-play partners.
							</p>
							<p>
								Advertisements must meaningfully relate to a proposed role-play,
								including its premise, setting, characters, themes, writing
								preferences, or partner requirements.
							</p>
							<p>
								Users may include a brief personal introduction where relevant
								to the advertisement. However, the primary purpose of the
								advertisement must remain finding a role-play partner.
							</p>
							<p>
								Standalone personal introductions belong in a user's profile
								biography rather than in role-play advertisements.
							</p>
							<p>
								Users may create advertisements seeking multiple prospective
								role-play partners, provided the advertisements otherwise comply
								with these Terms.
							</p>
							<p>Advertisements must not:</p>
							<ul className="list-disc space-y-3 pl-6 marker:text-violet-400">
								<li>
									Seek real-life romantic relationships, dating, hookups, or
									sexual encounters.
								</li>
								<li>
									Request erotic role-play or sexually explicit scenarios.
								</li>
								<li>
									Be used primarily for personal introductions, unrelated
									announcements, or general social networking.
								</li>
								<li>
									Contain personal venting, interpersonal disputes, callout
									posts, or accusations directed toward other users.
								</li>
								<li>
									Advertise paid writing commissions, commercial services, or
									other unauthorized commercial activities.
								</li>
								<li>
									Include external website links or external social media
									usernames.
								</li>
								<li>
									Request that users contact the advertiser through another
									website, application, or social media platform.
								</li>
								<li>
									Request that prospective partners conduct their role-play
									outside TaleWeaver.
								</li>
								<li>
									Contain misleading, fraudulent, or otherwise prohibited
									information.
								</li>
							</ul>
							<p>
								Role-play advertisements are text-based. Images and videos are
								not currently supported within advertisements.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								Advertisement posting, bumping, and spam
							</h3>
							<p>
								TaleWeaver provides advertisement posting and bumping features
								to help users maintain the visibility of their role-play
								advertisements.
							</p>
							<p>
								Advertisement creation and bumping may be subject to rate
								limits, cooldown periods, and other usage restrictions.
							</p>
							<p>
								Users are expected to use the designated bumping feature rather
								than repeatedly publishing identical or substantially similar
								advertisements solely to increase their visibility.
							</p>
							<p>
								Repeatedly deleting and reposting advertisements, publishing
								excessive duplicates, or otherwise attempting to circumvent
								posting restrictions may constitute spam.
							</p>
							<p>
								Users must not use multiple accounts, automated tools, or other
								methods to evade advertisement posting or bumping restrictions.
							</p>
							<p>
								TaleWeaver reserves the right to modify posting limits, bumping
								intervals, and related restrictions as necessary to maintain
								fair access to advertisement visibility.
							</p>
							<h3 className="pt-4 text-xl font-semibold tracking-tight text-zinc-100">
								External platforms and contact information
							</h3>
							<p>
								Users may voluntarily include usernames associated with external
								social media platforms in their profile biographies, provided
							</p>
						</section>
						<p className="mt-6 rounded-lg border border-zinc-700 p-4 text-sm text-zinc-400">
							Draft incomplete: the supplied text ends in Section 4. Sections
							5–21 have not been supplied.
						</p>
						<footer className="mt-12 border-t border-zinc-800 pt-6 text-sm text-zinc-500">
							TaleWeaver · Terms of Service
						</footer>
					</article>
				</div>
			</div>
		</main>
	);
}
