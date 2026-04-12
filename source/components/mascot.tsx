import { Box, Text } from "ink";
import type { FC } from "react";

// Mario — NES Super Mario Bros sprite (head, side-profile)
const R = "#CE2029"; // Red (cap)
const H = "#6B420C"; // Brown (hair & mustache)
const S = "#E8A860"; // Skin

export const Mascot: FC = () => (
  <Box flexDirection="column" width={12}>
    {/* Line 0: cap (rows 0+1) */}
    <Text>
      {" "}
      <Text color={R}>{"▄█████▄▄▄"}</Text>{" "}
    </Text>
    {/* Line 1: forehead + hair (rows 2+3) */}
    <Text>
      <Text color={H}>{"▄"}</Text>
      <Text color={H} backgroundColor={S}>
        {"▀"}
      </Text>
      <Text color={H}>{"█"}</Text>
      <Text color={H} backgroundColor={S}>
        {"▀"}
      </Text>
      <Text color={S}>{"██"}</Text>
      <Text color={H}>{"█"}</Text>
      <Text color={S}>{"█▄▄"}</Text>{" "}
    </Text>
    {/* Line 2: face + mustache (rows 4+5) */}
    <Text>
      <Text color={H}>{"█"}</Text>
      <Text color={S} backgroundColor={H}>
        {"▀"}
      </Text>
      <Text color={H} backgroundColor={S}>
        {"▀▀"}
      </Text>
      <Text color={S}>{"██"}</Text>
      <Text color={S} backgroundColor={H}>
        {"▀"}
      </Text>
      <Text color={H}>{"█"}</Text>
      <Text color={S} backgroundColor={H}>
        {"▀▀"}
      </Text>
      <Text color={S}>{"▀"}</Text>
    </Text>
    {/* Line 3: chin (row 6) */}
    <Text>
      {"  "}
      <Text color={S}>{"▀▀▀▀▀▀▀"}</Text>
      {"  "}
    </Text>
  </Box>
);
