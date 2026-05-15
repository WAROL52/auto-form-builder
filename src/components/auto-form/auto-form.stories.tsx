import type { Meta, StoryObj } from "@storybook/react";
import { AutoForm } from "./auto-form";
import { z } from "zod";

const meta = {
  title: "Components/AutoForm/AutoForm",
  component: AutoForm,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof AutoForm>;

export default meta;
type Story = StoryObj<typeof meta>;

const simpleSchema = z.object({
  name: z.string().describe("Your name"),
  email: z.string().email().describe("Your email"),
  age: z.number().min(0).max(120).describe("Your age"),
});

export const Default: Story = {
  args: {
    schema: simpleSchema,
    onSubmit: (data) => console.log("Form submitted:", data),
  },
};

export const WithDescription: Story = {
  args: {
    schema: z.object({
      username: z.string().min(3).describe("Username (min 3 characters)"),
      password: z.string().min(8).describe("Password (min 8 characters)"),
      rememberMe: z.boolean().describe("Remember me on this device"),
    }),
    onSubmit: (data) => console.log("Form submitted:", data),
  },
};

const complexSchema = z.object({
  firstName: z.string().describe("First Name"),
  lastName: z.string().describe("Last Name"),
  email: z.string().email().describe("Email Address"),
  role: z.enum(["admin", "user", "guest"]).describe("Role"),
  active: z.boolean().describe("Active Status"),
});

export const Complex: Story = {
  args: {
    schema: complexSchema,
    onSubmit: (data) => console.log("Form submitted:", data),
  },
};
