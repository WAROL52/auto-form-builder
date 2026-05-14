import React from "react";
import type { z } from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  FieldError,
  FieldLabel,
  Field as UiField,
  FieldDescription,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";
import { unwrapZodType } from "../utils";

export const EnumField: AutoFormFieldComponent<z.ZodEnum<any>> = ({
  field,
  isInvalid,
  label,
  description,
  config,
  colSpanClass,
  schema,
}) => {
  const unwrapped: any = unwrapZodType(schema);
  let options: string[] = [];
  const typeName = unwrapped.type || unwrapped._def?.typeName;
  
  if (typeName === "enum" || typeName === "ZodEnum") {
    options = unwrapped.options || unwrapped._def?.values || [];
  } else if (typeName === "nativeEnum" || typeName === "ZodNativeEnum") {
    const enumObj = unwrapped.enum || unwrapped._def?.values || {};
    options = Object.values(enumObj) as string[];
  }

  if (config.variant === "radio-group") {
    return (
      <UiField
        data-invalid={isInvalid}
        className={cn(colSpanClass, config.className)}
      >
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
        {description && <FieldDescription>{description}</FieldDescription>}
        <RadioGroup
          name={field.name}
          value={field.state.value}
          onValueChange={field.handleChange}
          className="flex flex-col space-y-1"
        >
          {options.map((option) => (
            <div className="flex items-center space-x-2" key={option}>
              <RadioGroupItem
                value={option}
                id={`${field.name}-${option}`}
              />
              <FieldLabel
                htmlFor={`${field.name}-${option}`}
                className="font-normal cursor-pointer p-0"
              >
                {option}
              </FieldLabel>
            </div>
          ))}
        </RadioGroup>
        {isInvalid && <FieldError errors={field.state.meta.errors} />}
      </UiField>
    );
  }

  return (
    <UiField
      data-invalid={isInvalid}
      className={cn(colSpanClass, config.className)}
    >
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      <Select
        name={field.name}
        value={field.state.value}
        onValueChange={field.handleChange}
      >
        <SelectTrigger id={field.name} aria-invalid={isInvalid}>
          <SelectValue
            placeholder={config.placeholder || "Select an option"}
          />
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
};
