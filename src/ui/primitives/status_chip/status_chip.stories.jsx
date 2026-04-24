import { StatusChip } from "./status_chip";
import { HStack, VStack } from "../stack/stack";
import { InlineText } from "../typography/typography";

export default { title: "Primitives / StatusChip" };

const Wrap = ({ children }) => <div style={{ padding: 24 }}>{children}</div>;

export const Sentiments = () => (
  <Wrap>
    <HStack gap="3" align="center">
      <StatusChip sentiment="neutral">Neutral</StatusChip>
      <StatusChip sentiment="success">Resolved</StatusChip>
      <StatusChip sentiment="warning">In progress</StatusChip>
      <StatusChip sentiment="danger">Overdue</StatusChip>
      <StatusChip sentiment="info">New</StatusChip>
    </HStack>
  </Wrap>
);

export const Sizes = () => (
  <Wrap>
    <VStack gap="3">
      <HStack gap="2" align="center">
        <InlineText size="xs" tone="weak">sm</InlineText>
        <StatusChip size="sm" sentiment="success">Resolved</StatusChip>
        <StatusChip size="sm" sentiment="warning">In progress</StatusChip>
        <StatusChip size="sm" sentiment="danger">Overdue</StatusChip>
      </HStack>
      <HStack gap="2" align="center">
        <InlineText size="xs" tone="weak">md</InlineText>
        <StatusChip size="md" sentiment="success">Resolved</StatusChip>
        <StatusChip size="md" sentiment="warning">In progress</StatusChip>
        <StatusChip size="md" sentiment="danger">Overdue</StatusChip>
      </HStack>
    </VStack>
  </Wrap>
);
