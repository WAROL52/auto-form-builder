import React from "react";
import type { z } from "zod";
import { cn } from "@/lib/utils";
import type { AutoFormProps, FieldConfig, FieldUiRegistry } from "./types";
import { getBaseType } from "./utils";
import { defaultFieldUiRegistry } from "./default-fields";

function getColSpanClass(colSpan?: any) {
  if (!colSpan) return "col-span-12";
  const classes = [];
  if (colSpan.xs && colSpan.xs >= 1 && colSpan.xs <= 12)
    classes.push(`col-span-${colSpan.xs}`);
  else classes.push("col-span-12");

  if (colSpan.sm) classes.push(`sm:col-span-${colSpan.sm}`);
  if (colSpan.md) classes.push(`md:col-span-${colSpan.md}`);
  if (colSpan.lg) classes.push(`lg:col-span-${colSpan.lg}`);
  if (colSpan.xl) classes.push(`xl:col-span-${colSpan.xl}`);

  return classes.join(" ");
}

export interface AutoFormFieldProps {
  form: any; // TanStack Form instance
  name: string;
  schema: z.ZodTypeAny;
  config?: FieldConfig;
  allConfig?: any; // To pass down nested configs for arrays/objects
  fieldUi?: FieldUiRegistry; // Optional registry override
}

export function AutoFormField({
  form,
  name,
  schema,
  config = {},
  allConfig = {},
  fieldUi = {},
}: AutoFormFieldProps) {
  const baseType = getBaseType(schema);

  if (config.hidden) {
    return null;
  }

  const label = config.label || name.split(".").pop() || name;
  const description = config.description;
  const colSpanClass = getColSpanClass(config.colSpan);

  // If a custom render function is provided
  if (config.render) {
    return (
      <form.Field
        name={name}
        children={(field: any) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return config.render!({
            name: field.name,
            label,
            description,
            value: field.state.value,
            onChange: field.handleChange,
            onBlur: field.handleBlur,
            isInvalid,
            errors: field.state.meta.errors,
          });
        }}
      />
    );
  }

  const renderFieldUI = (field: any, isInvalid: boolean) => {
    // Merge registries: custom override > default
    const registry: any = { ...defaultFieldUiRegistry, ...fieldUi };
    const typeEntry = registry[baseType];

    if (!typeEntry) {
      console.warn(`No field UI found for base type: ${baseType}`);
      return null;
    }

    // Resolve component: variant override > default
    const Component =
      config.variant && typeEntry.variants?.[config.variant]
        ? typeEntry.variants[config.variant]
        : typeEntry.default;

    if (!Component) {
      console.warn(
        `No component resolved for ${baseType} (variant: ${config.variant})`,
      );
      return null;
    }

    return (
      <Component
        form={form}
        field={field}
        isInvalid={isInvalid}
        name={name}
        label={label}
        description={description}
        colSpanClass={colSpanClass}
        schema={schema}
        config={config as any}
        allConfig={allConfig}
        fieldUi={fieldUi}
      />
    );
  };

  return (
    <form.Field
      name={name}
      children={(field: any) => {
        const isInvalid =
          field.state.meta.isTouched && !field.state.meta.isValid;
        return renderFieldUI(field, isInvalid);
      }}
    />
  );
}
