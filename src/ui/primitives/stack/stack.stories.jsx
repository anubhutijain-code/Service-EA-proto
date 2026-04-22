import { Stack, HStack, VStack } from "./stack";

export default { title: "Primitives / Stack" };

const Box = ({ children, color = "var(--color-background-medium)" }) => (
  <div style={{ background: color, padding: "8px 12px", borderRadius: 6, fontSize: 13 }}>
    {children}
  </div>
);

export const Vertical = () => (
  <div style={{ padding: 24 }}>
    <VStack gap="3">
      <Box>Item A</Box>
      <Box>Item B</Box>
      <Box>Item C</Box>
    </VStack>
  </div>
);

export const Horizontal = () => (
  <div style={{ padding: 24 }}>
    <HStack gap="3">
      <Box>A</Box>
      <Box>B</Box>
      <Box>C</Box>
    </HStack>
  </div>
);

export const GapScale = () => (
  <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
    {["1", "2", "3", "4", "5", "6", "7"].map((g) => (
      <div key={g}>
        <div style={{ fontSize: 11, color: "var(--color-text-weak)", marginBottom: 4 }}>
          gap={g}
        </div>
        <HStack gap={g}>
          <Box>A</Box><Box>B</Box><Box>C</Box>
        </HStack>
      </div>
    ))}
  </div>
);

export const AlignJustify = () => (
  <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24 }}>
    <div>
      <div style={{ fontSize: 11, color: "var(--color-text-weak)", marginBottom: 4 }}>
        align=center, justify=between
      </div>
      <HStack gap="3" align="center" justify="between" style={{ width: 400, height: 60, background: "var(--color-background-medium)", padding: 8 }}>
        <Box color="var(--color-surface)">left</Box>
        <Box color="var(--color-surface)">right</Box>
      </HStack>
    </div>
  </div>
);
