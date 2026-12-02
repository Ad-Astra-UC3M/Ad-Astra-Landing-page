import teamSunset from "../../assets/team/team-sunset.webp";
import AboutUsPreviewSection from "../home/sections/AboutUsPreviewSection";
import TextSpanWrapper2 from "../../components/ui/TextSpanWrapper2";
import TeamCarrusel from "./TeamCarrusel";
import AvatarStudioBanner from "../../components/avatar/AvatarStudioBanner";

export default function TeamPage() {
	return (
		<div className="relative isolate overflow-x-clip bg-brand-surface text-brand-ink">
			<header
				className="relative pb-[calc(9rem-var(--team-photo-trim))] pt-28 text-center text-brand-surface [--team-photo-trim:4rem] md:pb-40 md:pt-32 md:[--team-photo-trim:0rem]"
				aria-labelledby="team-title"
			>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 -z-10 overflow-hidden max-md:[--fade-start:52%] max-md:[--fade-middle:72%]"
					style={{
						maskImage: "linear-gradient(black var(--fade-start, 42%), rgb(0 0 0 / 85%) var(--fade-middle, 65%), rgb(0 0 0 / 10%) 90%, transparent)",
					}}
				>
					<img
						src={teamSunset}
						alt=""
						width={1920}
						height={1280}
						className="h-[calc(100%+var(--team-photo-trim))] w-full object-cover object-[40%_120%] brightness-[0.50] contrast-[1.05] saturate-[1.1] md:object-[40%_40%]"
					/>
				</div>
				<div className="mx-auto max-w-5xl px-6 sm:px-8">
					<TextSpanWrapper2
						as="h1"
						id="team-title"
						animateOnLoad
						className="text-balance text-3xl text-brand-surface sm:text-5xl lg:text-5xl"
					>
						Conoce al equipo
					</TextSpanWrapper2>
					<p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed sm:text-xl">
						Somos estudiantes de la UC3M y aprendemos juntos a convertir lo que vemos en clase en proyectos que podemos construir.
					</p>
				</div>
			</header>
      <TeamCarrusel />
      <div className="mx-auto max-w-7xl px-6 pt-12 sm:px-8 md:pt-16 lg:px-10">
        <AvatarStudioBanner />
      </div>
			<AboutUsPreviewSection />
		</div>
	);
}
