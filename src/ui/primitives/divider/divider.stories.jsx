import { Divider } from "./divider";
import { VStack, HStack } from "../stack/stack";
import { Paragraph } from "../typography/typography";

export default { title: "Primitives / Divider" };

const Wrap = ({ children }) => <div style={{ padding: 24 }}>{children}</div>;

export const Horizontal = () => (
  <Wrap>
    <VStack gap="3" style={{ width: 320 }}>
      <Paragraph>First block</Paragraph>
      <Divider />
      <Paragraph>Second block</Paragraph>
      <Divider tone="strong" />
      <Paragraph>After a strong divider</Paragraph>
    </VStack>
  </Wrap>
);

export const Vertical = () => (
  <Wrap>
    <HStack gap="3" align="center" style={{ height: 40 }}>
      <Paragraph>Left</Paragraph>
      <Divider orientation="vertical" />
      <Paragraph>Middle</Paragraph>
      <Divider orientation="vertical" tone="strong" />
      <Paragraph>Right</Paragraph>
    </HStack>
  </Wrap>
);
