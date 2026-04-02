import {Box, useApp, useInput} from 'ink';
import type {FC} from 'react';
import {profile, experiences, projects, links} from './data.js';
import {Header} from './components/header.js';
import {Experience} from './components/experience.js';
import {Projects} from './components/projects.js';
import {Links} from './components/links.js';

export const App: FC = () => {
	const {exit} = useApp();

	useInput((input) => {
		if (input === 'q') {
			exit();
		}
	});

	return (
		<Box
			flexDirection="column"
			borderStyle="round"
			paddingX={2}
			paddingY={1}
			width={54}
		>
			<Header
				name={profile.name}
				title={profile.title}
				tagline={profile.tagline}
			/>
			<Experience experiences={experiences} />
			<Projects projects={projects} />
			<Links links={links} />
		</Box>
	);
};
