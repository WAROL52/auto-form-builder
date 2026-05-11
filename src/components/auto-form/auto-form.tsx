import * as React from "react";
import * as z from "zod";
import { useForm } from "@tanstack/react-form";

import { unwrapZodType } from "./utils";
import { AutoFormField } from "./auto-form-field";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

interface AutoFormProps<T extends z.ZodTypeAny> {
  schema: T;
  onSubmit: (values: z.infer<T>) => void;
  defaultValues?: Partial<z.infer<T>>;
  submitLabel?: string;
  fieldConfig?: Record<
    string,
    {
      label?: string;
      description?: string;
      colSpan?: Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", number>>;
    }
  >;
}

export function AutoForm<T extends z.ZodTypeAny>({
  schema,
  onSubmit,
  defaultValues,
  submitLabel = "Submit",
  fieldConfig = {},
}: AutoFormProps<T>) {
  const form = useForm({
    defaultValues: defaultValues as any,
    validators: {
      onChange: schema,
    },
    onSubmit: async ({ value }) => {
      onSubmit(value as z.infer<T>);
    },
  });

  const unwrappedSchema: any = unwrapZodType(schema);
  let fields: [string, z.ZodTypeAny][] = [];

  const typeName = unwrappedSchema?.type || unwrappedSchema?._def?.typeName;
  if (typeName === "object" || typeName === "ZodObject") {
    fields = Object.entries(unwrappedSchema.shape || {});
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="space-y-6"
    >
      <FieldGroup className="grid grid-cols-12 gap-6 items-start">
        {fields.map(([name, fieldSchema]) => (
          <AutoFormField
            key={name}
            form={form}
            name={name}
            schema={fieldSchema}
            label={fieldConfig[name]?.label}
            description={fieldConfig[name]?.description}
            colSpan={fieldConfig[name]?.colSpan}
          />
        ))}
      </FieldGroup>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
