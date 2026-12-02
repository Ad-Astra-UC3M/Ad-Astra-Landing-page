import AnimatedGradientBackground from "../../../components/ui/AnimatedGradientBackgorund";
import Button from "../../../components/ui/Button";
import TextSpanWrapper2 from "../../../components/ui/TextSpanWrapper2";
import { getSponsorEmailLink, sectionLinks } from "../../../data/siteLinks";

import Carrusel from "../../../components/ui/Carrusel";

import { SPONSORS_DATA } from "../../../data/sponsors";

const TIER_ORDER = ["platinum", "gold", "silver", "bronze"];

// Todos los sponsors en una sola lista, de platinum a bronze
const ALL_SPONSORS = TIER_ORDER.flatMap(
	(tier) => SPONSORS_DATA[tier]?.sponsors ?? [],
);

export default function JoinCTASection() {

	return (
		<section
			id="join"
			className="relative isolate overflow-hidden px-6 pt-12 pb-24 sm:px-8 md:pt-16 md:pb-32"
			aria-labelledby="join-cta-title"
		>
			<AnimatedGradientBackground />
			<div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
				<p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-ink/70">
					De la UC3M a competiciones internacionales
				</p>

				<TextSpanWrapper2
					as="h2"
					id="join-cta-title"
					animateOnViewport
					className="mt-7 max-w-4xl text-2xl text-brand-ink min-[390px]:text-[1.65rem] sm:text-3xl lg:text-4xl"
				>
					Construye tecnología aeroespacial desde la UC3M
				</TextSpanWrapper2>

				<Carrusel sponsors={ALL_SPONSORS} className="mt-12" />

				<div className="mt-10 flex w-full max-w-2xl flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
					<Button
						to={sectionLinks.join}
						size="lg"
						className="w-full active:scale-[0.98] sm:min-w-52 sm:w-auto"
					>
						Únete a nosotros
					</Button>

					<Button
						to="/sponsors"
						variant="outline"
						color="brand"
						size="lg"
						className="w-full active:scale-[0.98] sm:min-w-64 sm:w-auto"
					>
						Colabora como sponsor
					</Button>
				</div>
			</div>
		</section>
	);
}
