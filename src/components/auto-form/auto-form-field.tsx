import * as React from "react";
import { z } from "zod";
import { cn } from "@/lib/utils";

import { getBaseType, unwrapZodType } from "./utils";
import {
  Field as UiField,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SPAN_MAP = {
  xs: [
    "col-span-1",
    "col-span-2",
    "col-span-3",
    "col-span-4",
    "col-span-5",
    "col-span-6",
    "col-span-7",
    "col-span-8",
    "col-span-9",
    "col-span-10",
    "col-span-11",
    "col-span-12",
  ],
  sm: [
    "sm:col-span-1",
    "sm:col-span-2",
    "sm:col-span-3",
    "sm:col-span-4",
    "sm:col-span-5",
    "sm:col-span-6",
    "sm:col-span-7",
    "sm:col-span-8",
    "sm:col-span-9",
    "sm:col-span-10",
    "sm:col-span-11",
    "sm:col-span-12",
  ],
  md: [
    "md:col-span-1",
    "md:col-span-2",
    "md:col-span-3",
    "md:col-span-4",
    "md:col-span-5",
    "md:col-span-6",
    "md:col-span-7",
    "md:col-span-8",
    "md:col-span-9",
    "md:col-span-10",
    "md:col-span-11",
    "md:col-span-12",
  ],
  lg: [
    "lg:col-span-1",
    "lg:col-span-2",
    "lg:col-span-3",
    "lg:col-span-4",
    "lg:col-span-5",
    "lg:col-span-6",
    "lg:col-span-7",
    "lg:col-span-8",
    "lg:col-span-9",
    "lg:col-span-10",
    "lg:col-span-11",
    "lg:col-span-12",
  ],
  xl: [
    "xl:col-span-1",
    "xl:col-span-2",
    "xl:col-span-3",
    "xl:col-span-4",
    "xl:col-span-5",
    "xl:col-span-6",
    "xl:col-span-7",
    "xl:col-span-8",
    "xl:col-span-9",
    "xl:col-span-10",
    "xl:col-span-11",
    "xl:col-span-12",
  ],
};

function getColSpanClass(
  colSpan?: Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", number>>,
) {
  if (!colSpan) return "col-span-12";
  const classes = [];
  if (colSpan.xs && colSpan.xs >= 1 && colSpan.xs <= 12)
    classes.push(SPAN_MAP.xs[colSpan.xs - 1]);
  else classes.push("col-span-12");

  if (colSpan.sm && colSpan.sm >= 1 && colSpan.sm <= 12)
    classes.push(SPAN_MAP.sm[colSpan.sm - 1]);
  if (colSpan.md && colSpan.md >= 1 && colSpan.md <= 12)
    classes.push(SPAN_MAP.md[colSpan.md - 1]);
  if (colSpan.lg && colSpan.lg >= 1 && colSpan.lg <= 12)
    classes.push(SPAN_MAP.lg[colSpan.lg - 1]);
  if (colSpan.xl && colSpan.xl >= 1 && colSpan.xl <= 12)
    classes.push(SPAN_MAP.xl[colSpan.xl - 1]);

  return classes.join(" ");
}

export interface AutoFormFieldProps {
  form: any;
  name: string;
  schema: z.ZodTypeAny;
  label?: string;
  description?: string;
  colSpan?: Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", number>>;
}

export function AutoFormField({
  form,
  name,
  schema,
  label,
  description,
  colSpan,
}: AutoFormFieldProps) {
  const baseType = getBaseType(schema);
  const unwrapped: any = unwrapZodType(schema);

  return (
    <form.Field
      name={name}
      children={(field: any) => {
        const isInvalid =
          field.state.meta.isTouched && !field.state.meta.isValid;

        if (baseType === "boolean") {
          return (
            <UiField
              orientation="horizontal"
              data-invalid={isInvalid}
              className={cn(getColSpanClass(colSpan))}
            >
              <Switch
                id={field.name}
                name={field.name}
                checked={!!field.state.value}
                onCheckedChange={field.handleChange}
                aria-invalid={isInvalid}
              />
              <FieldContent>
                <div className="flex flex-col gap-1">
                  <FieldLabel htmlFor={field.name}>{label || name}</FieldLabel>
                  {description && (
                    <FieldDescription>{description}</FieldDescription>
                  )}
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </div>
              </FieldContent>
            </UiField>
          );
        }

        if (baseType === "enum") {
          let options: string[] = [];
          const typeName = unwrapped.type || unwrapped._def?.typeName;

          if (typeName === "enum" || typeName === "ZodEnum") {
            options = unwrapped.options || unwrapped._def?.values || [];
          } else if (
            typeName === "nativeEnum" ||
            typeName === "ZodNativeEnum"
          ) {
            const enumObj = unwrapped.enum || unwrapped._def?.values || {};
            options = Object.values(enumObj) as string[];
          }

          return (
            <UiField
              data-invalid={isInvalid}
              className={cn(getColSpanClass(colSpan))}
            >
              <FieldLabel htmlFor={field.name}>{label || name}</FieldLabel>
              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}
              <Select
                name={field.name}
                value={field.state.value}
                onValueChange={field.handleChange}
              >
                <SelectTrigger id={field.name} aria-invalid={isInvalid}>
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </UiField>
          );
        }

        if (baseType === "number") {
          return (
            <UiField
              data-invalid={isInvalid}
              className={cn(getColSpanClass(colSpan))}
            >
              <FieldLabel htmlFor={field.name}>{label || name}</FieldLabel>
              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}
              <Input
                id={field.name}
                name={field.name}
                type="number"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                aria-invalid={isInvalid}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </UiField>
          );
        }

        // Default to string/input
        return (
          <UiField
            data-invalid={isInvalid}
            className={cn(getColSpanClass(colSpan))}
          >
            <FieldLabel htmlFor={field.name}>{label || name}</FieldLabel>
            {description && <FieldDescription>{description}</FieldDescription>}
            <Input
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              aria-invalid={isInvalid}
            />
            {isInvalid && <FieldError errors={field.state.meta.errors} />}
          </UiField>
        );
      }}
    />
  );
}
