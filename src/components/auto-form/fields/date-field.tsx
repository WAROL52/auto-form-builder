import React from "react";
import type { z } from "zod";
import { DateSelector } from "@/components/reui/date-selector";
import {
  FieldError,
  FieldLabel,
  Field as UiField,
  FieldDescription,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";
import { getZodDateMeta } from "../utils";

export const DateField: AutoFormFieldComponent<z.ZodDate> = ({
  field,
  isInvalid,
  label,
  description,
  config,
  colSpanClass,
  schema,
}) => {
  const meta = getZodDateMeta(schema);

  return (
    <UiField
      data-invalid={isInvalid}
      className={cn(colSpanClass, config.className)}
    >
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      <div className="w-full">
        <DateSelector
          value={
            field.state.value
              ? {
                  period: "day",
                  operator: "is",
                  startDate: field.state.value,
                }
              : undefined
          }
          onChange={(v) => {
            const newDate = v?.startDate;
            const currDate = field.state.value;
            
            if (newDate?.getTime() === currDate?.getTime()) {
              return;
            }
            
            if (newDate) {
              field.handleChange(newDate);
            } else if (currDate !== undefined) {
              field.handleChange(undefined as any);
            }
          }}
          allowRange={config.allowRange}
          showTwoMonths={config.showTwoMonths}
          showInput={config.showInput}
          periodTypes={config.periodTypes}
          defaultPeriodType={config.defaultPeriodType}
          defaultFilterType={config.defaultFilterType}
          presetMode={config.presetMode}
          minYear={
            config.minYear ??
            (meta.min ? meta.min.getFullYear() : undefined)
          }
          maxYear={
            config.maxYear ??
            (meta.max ? meta.max.getFullYear() : undefined)
          }
          baseYear={config.baseYear}
          yearRange={config.yearRange}
          i18n={config.i18n}
          dayDateFormat={config.dayDateFormat}
          inputHint={config.inputHint}
        />
      </div>
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </UiField>
  );
};
