import {Box, Text} from 'ink';
import Link from 'ink-link';
import type {FC} from 'react';
import type {Project} from '../data.js';

function truncate(str: string, max: number): string {
	return str.length > max ? str.slice(0, max - 1) + '…' : str;
}

interface ProjectsProps {
	projects: Project[];
}

export const Projects: FC<ProjectsProps> = ({projects}) => (
	<Box
		flexDirection="column"
		borderStyle="round"
		paddingX={1}
		paddingY={1}
	>
		<Box marginBottom={1}>
			<Text bold color="red">
				Projects
			</Text>
		</Box>
		{projects.map((proj) => (
			<Box key={proj.name} gap={1}>
				<Link url={proj.href}>
					<Text bold color="white">{proj.name}</Text>
				</Link>
				<Text dimColor>·</Text>
				<Text dimColor>{truncate(proj.description, 30)}</Text>
			</Box>
		))}
	</Box>
);
