import { useCallback, useState } from "react";
import { Snowflake } from "lucide-react";
import { useLocation } from "react-router";

import ChristmasSnowCanvas from "./ChristmasSnowCanvas";
import useReducedMotion from "./earth/useReducedMotion";
import {
	getSnowSeasonOverride,
	isSnowSeasonActive,
	readSnowDisabledPreference,
	writeSnowDisabledPreference,
} from "./snowSeason";

/**
 * Monta la nieve navideña una sola vez en HomePage (capa fija sobre toda la portada)
 * junto con un botón circular en la esquina para activarla o apagarla.
 */
export default function ChristmasSnowLayer() {
	const location = useLocation();
	const reducedMotion = useReducedMotion();
	const snowOverride = getSnowSeasonOverride(location.search);
	const snowSeasonActive = isSnowSeasonActive(new Date(), location.search);
	const [snowDisabled, setSnowDisabled] = useState(() =>
		snowOverride === true ? false : readSnowDisabledPreference(),
	);

	const handleToggleSnow = useCallback(() => {
		setSnowDisabled((previous) => {
			const next = !previous;
			writeSnowDisabledPreference(next);
			return next;
		});
	}, []);

	if (!snowSeasonActive || reducedMotion) return null;

	const showSnow = !snowDisabled;

	return (
		<>
			{showSnow && <ChristmasSnowCanvas />}

			<button
				type="button"
				onClick={handleToggleSnow}
				aria-pressed={showSnow}
				aria-label={
					showSnow
						? "Desactivar nieve navideña"
						: "Activar nieve navideña"
				}
				title={showSnow ? "Quitar nieve" : "Activar nieve"}
				className={[
					"fixed bottom-5 right-5 z-50 grid size-11 place-items-center rounded-full border shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink",
					showSnow
						? "border-brand-soft/60 bg-brand-primary text-brand-surface hover:bg-brand-ink hover:text-brand-accent"
						: "border-brand-surface/15 bg-brand-ink/90 text-brand-surface/40 brightness-75 hover:brightness-100 hover:text-brand-surface/80",
				].join(" ")}
			>
				<Snowflake className="size-5" aria-hidden="true" />
			</button>
		</>
	);
}
