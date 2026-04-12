import { Box, Text, useApp, useInput } from "ink";
import type { FC } from "react";
import {
  profile,
  experiences,
  projects,
  education,
  links,
  musicUrl,
} from "./data.js";
import { Experience } from "./components/experience.js";
import { Projects } from "./components/projects.js";
import { Links } from "./components/links.js";
import { MusicPlayer } from "./components/music-player.js";
import { Mascot } from "./components/mascot.js";
import { useAudioPlayer } from "./hooks/use-audio-player.js";

export const App: FC = () => {
  const { exit } = useApp();
  const audio = useAudioPlayer(musicUrl);

  useInput((input) => {
    if (input === "q") {
      audio.stop();
      exit();
    }
    if (input === "p") {
      audio.toggle();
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
      <Box>
        <Box width={12} flexShrink={0}>
          <Mascot />
        </Box>
        <Box flexDirection="column" flexGrow={1}>
          <Text>
            <Text bold color="white">
              {profile.fullName.first}{" "}
            </Text>
            <Text bold color="red">
              {profile.fullName.last}
            </Text>
            <Text dimColor>
              {" ("}
              {profile.name}
              {")"}
            </Text>
          </Text>
          <Text color="cyan">{profile.title}</Text>
          <Text dimColor>{profile.tagline}</Text>
        </Box>
      </Box>
      <Experience experiences={experiences} />
      <Projects projects={projects} />
      <Box flexDirection="column" paddingTop={1}>
        <Text bold color="red">
          Education
        </Text>
        <Box justifyContent="space-between">
          <Text>{education.school}</Text>
          <Text dimColor>
            {education.degree} {education.from}–{education.to}
          </Text>
        </Box>
      </Box>
      <Links links={links} />
      <MusicPlayer status={audio.status} />
    </Box>
  );
};
