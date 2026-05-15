import type { Meta, StoryObj } from "@storybook/react";
import { BooleanField } from "./boolean-field";
import { z } from "zod";

const meta = {
  title: "Components/AutoForm/Fields/BooleanField",
  component: BooleanField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof BooleanField>;

export default meta;
type Story = StoryObj<typeof meta>;

const schema = z.boolean();

export const Default: Story = {
  args: {
    fieldDescription: "Check this box",
    fieldValue: false,
    zodSchema: schema,
    isRequired: false,
  },
};

export const Checked: Story = {
  args: {
    fieldDescription: "Already checked",
    fieldValue: true,
    zodSchema: schema,
    isRequired: false,
  },
};

export const Required: Story = {
  args: {
    fieldDescription: "You must agree",
    fieldValue: false,
    zodSchema: z.boolean().refine((v) => v, "Must be checked"),
    isRequired: true,
  },
};
