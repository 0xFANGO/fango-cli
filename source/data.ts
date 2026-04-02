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
}

export interface Link {
	label: string;
	href: string;
	display: string;
}

export const profile = {
	name: 'Fango',
	title: 'Full Stack Engineer & AI Builder',
	tagline: 'The 0x is intentional — hex enthusiast.',
};

export const experiences: Experience[] = [
	{
		company: 'MarsWave AI',
		location: 'Beijing',
		title: 'Full Stack Engineer',
		from: '2025',
		to: 'Present',
	},
];

export const projects: Project[] = [
	{name: 'fango-cli', description: 'This terminal card you\'re looking at'},
];

export const links: Link[] = [
	{label: 'GitHub', href: 'https://github.com/0xFANGO', display: 'github.com/0xFANGO'},
	{label: 'Website', href: 'https://fango.dev', display: 'fango.dev'},
];
