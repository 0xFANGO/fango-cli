import {Box, Text} from 'ink';
import type {FC} from 'react';

// Eevee braille pixel art — generated from official Pokémon sprite
const B = '#C4956A'; // brown
const C = '#F5DEB3'; // cream

export const Eevee: FC = () => (
	<Box flexDirection="column">
		<Text color={B}>{'⠀⣰⡷⠀⣀⣤⡄⠀'}</Text>
		<Text color={B}>{'⢠⣾⣿⣾⡿⣫⣤⡆'}</Text>
		<Text color={C}>{'⣼⣿⣿⣿⣿⣿⣿⣿'}</Text>
		<Text color={B}>{'⠈⣿⢿⣿⡿⠛⠋⠁'}</Text>
	</Box>
);
