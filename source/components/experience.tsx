import {Box, Text} from 'ink';
import type {FC} from 'react';
import type {Experience as ExperienceType} from '../data.js';

function truncate(str: string, max: number): string {
	return str.length > max ? str.slice(0, max - 1) + '…' : str;
}

interface ExperienceProps {
	experiences: ExperienceType[];
}

export const Experience: FC<ExperienceProps> = ({experiences}) => (
	<Box
		flexDirection="column"
		borderStyle="round"
		paddingX={1}
		paddingY={1}
	>
		<Box marginBottom={1}>
			<Text bold color="red">
				Experience
			</Text>
		</Box>
		{experiences.map((exp) => (
			<Box key={`${exp.company}-${exp.from}`} flexDirection="column" marginBottom={1}>
				<Box justifyContent="space-between">
					<Text bold color="white">{truncate(exp.company, 20)}</Text>
					<Text>{truncate(exp.title, 22)}</Text>
				</Box>
				<Box justifyContent="space-between">
					<Text dimColor>{exp.location}</Text>
					<Text dimColor>
						{exp.from} – {exp.to}
					</Text>
				</Box>
			</Box>
		))}
	</Box>
);
