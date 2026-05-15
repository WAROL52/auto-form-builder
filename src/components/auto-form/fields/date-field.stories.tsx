import type { Meta, StoryObj } from "@storybook/react";
import { DateField } from "./date-field";
import { z } from "zod";

const meta = {
  title: "Components/AutoForm/Fields/DateField",
  component: DateField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

const schema = z.date();

export const Default: Story = {
  args: {
    fieldDescription: "Select a date",
    fieldValue: undefined,
    zodSchema: schema,
    isRequired: false,
  },
};

export const WithDate: Story = {
  args: {
    fieldDescription: "Current date selected",
    fieldValue: new Date(),
    zodSchema: schema,
    isRequired: false,
  },
};

export const Required: Story = {
  args: {
    fieldDescription: "Date is required",
    fieldValue: undefined,
    zodSchema: schema,
    isRequired: true,
  },
};
