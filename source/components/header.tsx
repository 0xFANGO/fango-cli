import {Box, Text} from 'ink';
import type {FC} from 'react';

interface HeaderProps {
	name: string;
	title: string;
	tagline: string;
}

export const Header: FC<HeaderProps> = ({name, title, tagline}) => (
	<Box flexDirection="column" paddingBottom={1}>
		<Text bold color="white">
			{name}
		</Text>
		<Text color="cyan">{title}</Text>
		<Text dimColor>{tagline}</Text>
	</Box>
);
