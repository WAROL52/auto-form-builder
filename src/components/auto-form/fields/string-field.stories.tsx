import type { Meta, StoryObj } from "@storybook/react";
import { StringField } from "./string-field";
import { z } from "zod";

const meta = {
  title: "Components/AutoForm/Fields/StringField",
  component: StringField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof StringField>;

export default meta;
type Story = StoryObj<typeof meta>;

const schema = z.string();

export const Default: Story = {
  args: {
    fieldDescription: "Enter some text",
    fieldValue: "",
    zodSchema: schema,
    isRequired: false,
  },
};

export const Required: Story = {
  args: {
    fieldDescription: "Required field",
    fieldValue: "",
    zodSchema: z.string().min(1),
    isRequired: true,
  },
};

export const WithDefault: Story = {
  args: {
    fieldDescription: "Field with default value",
    fieldValue: "Default text",
    zodSchema: schema,
    isRequired: false,
  },
};

export const WithMinLength: Story = {
  args: {
    fieldDescription: "Minimum 5 characters",
    fieldValue: "",
    zodSchema: z.string().min(5, "Must be at least 5 characters"),
    isRequired: false,
  },
};
