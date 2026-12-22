import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";
import TextSpanWrapper from "../ui/TextSpanWrapper";
import brandSymbol from "../../assets/logo_no_text.svg";
import { AVATAR_URL } from "../../data/siteLinks";
import FaceMarquee from "./FaceMarquee";
import "./avatar-studio-banner.css";

// The same open cream surface, blue display lettering and shared button
// treatment as the landing. Only the portrait strip moves continuously.
export default function AvatarStudioBanner() {
  return (
    <aside className="avatar-studio-banner" aria-label="Crea tu avatar Ad Astra">
      <svg className="avatar-studio-orbits" viewBox="0 0 680 300" fill="none" aria-hidden="true" focusable="false">
        <ellipse cx="425" cy="155" rx="245" ry="85" transform="rotate(-18 425 155)" />
        <ellipse cx="425" cy="155" rx="225" ry="100" transform="rotate(23 425 155)" />
        <circle cx="220" cy="104" r="4" className="avatar-orbit-satellite" />
      </svg>
      <img className="avatar-studio-symbol" src={brandSymbol} alt="" aria-hidden="true" width="3001" height="1043" />
      <div className="avatar-studio-copy">
        <TextSpanWrapper as="h2" makeSmall animateOnViewport collapseWhitespace className="avatar-studio-title whitespace-normal">
          Tu cara. Tu universo.
        </TextSpanWrapper>
        <p>Crea tu avatar y dale tu toque al universo Ad Astra.</p>
        <Button href={AVATAR_URL} color="accent" size="lg" className="avatar-studio-link">
          Crear mi avatar <ArrowUpRight size={19} aria-hidden="true" />
        </Button>
      </div>
      <div className="avatar-studio-faces">
        <FaceMarquee />
        <p>Muchas caras. Un mismo universo.</p>
      </div>
    </aside>
  );
}
