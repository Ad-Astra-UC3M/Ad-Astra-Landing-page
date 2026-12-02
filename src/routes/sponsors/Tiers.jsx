const cx = (...classes) => classes.filter(Boolean).join(" ");

const TIERS = {
	platinum: {
		title: "Platinum",
		heading: "text-cyan-600",
		card: "border-cyan-300 bg-cyan-50 hover:border-cyan-500",
		ring: "focus-visible:ring-cyan-500",
		side: "left",
		item: "w-64 sm:w-80",
		logoBox: "h-32 sm:h-36",
	},
	gold: {
		title: "Gold",
		heading: "text-yellow-600",
		card: "border-yellow-300 bg-yellow-50 hover:border-yellow-500",
		ring: "focus-visible:ring-yellow-400",
		side: "right",
		item: "w-48 sm:w-64",
		logoBox: "h-28",
	},
	silver: {
		title: "Silver",
		heading: "text-gray-500",
		card: "border-gray-300 bg-gray-100 hover:border-gray-400",
		ring: "focus-visible:ring-gray-400",
		side: "left",
		item: "w-44 sm:w-56",
		logoBox: "h-24",
	},
	bronze: {
		title: "Bronze",
		heading: "text-orange-600",
		card: "border-orange-300 bg-orange-50 hover:border-orange-400",
		ring: "focus-visible:ring-orange-400",
		side: "right",
		item: "w-36 sm:w-48",
		logoBox: "h-20",
	},
};

// Función para cada sponsor: en el JSON tendremos nombre, logo y link a la página.
function Sponsor({ sponsor, styles }) {
	const { name, logo, href } = sponsor;

	const content = (
		<img
			src={logo}
			alt={name}
			loading="lazy"
			className="max-h-full max-w-full object-contain"
		/>
	);

	const boxClasses = cx(
		"flex w-full items-center justify-center rounded-lg border p-5 transition-colors",
		styles.logoBox,
		styles.card,
	);

	if (href) {
		return (
			<a
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={name}
				className={cx(
					boxClasses,
					"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
					styles.ring,
				)}
			>
				{content}
			</a>
		);
	}

	return <div className={boxClasses}>{content}</div>;
}

// Componente
export default function Tiers({
	tier,
	sponsors = [],
	title, // opcional: sobreescribe el título por defecto
	className,
	...props
}) {
	const styles = TIERS[tier];

	if (!styles) {
		console.warn(
			`Tiers: tier "${tier}" no existe. Usa: ${Object.keys(TIERS).join(", ")}`,
		);
		return null;
	}

	if (!sponsors.length) return null;

	const headingId = `tier-${tier}`;
	const isRight = styles.side === "right";

	return (
		<section
			aria-labelledby={headingId}
			className={cx("w-full", className)}
			{...props}
		>
			<h2
				id={headingId}
				className={cx(
					"text-xl font-semibold",
					isRight ? "text-right" : "text-left",
					styles.heading,
				)}
			>
				{title ?? styles.title}
			</h2>

			<ul
				className={cx(
					"mt-6 flex w-full flex-wrap gap-4",
					isRight ? "justify-end" : "justify-start",
				)}
			>
				{sponsors.map((sponsor) => (
					<li key={sponsor.name} className={cx("flex", styles.item)}>
						<Sponsor sponsor={sponsor} styles={styles} />
					</li>
				))}
			</ul>
		</section>
	);
}