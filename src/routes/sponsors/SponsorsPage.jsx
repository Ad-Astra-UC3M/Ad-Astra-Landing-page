import Button from "../../components/ui/Button";
import backgroundVideo from "../../assets/bootcamp/background.mp4";

import Tiers from "./Tiers";

import { SPONSORS_DATA } from "../../data/sponsors";

export default function SponsorsPage() {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="w-full overflow-x-clip">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        
        {/* ================= HERO: texto encima del vídeo ================= */}
        <header className="relative isolate flex min-h-[28rem] items-center justify-center overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-10 lg:min-h-[32rem]">
          {/* Vídeo de fondo */}
          <video
            src={backgroundVideo}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />

          {/* Texto */}
          <div className="mx-auto max-w-3xl">
            <h1 className="font-astra-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase">
              Nuestros Colaboradores
            </h1>

            <p className="mt-5 font-astra-serif text-lg sm:text-xl text-white/90 leading-relaxed">
              El motor que hace despegar cada misión. Gracias a la confianza de nuestros
              patrocinadores y socios tecnológicos, el equipo de estudiantes de{" "}
              <strong className="font-semibold text-white">Ad Astra UC3M</strong> diseña,
              construye y pone a prueba los sistemas espaciales de la próxima generación.
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                // href: pendiente de enlazar al formulario
                variant="solid"
                color="accent"
                size="lg"
                className="w-full sm:w-auto font-astra-display uppercase tracking-wider text-xs sm:text-sm shadow-md"
              >
                Conviértete en partner
              </Button>
            </div>
          </div>
        </header>

        {/* ================= SPONSORS ================= */}
        <section className="mt-20">
          <div className="mt-12 space-y-16">
            <Tiers tier="platinum" sponsors={SPONSORS_DATA.platinum?.sponsors ?? []} />
            <Tiers tier="gold" sponsors={SPONSORS_DATA.gold?.sponsors ?? []} />
            <Tiers tier="silver" sponsors={SPONSORS_DATA.silver?.sponsors ?? []} />
            <Tiers tier="bronze" sponsors={SPONSORS_DATA.bronze?.sponsors ?? []} />
          </div>
        </section>
      </div>
    </div>
  );
}
