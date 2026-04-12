import { Text } from "ink";
import type { FC } from "react";
import type { PlayerStatus } from "../hooks/use-audio-player.js";

interface MusicPlayerProps {
  status: PlayerStatus;
}

export const MusicPlayer: FC<MusicPlayerProps> = ({ status }) => {
  if (status === "loading") {
    return <Text color="yellow">{"♪ Loading..."}</Text>;
  }

  if (status === "playing") {
    return (
      <Text color="cyan">
        {"♪ Playing — press "}
        <Text bold color="cyan">
          p
        </Text>
        {" to pause"}
      </Text>
    );
  }

  if (status === "paused") {
    return (
      <Text color="yellow">
        {"♪ Paused — press "}
        <Text bold color="cyan">
          p
        </Text>
        {" to resume"}
      </Text>
    );
  }

  return (
    <Text dimColor>
      {"♪ Press "}
      <Text bold color="cyan">
        p
      </Text>
      {" to play music"}
    </Text>
  );
};
