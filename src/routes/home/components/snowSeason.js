/**
 * Interruptor único de la campaña navideña.
 * Cambiar a `false` apaga por completo la nieve y detiene la animación.
 */
export const CHRISTMAS_SNOW_CAMPAIGN_ENABLED = true;

const STORAGE_KEY = "ad-astra-christmas-snow-disabled";

/**
 * Devuelve true entre el 20 de diciembre y el 7 de enero (ambos inclusive)
 * de cualquier año, según la fecha local del navegador.
 */
export function isChristmasSnowSeason(date = new Date()) {
	const month = date.getMonth(); // 0 = enero, 11 = diciembre
	const day = date.getDate();

	return (month === 11 && day >= 20) || (month === 0 && day <= 7);
}

/**
 * Permite forzar el estado de temporada mediante parámetro de URL para pruebas
 * locales (?nieve=1 / ?nieve=0 o ?snow=1 / ?snow=0).
 */
export function getSnowSeasonOverride(search = "") {
	if (!search) return null;

	const params = new URLSearchParams(search);
	const rawValue = params.get("nieve") ?? params.get("snow");
	if (rawValue === null) return null;

	const normalized = rawValue.trim().toLowerCase();
	if (normalized === "1" || normalized === "true" || normalized === "on") {
		return true;
	}
	if (normalized === "0" || normalized === "false" || normalized === "off") {
		return false;
	}

	return null;
}

export function isSnowSeasonActive(
	date = new Date(),
	search = typeof window !== "undefined" ? window.location.search : "",
) {
	if (!CHRISTMAS_SNOW_CAMPAIGN_ENABLED) return false;

	const override = getSnowSeasonOverride(search);
	if (override !== null) return override;

	return isChristmasSnowSeason(date);
}

export function readSnowDisabledPreference() {
	try {
		return window.localStorage.getItem(STORAGE_KEY) === "true";
	} catch {
		return false;
	}
}

export function writeSnowDisabledPreference(disabled) {
	try {
		window.localStorage.setItem(STORAGE_KEY, disabled ? "true" : "false");
	} catch {
		// Ignorar errores de almacenamiento (modo privado o cuotas)
	}
}
