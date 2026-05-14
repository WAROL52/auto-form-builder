import React from "react";
import type { z } from "zod";
import {
  FieldDescription,
  FieldError,
  FieldLabel,
  Field as UiField,
} from "@/components/ui/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/components/reui/number-field";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";
import { getZodNumberMeta } from "../utils";

export const NumberInputUi: AutoFormFieldComponent<z.ZodNumber> = ({
  field,
  isInvalid,
  label,
  description,
  config,
  colSpanClass,
  schema,
}) => {
  const meta = getZodNumberMeta(schema);
  return (
    <UiField
      data-invalid={isInvalid}
      className={cn(colSpanClass, config.className)}
    >
      {/* <FieldLabel htmlFor={field.name}>{label}</FieldLabel> */}
      <NumberField
        id={field.name}
        name={field.name}
        value={field.state.value ?? undefined}
        onValueChange={(val) => field.handleChange(val)}
        min={meta.min}
        max={meta.max}
        step={config.step ?? meta.step}
        allowWheelScrub
      >
        <NumberFieldScrubArea label={label || ""} />
        <NumberFieldGroup>
          <NumberFieldInput
            placeholder={config.placeholder}
            className="text-left"
          />
          <NumberFieldDecrement className="rounded-none!" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </UiField>
  );
};
