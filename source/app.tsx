import {Box, Text, useApp, useInput} from 'ink';
import type {FC} from 'react';
import {profile, experiences, projects, education, links} from './data.js';
import {Header} from './components/header.js';
import {Experience} from './components/experience.js';
import {Projects} from './components/projects.js';
import {Links} from './components/links.js';
import {Eevee} from './components/waveform.js';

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
			<Text>
				<Text bold color="white">{'🎙️ '}{profile.fullName.first} </Text>
				<Text bold color="red">{profile.fullName.last}</Text>
				<Text dimColor>{' ('}{profile.name}{')'}</Text>
			</Text>
			<Text color="cyan">{profile.title}</Text>
				<Text dimColor>{profile.tagline}</Text>
			<Experience experiences={experiences} />
			<Projects projects={projects} />
			<Box flexDirection="column" paddingTop={1}>
				<Text bold color="red">Education</Text>
				<Box justifyContent="space-between">
					<Text>{education.school}</Text>
					<Text dimColor>{education.degree} {education.from}–{education.to}</Text>
				</Box>
			</Box>
			<Links links={links} />
		</Box>
	);
};
