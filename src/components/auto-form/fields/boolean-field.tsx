import React from "react";
import type { z } from "zod";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  Field as UiField,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";

export const BooleanField: AutoFormFieldComponent<z.ZodBoolean> = ({
  field,
  isInvalid,
  label,
  description,
  config,
  colSpanClass,
}) => {
  const isSwitch = config.variant === "switch";

  return (
    <UiField
      orientation="horizontal"
      data-invalid={isInvalid}
      className={cn(colSpanClass, config.className)}
    >
      {isSwitch ? (
        <Switch
          id={field.name}
          name={field.name}
          checked={!!field.state.value}
          onCheckedChange={field.handleChange}
          aria-invalid={isInvalid}
        />
      ) : (
        <Checkbox
          id={field.name}
          name={field.name}
          checked={!!field.state.value}
          onCheckedChange={field.handleChange}
          aria-invalid={isInvalid}
        />
      )}
      <FieldContent>
        <div className="flex flex-col gap-1">
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </div>
      </FieldContent>
    </UiField>
  );
};
