import type { Meta, StoryObj } from "@storybook/react";
import { EnumField } from "./enum-field";
import { z } from "zod";

const meta = {
  title: "Components/AutoForm/Fields/EnumField",
  component: EnumField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof EnumField>;

export default meta;
type Story = StoryObj<typeof meta>;

const schema = z.enum(["option1", "option2", "option3"]);

export const Default: Story = {
  args: {
    fieldDescription: "Select an option",
    fieldValue: undefined,
    zodSchema: schema,
    isRequired: false,
  },
};

export const WithValue: Story = {
  args: {
    fieldDescription: "Select role",
    fieldValue: "admin",
    zodSchema: z.enum(["admin", "user", "guest"]),
    isRequired: false,
  },
};

export const Required: Story = {
  args: {
    fieldDescription: "Role is required",
    fieldValue: undefined,
    zodSchema: z.enum(["admin", "user", "guest"]),
    isRequired: true,
  },
};
