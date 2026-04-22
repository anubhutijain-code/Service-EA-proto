import { Settings, Search, Trash2, Bell, CheckCircle, AlertTriangle, Plus } from "lucide-react";
import { Icon } from "./icon";
import { HStack, VStack } from "../stack/stack";
import { InlineText } from "../typography/typography";

export default { title: "Primitives / Icon" };

const Wrap = ({ children }) => <div style={{ padding: 24 }}>{children}</div>;

export const Sizes = () => (
  <Wrap>
    <HStack gap="4" align="center">
      {["sm", "md", "lg", "xl"].map((s) => (
        <VStack key={s} gap="2" align="center">
          <Icon icon={Settings} size={s} />
          <InlineText size="xs" tone="weak">{s}</InlineText>
        </VStack>
      ))}
    </HStack>
  </Wrap>
);

export const Tones = () => (
  <Wrap>
    <HStack gap="4" align="center">
      {["default", "weak", "primary", "danger", "success"].map((t) => (
        <VStack key={t} gap="2" align="center">
          <Icon icon={Bell} tone={t} size="lg" />
          <InlineText size="xs" tone="weak">{t}</InlineText>
        </VStack>
      ))}
    </HStack>
  </Wrap>
);

export const Catalog = () => (
  <Wrap>
    <HStack gap="5" wrap>
      {[
        { icon: Settings, label: "Settings" },
        { icon: Search, label: "Search" },
        { icon: Plus, label: "Add" },
        { icon: Bell, label: "Notifications" },
        { icon: Trash2, label: "Delete" },
        { icon: CheckCircle, label: "Success" },
        { icon: AlertTriangle, label: "Warning" },
      ].map(({ icon, label }) => (
        <VStack key={label} gap="2" align="center">
          <Icon icon={icon} aria-label={label} size="lg" />
          <InlineText size="xs" tone="weak">{label}</InlineText>
        </VStack>
      ))}
    </HStack>
  </Wrap>
);
