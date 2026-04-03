export interface Experience {
	company: string;
	location: string;
	title: string;
	from: string;
	to: string;
}

export interface Project {
	name: string;
	description: string;
	href: string;
}

export interface Link {
	label: string;
	href: string;
	display: string;
}

export const profile = {
	name: 'Fango',
	fullName: {first: 'Fangge', last: 'Zhao'},
	title: 'Solo Builder & AI Engineer',
	tagline: 'Building ListenHub — turn anything into podcasts, speech & video.',
};

export const experiences: Experience[] = [
	{
		company: 'MarsWave AI',
		location: 'Beijing',
		title: 'Full Stack Engineer',
		from: '2025',
		to: 'Present',
	},
	{
		company: 'TikTok',
		location: 'Beijing',
		title: 'Sr. Frontend Engineer',
		from: '2024',
		to: '2025',
	},
	{
		company: 'DiDi',
		location: 'Beijing',
		title: 'Sr. Frontend Engineer',
		from: '2021',
		to: '2023',
	},
	{
		company: 'SF Express',
		location: 'Beijing',
		title: 'Frontend Engineer',
		from: '2018',
		to: '2021',
	},
];

export const projects: Project[] = [
	{name: 'ListenHub', description: 'AI audio platform', href: 'https://listenhub.ai'},
	{name: 'LH Skills', description: 'AI skills for Claude Code', href: 'https://github.com/marswaveai/skills'},
	{name: 'LH SDK', description: 'TypeScript SDK', href: 'https://github.com/marswaveai/listenhub-sdk'},
	{name: 'fango-cli', description: 'This terminal card', href: 'https://github.com/0xFANGO/fango-cli'},
];

export const education = {
	school: 'Beijing Univ. of Posts & Telecom',
	degree: 'B.S.',
	from: '2014',
	to: '2018',
};

export const links: Link[] = [
	{label: 'ListenHub', href: 'https://listenhub.ai', display: 'listenhub.ai'},
	{label: 'GitHub', href: 'https://github.com/0xFANGO', display: 'github.com/0xFANGO'},
	{label: 'Website', href: 'https://fango.blog', display: 'fango.blog'},
];
