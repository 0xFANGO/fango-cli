import {Box, Text, useInput} from 'ink';
import type {FC} from 'react';
import {useState, useCallback, useRef} from 'react';
import open from 'open';
import type {Link} from '../data.js';

function truncate(str: string, max: number): string {
	return str.length > max ? str.slice(0, max - 1) + '…' : str;
}

interface LinksProps {
	links: Link[];
}

export const Links: FC<LinksProps> = ({links}) => {
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [successHint, setSuccessHint] = useState(false);
	const [failedUrl, setFailedUrl] = useState<string | null>(null);
	const lastOpenTime = useRef(0);

	const handleSelect = useCallback(async () => {
		const now = Date.now();
		if (now - lastOpenTime.current < 500) return;
		lastOpenTime.current = now;

		const link = links[selectedIndex]!;
		try {
			await open(link.href);
			setSuccessHint(true);
			setFailedUrl(null);
			setTimeout(() => setSuccessHint(false), 1000);
		} catch {
			setSuccessHint(false);
			setFailedUrl(link.href);
		}
	}, [links, selectedIndex]);

	useInput((input, key) => {
		if (key.upArrow) {
			setSelectedIndex((i) => (i > 0 ? i - 1 : links.length - 1));
			setSuccessHint(false);
		} else if (key.downArrow) {
			setSelectedIndex((i) => (i < links.length - 1 ? i + 1 : 0));
			setSuccessHint(false);
		} else if (key.return) {
			void handleSelect();
		}
	});

	return (
		<Box flexDirection="column" paddingTop={1}>
			<Text dimColor>Use ↑↓ arrows to select, Enter to open:</Text>
			<Box flexDirection="column" paddingTop={1}>
				{links.map((link, index) => {
					const isSelected = index === selectedIndex;
					return (
						<Box key={link.label} gap={1}>
							<Text color={isSelected ? 'cyan' : undefined}>
								{isSelected ? '❯' : ' '}
							</Text>
							<Text bold={isSelected} color={isSelected ? 'cyan' : undefined}>
								{link.label}
							</Text>
							<Text dimColor>{truncate(link.display, 28)}</Text>
							{isSelected && successHint && (
								<Text dimColor> Opened!</Text>
							)}
						</Box>
					);
				})}
			</Box>
			{failedUrl && (
				<Box paddingTop={1}>
					<Text dimColor>Could not open — copy this URL: </Text>
					<Text color="yellow">{failedUrl}</Text>
				</Box>
			)}
		</Box>
	);
};
