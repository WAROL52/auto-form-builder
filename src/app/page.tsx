"use client";

import { z } from "zod";
import { AutoForm } from "@/components/auto-form";

const formSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(50, "Name must be at most 50 characters."),
  title: z
    .string()
    .min(5, "Bug title must be at least 5 characters.")
    .max(32, "Bug title must be at most 32 characters."),
  priority: z.enum(["low", "medium", "high", "critical"]),
  reproducible: z.boolean().default(false),
  estimatedHours: z.number().min(1).max(100),
});

export default function Home() {
  return (
    <main className="flex flex-col items-center p-24 ">
      <div className="w-full max-w-lg space-y-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Bug Report (AutoForm Demo)
        </h1>

        <AutoForm
          schema={formSchema}
          defaultValues={{
            title: "",
            reproducible: false,
            estimatedHours: 1,
          }}
          onSubmit={(values) => {
            alert("Form submitted: " + JSON.stringify(values, null, 2));
          }}
          fieldConfig={{
            title: {
              label: "Bug Title",
              description: "Provide a concise title for your bug report.",
            },
            priority: {
              label: "Priority Level",
              description: "How urgent is this bug?",
            },
            reproducible: {
              label: "Always Reproducible",
              description: "Does this bug happen every time?",
            },
            estimatedHours: {
              label: "Estimated Fix Hours",
            },
          }}
        />
      </div>
    </main>
  );
}
