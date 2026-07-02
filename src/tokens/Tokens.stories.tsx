import type { Meta, StoryObj } from "@storybook/react";
import { typography } from "./typography";
import { iconNames, Icon } from "../icons";

const meta: Meta = { title: "Foundations/Tokens" };
export default meta;
type Story = StoryObj;

const Swatch = ({ label, varName }: { label: string; varName: string }) => (
  <div style={{ width: 120 }}>
    <div
      style={{
        height: 56,
        borderRadius: 8,
        border: "1px solid var(--ui-border-default)",
        background: `var(${varName})`,
      }}
    />
    <div style={{ font: "500 12px/18px var(--ui-font-family)", marginTop: 6 }}>{label}</div>
    <code style={{ fontSize: 10, color: "var(--ui-text-body)" }}>{varName}</code>
  </div>
);

export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {[
        ["Surface default", "--ui-surface-default"],
        ["Surface hover", "--ui-surface-hover"],
        ["Border default", "--ui-border-default"],
        ["Button surface", "--ui-button-surface-default"],
        ["Error surface", "--ui-error-surface-default"],
        ["Accent 500", "--ui-accent-500"],
        ["Blue 300", "--ui-color-blue-300"],
        ["Neutral 1000", "--ui-color-neutral-gray-1000"],
      ].map(([label, v]) => (
        <Swatch key={v} label={label} varName={v} />
      ))}
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {Object.entries(typography).map(([key, t]) => (
        <div key={key} className={t.className}>
          {key} — {t.fontSize}/{t.lineHeight} · weight {t.fontWeight}
        </div>
      ))}
    </div>
  ),
};

export const Icons: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap", color: "var(--ui-text-title)" }}>
      {iconNames.map((n) => (
        <div key={n} style={{ textAlign: "center", width: 88 }}>
          <Icon name={n} size={28} />
          <div style={{ fontSize: 10, marginTop: 6, color: "var(--ui-text-body)" }}>{n}</div>
        </div>
      ))}
    </div>
  ),
};
