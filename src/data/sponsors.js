// DATOS DE PRUEBA: sustituir por los sponsors reales.
// Formato: { name, logo, href? }

// Genera un logo SVG de mentira (como data URI) con la inicial y el nombre.
function placeholderLogo(name, color) {
	const svg = `
		<svg xmlns="http://www.w3.org/2000/svg" width="320" height="120" viewBox="0 0 320 120">
			<rect x="12" y="24" width="72" height="72" rx="16" fill="${color}"/>
			<text x="48" y="72" font-family="Arial, sans-serif" font-size="40" font-weight="700" fill="#fff" text-anchor="middle">${name[0]}</text>
			<text x="98" y="68" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="${color}">${name}</text>
		</svg>`;
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const SPONSORS_DATA = {
	platinum: {
		sponsors: [
			{
				name: "Orbitalis",
				logo: placeholderLogo("Orbitalis", "#0e7490"),
				href: "https://example.com/orbitalis",
			},
		],
	},
	gold: {
		sponsors: [
			{
				name: "Astrum",
				logo: placeholderLogo("Astrum", "#ca8a04"),
				href: "https://example.com/astrum",
			},
			{
				name: "Nebula Labs",
				logo: placeholderLogo("Nebula", "#a16207"),
				href: "https://example.com/nebula",
			},
		],
	},
	silver: {
		sponsors: [
			{
				name: "Kepler Tech",
				logo: placeholderLogo("Kepler", "#6b7280"),
				href: "https://example.com/kepler",
			},
			{
				name: "Vector",
				logo: placeholderLogo("Vector", "#4b5563"),
				href: "https://example.com/vector",
			},
			// Sin href: sirve para probar que se muestra sin enlace
			{
				name: "Ionix",
				logo: placeholderLogo("Ionix", "#374151"),
			},
		],
	},
	bronze: {
		sponsors: [
			{
				name: "Cosmo",
				logo: placeholderLogo("Cosmo", "#c2410c"),
				href: "https://example.com/cosmo",
			},
			{
				name: "Pulsar",
				logo: placeholderLogo("Pulsar", "#ea580c"),
				href: "https://example.com/pulsar",
			},
			{
				name: "Zenith",
				logo: placeholderLogo("Zenith", "#9a3412"),
				href: "https://example.com/zenith",
			},
			{
				name: "Quasar",
				logo: placeholderLogo("Quasar", "#fb923c"),
				href: "https://example.com/quasar",
			},
		],
	},
};