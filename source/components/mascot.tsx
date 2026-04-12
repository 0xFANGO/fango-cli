import { Box, Text } from "ink";
import type { FC } from "react";

// Toad / Kinopio — half-block pixel art
const R = "#E60012"; // Red (mushroom spots)
const W = "#FFFFFF"; // White (mushroom cap)
const S = "#FFDAB9"; // Skin (peach)
const K = "#000000"; // Eyes (black pupils)
const B = "#4169E1"; // Blue (vest)
const Y = "#DAA520"; // Golden (shoes)

export const Mascot: FC = () => (
  <Box flexDirection="column" width={11}>
    {/* Line 0: red mushroom dome */}
    <Text>
      {"  "}
      <Text color={R}>{"▄▄███▄▄"}</Text>
      {"  "}
    </Text>
    {/* Line 1: red cap with white spots */}
    <Text>
      <Text color={R}>{"▄█"}</Text>
      <Text color={R} backgroundColor={R}>
        {"▀▀"}
      </Text>
      <Text color={R}>{"███"}</Text>
      <Text color={R} backgroundColor={R}>
        {"▀▀"}
      </Text>
      <Text color={R}>{"█▄"}</Text>
    </Text>
    {/* Line 2: face with eyes */}
    <Text>
      {"  "}
      <Text color={S}>{"█"}</Text>
      <Text color={W} backgroundColor={K}>
        {"•"}
      </Text>
      <Text color={S}>{"███"}</Text>
      <Text color={W} backgroundColor={K}>
        {"•"}
      </Text>
      <Text color={S}>{"█"}</Text>
      {"  "}
    </Text>
    <Text>
      {"  "}
      <Text color={S}>{"███████"}</Text>
      {"  "}
    </Text>
  </Box>
);
