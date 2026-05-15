import type { Meta, StoryObj } from "@storybook/react";
import { PhoneInput } from "./phone-input";
import { useState } from "react";

const meta = {
  title: "Components/Reui/PhoneInput",
  component: PhoneInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof PhoneInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>();
    return (
      <PhoneInput value={value} onChange={setValue} />
    );
  },
};

export const WithValue: Story = {
  render: () => {
    const [value, setValue] = useState<string>("+1234567890");
    return (
      <PhoneInput value={value} onChange={setValue} />
    );
  },
};

export const Small: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>();
    return (
      <PhoneInput value={value} onChange={setValue} variant="sm" />
    );
  },
};

export const Large: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>();
    return (
      <PhoneInput value={value} onChange={setValue} variant="lg" />
    );
  },
};

export const Disabled: Story = {
  render: () => {
    return (
      <PhoneInput value="+1234567890" onChange={() => {}} disabled />
    );
  },
};

export const WithPlaceholder: Story = {
  render: () => {
    const [value, setValue] = useState<string | undefined>();
    return (
      <PhoneInput value={value} onChange={setValue} placeholder="Enter phone number" />
    );
  },
};
