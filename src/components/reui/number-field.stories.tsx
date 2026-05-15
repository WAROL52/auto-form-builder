import type { Meta, StoryObj } from "@storybook/react";
import { NumberField } from "./number-field";
import { useState } from "react";

const meta = {
  title: "Components/Reui/NumberField",
  component: NumberField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<number | null>(null);
    return (
      <NumberField value={value} onValueChange={setValue} />
    );
  },
};

export const WithValue: Story = {
  render: () => {
    const [value, setValue] = useState<number | null>(42);
    return (
      <NumberField value={value} onValueChange={setValue} />
    );
  },
};

export const Small: Story = {
  render: () => {
    const [value, setValue] = useState<number | null>(null);
    return (
      <NumberField value={value} onValueChange={setValue} size="sm" />
    );
  },
};

export const Large: Story = {
  render: () => {
    const [value, setValue] = useState<number | null>(null);
    return (
      <NumberField value={value} onValueChange={setValue} size="lg" />
    );
  },
};

export const Disabled: Story = {
  render: () => {
    return (
      <NumberField value={10} onValueChange={() => {}} disabled />
    );
  },
};

export const WithStep: Story = {
  render: () => {
    const [value, setValue] = useState<number | null>(null);
    return (
      <NumberField value={value} onValueChange={setValue} step={5} />
    );
  },
};
