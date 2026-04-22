import { Badge } from "./badge";
import { HStack, VStack } from "../stack/stack";
import { InlineText } from "../typography/typography";

export default { title: "Primitives / Badge" };

const Wrap = ({ children }) => <div style={{ padding: 24 }}>{children}</div>;

export const Variants = () => (
  <Wrap>
    <HStack gap="3" align="center">
      <Badge variant="neutral">Neutral</Badge>
      <Badge variant="success">Resolved</Badge>
      <Badge variant="warning">In progress</Badge>
      <Badge variant="danger">Overdue</Badge>
      <Badge variant="info">New</Badge>
    </HStack>
  </Wrap>
);

export const Sizes = () => (
  <Wrap>
    <VStack gap="3">
      <HStack gap="2" align="center">
        <InlineText size="xs" tone="weak">sm</InlineText>
        <Badge size="sm" variant="success">Resolved</Badge>
        <Badge size="sm" variant="warning">In progress</Badge>
        <Badge size="sm" variant="danger">Overdue</Badge>
      </HStack>
      <HStack gap="2" align="center">
        <InlineText size="xs" tone="weak">md</InlineText>
        <Badge size="md" variant="success">Resolved</Badge>
        <Badge size="md" variant="warning">In progress</Badge>
        <Badge size="md" variant="danger">Overdue</Badge>
      </HStack>
    </VStack>
  </Wrap>
);
