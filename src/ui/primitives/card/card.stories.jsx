import { Card } from "./card";
import { Heading, Paragraph } from "../typography/typography";
import { VStack } from "../stack/stack";

export default { title: "Primitives / Card" };

const Wrap = ({ children }) => (
  <div style={{ padding: 32, background: "var(--color-background-medium)", minHeight: "100vh" }}>
    {children}
  </div>
);

export const Default = () => (
  <Wrap>
    <Card>
      <VStack gap="2">
        <Heading level={5} tone="weak">Open tickets</Heading>
        <Heading level={1} weight="regular">128</Heading>
        <Paragraph size="sm" tone="weak">↑ 12% vs. last week</Paragraph>
      </VStack>
    </Card>
  </Wrap>
);

export const Elevations = () => (
  <Wrap>
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      {["sm", "md", "lg"].map((e) => (
        <Card key={e} elevation={e} style={{ width: 200 }}>
          <Paragraph size="sm" tone="weak">elevation={e}</Paragraph>
          <Heading level={3}>Card</Heading>
        </Card>
      ))}
    </div>
  </Wrap>
);

export const Paddings = () => (
  <Wrap>
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      {["none", "sm", "md", "lg"].map((p) => (
        <Card key={p} padding={p} style={{ width: 180 }}>
          <div style={{ background: "var(--color-primary-background)", padding: 8, fontSize: 12 }}>
            padding={p}
          </div>
        </Card>
      ))}
    </div>
  </Wrap>
);

export const Interactive = () => (
  <Wrap>
    <Card interactive as="button" style={{ width: 220, textAlign: "left", border: "none" }}>
      <VStack gap="1">
        <Heading level={5}>Clickable card</Heading>
        <Paragraph size="sm" tone="weak">Hover for lift.</Paragraph>
      </VStack>
    </Card>
  </Wrap>
);
