import { useState } from "react";
import { Snowflake } from "lucide-react";
import Snowfall from "react-snowfall";
import useReducedMotion from "./earth/useReducedMotion.js";

const SNOW_ENABLED = true;

function isChristmasSeason() {
	const today = new Date();
	const month = today.getMonth();
	const day = today.getDate();

	return (month === 11 && day >= 20) || (month === 0 && day <= 7);
}

export default function ChristmasSnow() {
	const reducedMotion = useReducedMotion();
	const [snowActive, setSnowActive] = useState(() => {
		try {
			return localStorage.getItem("snow-disabled") !== "true";
		} catch {
			return true;
		}
	});

	if (!SNOW_ENABLED || !isChristmasSeason() || reducedMotion) {
		return null;
	}

	const handleToggle = () => {
		const next = !snowActive;
		setSnowActive(next);
		try {
			localStorage.setItem("snow-disabled", next ? "false" : "true");
		} catch {
			// Si el navegador bloquea localStorage, el botón sigue funcionando en esta visita
		}
	};

	return (
		<>
			{snowActive && (
				<Snowfall
					color="#ffffff"
					snowflakeCount={55}
					style={{
						position: "fixed",
						width: "100vw",
						height: "100vh",
						pointerEvents: "none",
						zIndex: 40,
						filter: "drop-shadow(0 0 1px rgba(47, 51, 103, 0.45))",
					}}
				/>
			)}

			<button
				type="button"
				onClick={handleToggle}
				aria-pressed={snowActive}
				aria-label={snowActive ? "Desactivar nieve" : "Activar nieve"}
				className={`fixed bottom-5 right-5 z-50 flex size-12 cursor-pointer items-center justify-center rounded-full border shadow-md transition focus-visible:ring-2 focus-visible:ring-brand-accent ${
					snowActive
						? "border-brand-ink/15 bg-brand-surface text-brand-ink hover:text-brand-primary"
						: "border-brand-surface/15 bg-brand-ink/85 text-brand-surface/40 brightness-75"
				}`}
			>
				<Snowflake className="size-6" />
			</button>
		</>
	);
}
