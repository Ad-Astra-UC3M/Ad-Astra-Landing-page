import ChristmasSnowLayer from "./components/ChristmasSnowLayer.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import ProjectsPreviewSection from "./sections/ProjectsPreviewSection.jsx";
import TeamPreviewSection from "./sections/TeamPreviewSection.jsx";
import TechnicalAreasSection from "./sections/TechnicalAreasSection.jsx";
import CompetitionsTimelineSection from "./sections/CompetitionsTimelineSection.jsx";
import SponsorsPreviewSection from "./sections/SponsorsPreviewSection.jsx";
import AboutUsPreviewSection from "./sections/AboutUsPreviewSection.jsx";
import JoinCTASection from "./sections/JoinCTASection.jsx";

export default function HomePage() {
	return (
		<>
			<ChristmasSnowLayer />
			<HeroSection />
			<AboutUsPreviewSection />
			<ProjectsPreviewSection />
			<TeamPreviewSection />
			<TechnicalAreasSection />
			<CompetitionsTimelineSection />
			<SponsorsPreviewSection />
			<JoinCTASection />
		</>
	);
}
