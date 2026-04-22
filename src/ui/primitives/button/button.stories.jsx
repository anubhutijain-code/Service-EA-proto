import { Button } from "./button";

export default { title: "Primitives / Button" };

const Row = ({ children }) => (
  <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 0" }}>
    {children}
  </div>
);

const Stack = ({ children }) => (
  <div style={{ display: "flex", flexDirection: "column", padding: 24, gap: 8 }}>
    {children}
  </div>
);

const Label = ({ children }) => (
  <div style={{ fontSize: 12, color: "var(--color-text-weak)", marginTop: 8 }}>
    {children}
  </div>
);

export const Variants = () => (
  <Stack>
    <Label>Variant</Label>
    <Row>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="subtle">Subtle</Button>
      <Button variant="ghost">Ghost</Button>
    </Row>
  </Stack>
);

export const Sizes = () => (
  <Stack>
    <Label>Size</Label>
    <Row>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </Row>
    <Label>Icon</Label>
    <Row>
      <Button size="icon" aria-label="Settings">⚙</Button>
      <Button size="icon" variant="primary" aria-label="Add">＋</Button>
    </Row>
  </Stack>
);

export const Sentiments = () => (
  <Stack>
    <Label>Danger sentiment</Label>
    <Row>
      <Button variant="primary" sentiment="danger">Delete</Button>
      <Button variant="secondary" sentiment="danger">Cancel</Button>
      <Button variant="subtle" sentiment="danger">Remove</Button>
      <Button variant="ghost" sentiment="danger">Discard</Button>
    </Row>
  </Stack>
);

export const States = () => (
  <Stack>
    <Label>State — primary</Label>
    <Row>
      <Button variant="primary">Default</Button>
      <Button variant="primary" disabled>Disabled</Button>
      <Button variant="primary" isLoading>Loading</Button>
    </Row>
    <Label>State — secondary</Label>
    <Row>
      <Button variant="secondary">Default</Button>
      <Button variant="secondary" disabled>Disabled</Button>
      <Button variant="secondary" isActive>Active</Button>
    </Row>
  </Stack>
);

export const Matrix = () => (
  <div style={{ padding: 24, display: "grid", gridTemplateColumns: "auto repeat(4, 1fr)", gap: 12, alignItems: "center" }}>
    <div />
    <Label>primary</Label>
    <Label>secondary</Label>
    <Label>subtle</Label>
    <Label>ghost</Label>

    <Label>sm</Label>
    <Button size="sm" variant="primary">Action</Button>
    <Button size="sm" variant="secondary">Action</Button>
    <Button size="sm" variant="subtle">Action</Button>
    <Button size="sm" variant="ghost">Action</Button>

    <Label>md</Label>
    <Button size="md" variant="primary">Action</Button>
    <Button size="md" variant="secondary">Action</Button>
    <Button size="md" variant="subtle">Action</Button>
    <Button size="md" variant="ghost">Action</Button>

    <Label>lg</Label>
    <Button size="lg" variant="primary">Action</Button>
    <Button size="lg" variant="secondary">Action</Button>
    <Button size="lg" variant="subtle">Action</Button>
    <Button size="lg" variant="ghost">Action</Button>
  </div>
);

export const PolymorphicLink = () => (
  <Stack>
    <Label>Rendered as an anchor via Ariakit render prop</Label>
    <Row>
      <Button
        variant="primary"
        render={<a href="https://asana.com" target="_blank" rel="noreferrer" />}
      >
        Open asana.com
      </Button>
    </Row>
  </Stack>
);
