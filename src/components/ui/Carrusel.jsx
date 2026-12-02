// Con pocos sponsors la fila no llegaría a cubrir el ancho, así que repetimos
// la lista hasta tener un mínimo de logos por mitad.
const MIN_ITEMS = 6;
// Segundos que tarda cada logo en pasar: mantiene la velocidad constante
// aunque cambie el número de sponsors.
const SECONDS_PER_ITEM = 4;

function fillItems(sponsors) {
	if (!sponsors.length) return [];
	const items = [];
	while (items.length < MIN_ITEMS) items.push(...sponsors);
	return items;
}

function Logo({ sponsor, hidden }) {
	const { name, logo, href } = sponsor;

	const boxClasses =
		"flex h-24 w-40 shrink-0 items-center justify-center rounded-lg border border-brand-primary/15 bg-white p-4 shadow-xs transition-colors sm:h-28 sm:w-48";

	const image = (
		<img
			src={logo}
			alt={hidden ? "" : name}
			loading="lazy"
			draggable="false"
			className="max-h-full max-w-full object-contain"
		/>
	);

	if (href) {
		return (
			<a
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={name}
				tabIndex={hidden ? -1 : undefined}
				className={`${boxClasses} hover:border-brand-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2`}
			>
				{image}
			</a>
		);
	}

	return <div className={boxClasses}>{image}</div>;
}

export default function SponsorsMarquee({ sponsors = [], className = "" }) {
	const items = fillItems(sponsors);

	if (!items.length) return null;

	const edgeFade =
		"linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)";

	return (
		<>
			<style>{`
				@keyframes sponsors-marquee {
					from { transform: translateX(0); }
					to { transform: translateX(-50%); }
				}
				.sponsors-marquee-track {
					animation: sponsors-marquee var(--marquee-duration, 30s) linear infinite;
				}
				.sponsors-marquee:hover .sponsors-marquee-track,
				.sponsors-marquee:focus-within .sponsors-marquee-track {
					animation-play-state: paused;
				}
				@media (prefers-reduced-motion: reduce) {
					.sponsors-marquee { overflow-x: auto; }
					.sponsors-marquee-track { animation: none; }
				}
			`}</style>

			<div
				className={`sponsors-marquee w-full overflow-hidden py-2 ${className}`}
				style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
			>
				<div
					className="sponsors-marquee-track flex w-max"
					style={{ "--marquee-duration": `${items.length * SECONDS_PER_ITEM}s` }}
				>
					{/* Dos mitades idénticas: al llegar a -50% el bucle es continuo */}
					<div className="flex shrink-0 gap-4 pr-4">
						{items.map((sponsor, index) => (
							<Logo key={`a-${sponsor.name}-${index}`} sponsor={sponsor} />
						))}
					</div>
					<div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
						{items.map((sponsor, index) => (
							<Logo key={`b-${sponsor.name}-${index}`} sponsor={sponsor} hidden />
						))}
					</div>
				</div>
			</div>
		</>
	);
}

