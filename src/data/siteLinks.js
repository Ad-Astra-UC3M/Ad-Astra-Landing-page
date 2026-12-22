export const AVATAR_URL = "https://avatar.adastrauc3m.es/";

export const sectionLinks = {
	home: "/#home",
	projects: "/#projects",
	sponsors: "/#sponsors",
	about: "/#about",
	team: "/team",
	join: "/join",
	spaceForum: "/space-forum",
};

export const projectLinks = {
	sigma: "/?project=sigma#projects",
	"ascend-a4": "/?project=ascend-a4#projects",
	"jet-engine": "/?project=jet-engine#projects",
};

export const socialLinks = [
	{
		platform: "linkedin",
		label: "LinkedIn",
		href: "https://www.linkedin.com/company/ad-astra-uc3m/",
	},
	{
		platform: "instagram",
		label: "Instagram",
		href: "https://www.instagram.com/adastrauc3m/",
	},
	{
		platform: "tiktok",
		label: "TikTok",
		href: "https://www.tiktok.com/@adastrauc3m",
	},
];

const SPONSOR_EMAIL = "partnerships@adastrauc3m.es";

export function getSponsorEmailLink(projectName) {
	const subject = projectName
		? `Colaboración como sponsor · ${projectName}`
		: "Colaboración como sponsor · Ad Astra UC3M";
	const body = projectName
		? `Hola, me gustaría conocer las opciones para colaborar con el proyecto ${projectName}.`
		: "Hola, me gustaría conocer las opciones para colaborar como sponsor de Ad Astra UC3M.";

	return `mailto:${SPONSOR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
