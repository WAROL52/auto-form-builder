import React from "react";
import type { z } from "zod";
import {
  FieldDescription,
  FieldError,
  FieldLabel,
  Field as UiField,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PhoneInput } from "@/components/reui/phone-input";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";
import { getZodStringMeta } from "../utils";

export const StringField: AutoFormFieldComponent<z.ZodString> = ({
  field,
  isInvalid,
  label,
  description,
  config,
  colSpanClass,
  schema,
}) => {
  const meta = getZodStringMeta(schema);
  const strConfig = config as any;

  if (strConfig.multiline) {
    return (
      <UiField
        data-invalid={isInvalid}
        className={cn(colSpanClass, config.className)}
      >
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
        <Textarea
          id={field.name}
          name={field.name}
          value={field.state.value || ""}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          placeholder={config.placeholder}
          rows={strConfig.rows}
          aria-invalid={isInvalid}
        />
        {description && <FieldDescription>{description}</FieldDescription>}
        {isInvalid && <FieldError errors={field.state.meta.errors} />}
      </UiField>
    );
  }

  if (strConfig.inputType === "tel") {
    return (
      <UiField
        data-invalid={isInvalid}
        className={cn(colSpanClass, config.className)}
      >
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
        <PhoneInput
          placeholder={config.placeholder}
          defaultCountry={strConfig.defaultCountry}
          value={field.state.value || ""}
          onChange={field.handleChange}
          disabled={config.hidden}
          aria-invalid={isInvalid}
        />
        {description && <FieldDescription>{description}</FieldDescription>}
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
      <Input
        id={field.name}
        name={field.name}
        type={strConfig.inputType || "text"}
        value={field.state.value || ""}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        placeholder={config.placeholder}
        maxLength={meta.maxLength}
        aria-invalid={isInvalid}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </UiField>
  );
};
