import { Heading, Paragraph, InlineText } from "./typography";

export default { title: "Primitives / Typography" };

const Wrap = ({ children }) => (
  <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
    {children}
  </div>
);

export const Headings = () => (
  <Wrap>
    <Heading level={1}>Heading level 1</Heading>
    <Heading level={2}>Heading level 2</Heading>
    <Heading level={3}>Heading level 3</Heading>
    <Heading level={4}>Heading level 4</Heading>
    <Heading level={5}>Heading level 5</Heading>
    <Heading level={6}>Heading level 6</Heading>
  </Wrap>
);

export const ParagraphSizes = () => (
  <Wrap>
    <Paragraph size="lg">Large paragraph — the quick brown fox jumps over the lazy dog.</Paragraph>
    <Paragraph size="md">Medium paragraph — the quick brown fox jumps over the lazy dog.</Paragraph>
    <Paragraph size="sm">Small paragraph — the quick brown fox jumps over the lazy dog.</Paragraph>
  </Wrap>
);

export const InlineTextSamples = () => (
  <Wrap>
    <Paragraph>
      A sentence with <InlineText weight="semibold">bold</InlineText>,{" "}
      <InlineText tone="weak">muted</InlineText>, and{" "}
      <InlineText tone="danger" weight="medium">danger</InlineText> fragments.
    </Paragraph>
    <Paragraph size="sm" tone="weak">
      Secondary caption-style text — <InlineText size="xs">11px inline</InlineText>.
    </Paragraph>
  </Wrap>
);

export const Tones = () => (
  <Wrap>
    <Heading level={3} tone="default">Default tone</Heading>
    <Heading level={3} tone="weak">Weak tone</Heading>
    <Heading level={3} tone="primary">Primary tone</Heading>
    <Heading level={3} tone="danger">Danger tone</Heading>
    <Heading level={3} tone="success">Success tone</Heading>
    <Heading level={3} tone="disabled">Disabled tone</Heading>
  </Wrap>
);

export const SectionLabel = () => (
  <Wrap>
    <Heading level={6} tone="weak">Sentence case section label</Heading>
    <Paragraph>Body content follows — labels are sentence case, never uppercase (per CLAUDE.md).</Paragraph>
  </Wrap>
);
