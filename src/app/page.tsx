"use client";

import { CheckIcon } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { AutoForm } from "@/components/auto-form";

// The full schema demonstrating various Zod types
const formSchema = z.object({
  // Identity Step (Strings)
  firstName: z.string().min(2, "First name is too short"),
  lastName: z.string().min(2).max(50),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(5),

  // Details Step (Date, Number, Enum, Boolean)
  birthDate: z.date(),
  age: z.number().min(18, "Must be at least 18").max(100),
  role: z.enum(["admin", "user", "guest"]),
  notifications: z.boolean().default(true),

  // Extra Infos (Array, Object)
  bio: z.string().max(500),
  socials: z
    .array(
      z.object({
        url: z.string().url("Must be a valid URL"),
      }),
    )
    .min(1),
  preferences: z.object({
    theme: z.enum(["light", "dark", "system"]),
    marketing: z.boolean(),
  }),
});

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl py-10 mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">
            AutoForm Redesign
          </h1>
        </div>

        <p className="text-muted-foreground text-sm">
          Demonstrating highly customizable AutoForm with advanced Zod types,
          specific component renderers (PhoneInput, NumberField, DateSelector,
          Collapsible), and the new Stepper mode.
        </p>

        <div className="p-8 border rounded-lg bg-card text-card-foreground shadow-sm">
          <AutoForm
            schema={formSchema}
            onSubmit={(values) => {
              toast.success("Form submitted successfully!");
              console.log("Submitted values:", values);
            }}
            // steps={[
            //   {
            //     title: "Identity",
            //     description: "Basic info",
            //     fields: ["firstName", "lastName", "email", "phone"],
            //     // Advanced validation on Next click
            //     onStepComplete: (values) => {
            //       return (
            //         !!values.firstName && !!values.lastName && !!values.email
            //       );
            //     },
            //   },
            //   {
            //     title: "Details",
            //     description: "Account settings",
            //     fields: ["birthDate", "age", "role", "notifications"],
            //   },
            //   {
            //     title: "Extras",
            //     description: "Additional data",
            //     fields: ["bio", "socials", "preferences"],
            //   },
            // ]}
            // stepperOrientation="horizontal"
            // stepIndicators={{
            //   completed: <CheckIcon className="w-4 h-4" />,
            // }}
            defaultValues={{
              notifications: true,
              preferences: { theme: "system", marketing: false },
            }}
            fieldConfig={{
              firstName: { colSpan: { xs: 12, md: 6 } },
              lastName: { colSpan: { xs: 12, md: 6 } },
              email: { inputType: "email", colSpan: { xs: 12 } },
              phone: {
                inputType: "tel",
                defaultCountry: "MG",
                description: "Enter your phone number with country code",
              },
              birthDate: {
                allowRange: false,
                placeholder: "Pick your birth date",
                colSpan: { xs: 12, md: 6 },
              },
              age: {
                step: 1,
                colSpan: { xs: 12, md: 6 },
              },
              role: {
                description: "Select your role in the system",
              },
              notifications: {
                description: "Receive email updates",
              },
              bio: {
                multiline: true,
                rows: 4,
                description: "Tell us about yourself",
              },
              socials: {
                itemLabel: (i: number) => `Social Link ${i + 1}`,
                addLabel: "Add Social Link",
                // collapsible: true, // Wrap each item in collapsible
              },
              // preferences: {
              //   collapsible: true,
              //   defaultOpen: false,
              //   description: "Your UI preferences",
              // },
            }}
          />
        </div>
      </div>
    </div>
  );
}
