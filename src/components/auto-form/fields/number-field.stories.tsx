import type { Meta, StoryObj } from "@storybook/react";
import { NumberField } from "./number-field";
import { z } from "zod";

const meta = {
  title: "Components/AutoForm/Fields/NumberField",
  component: NumberField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

const schema = z.number();

export const Default: Story = {
  args: {
    fieldDescription: "Enter a number",
    fieldValue: undefined,
    zodSchema: schema,
    isRequired: false,
  },
};

export const WithValue: Story = {
  args: {
    fieldDescription: "Current value",
    fieldValue: 42,
    zodSchema: schema,
    isRequired: false,
  },
};

export const WithMin: Story = {
  args: {
    fieldDescription: "Must be >= 0",
    fieldValue: undefined,
    zodSchema: z.number().min(0),
    isRequired: false,
  },
};

export const WithMinMax: Story = {
  args: {
    fieldDescription: "Between 1-100",
    fieldValue: 50,
    zodSchema: z.number().min(1).max(100),
    isRequired: false,
  },
};
