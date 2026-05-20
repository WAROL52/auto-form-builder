import { useEffect, useState } from "react";
import { CalendarIcon } from "lucide-react";
import type { z } from "zod";
import { Calendar } from "@/components/ui/calendar";
import {
  FieldDescription,
  FieldError,
  FieldLabel,
  Field as UiField,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";
import { getZodDateMeta } from "../utils";

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }

  return !Number.isNaN(date.getTime());
}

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
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(field.state.value);
  const [month, setMonth] = useState<Date | undefined>(field.state.value);
  const [value, setValue] = useState(formatDate(field.state.value));

  useEffect(() => {
    setDate(field.state.value);
    setMonth(field.state.value);
    setValue(formatDate(field.state.value));
  }, [field.state.value]);

  const placeholder = config.placeholder ?? "June 01, 2025";

  return (
    <UiField
      data-invalid={isInvalid}
      className={cn(colSpanClass, config.className)}
    >
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      <Popover open={open} onOpenChange={setOpen}>
        <InputGroup className="w-full">
          <InputGroupInput
            id={field.name}
            aria-invalid={isInvalid}
            value={value}
            placeholder={placeholder}
            onChange={(event) => {
              const nextValue = event.target.value;
              const nextDate = new Date(nextValue);

              setValue(nextValue);

              if (nextValue.trim() === "") {
                setDate(undefined);
                setMonth(undefined);
                field.handleChange(undefined as any);
                return;
              }

              if (isValidDate(nextDate)) {
                setDate(nextDate);
                setMonth(nextDate);
                field.handleChange(nextDate);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setOpen(true);
              }
            }}
          />
          <InputGroupAddon align="inline-end">
            <PopoverTrigger
              render={
                <InputGroupButton
                  id="date-picker"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Select date"
                >
                  <CalendarIcon />
                  <span className="sr-only">Select date</span>
                </InputGroupButton>
              }
            >
            </PopoverTrigger>
          </InputGroupAddon>
        </InputGroup>
        <PopoverContent
          className="w-auto overflow-hidden p-0"
          align="end"
          alignOffset={-8}
          sideOffset={10}
        >
          <Calendar
            mode="single"
            selected={date}
            month={month}
            onMonthChange={setMonth}
            onSelect={(nextDate) => {
              setDate(nextDate);
              setMonth(nextDate);
              setValue(formatDate(nextDate));
              field.handleChange(nextDate as any);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </UiField>
  );
};
