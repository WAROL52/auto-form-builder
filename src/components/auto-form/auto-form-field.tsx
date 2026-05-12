import { PlusIcon, Trash2Icon } from "lucide-react";
import React from "react";
import type { z } from "zod";
import { DateSelector } from "@/components/reui/date-selector";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/components/reui/number-field";
import { PhoneInput } from "@/components/reui/phone-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Field as UiField,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { AutoFormProps, FieldConfig } from "./types";
import {
  getBaseType,
  getZodArrayMeta,
  getZodDateMeta,
  getZodNumberMeta,
  getZodStringMeta,
  unwrapZodType,
} from "./utils";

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
}

export function AutoFormField({
  form,
  name,
  schema,
  config = {},
  allConfig = {},
}: AutoFormFieldProps) {
  const baseType = getBaseType(schema);
  const unwrapped: any = unwrapZodType(schema);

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
    // 1. Boolean
    if (baseType === "boolean") {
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
              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </div>
          </FieldContent>
        </UiField>
      );
    }

    // 2. Enum
    if (baseType === "enum") {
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

      // Default: Select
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
    }

    // 3. Number
    if (baseType === "number") {
      const meta = getZodNumberMeta(schema);
      return (
        <UiField
          data-invalid={isInvalid}
          className={cn(colSpanClass, config.className)}
        >
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}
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
            <NumberFieldScrubArea label={label} />
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput placeholder={config.placeholder} />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </UiField>
      );
    }

    // 4. Date
    if (baseType === "date") {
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
                // Convert DateSelectorValue back to Date for zod
                const newDate = v?.startDate;
                const currDate = field.state.value;
                
                // Prevent infinite update loops by short-circuiting if unchanged
                if (newDate?.getTime() === currDate?.getTime()) {
                  return;
                }
                
                if (newDate) {
                  field.handleChange(newDate);
                } else if (currDate !== undefined) {
                  field.handleChange(undefined);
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
    }

    // 5. String (Input, Textarea, Phone)
    if (baseType === "string") {
      const meta = getZodStringMeta(schema);
      const strConfig = config as any;

      if (strConfig.multiline) {
        return (
          <UiField
            data-invalid={isInvalid}
            className={cn(colSpanClass, config.className)}
          >
            <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
            {description && <FieldDescription>{description}</FieldDescription>}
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
            {description && <FieldDescription>{description}</FieldDescription>}
            <PhoneInput
              placeholder={config.placeholder}
              defaultCountry={strConfig.defaultCountry}
              value={field.state.value || ""}
              onChange={field.handleChange}
              disabled={config.hidden} // Or any other state
              aria-invalid={isInvalid}
            />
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
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </UiField>
      );
    }

    // 6. Object
    if (baseType === "object") {
      const childFields = Object.entries(unwrapped.shape || {});
      const isCollapsible = config.collapsible !== false; // default true

      const content = (
        <div className="grid grid-cols-12 gap-5 mt-4">
          {childFields.map(([childName, childSchema]) => {
            const fullChildName = `${name}.${childName}`;
            const childConfig = allConfig[name]?.[childName] || {};
            return (
              <AutoFormField
                key={fullChildName}
                form={form}
                name={fullChildName}
                schema={childSchema as any}
                config={childConfig}
                allConfig={allConfig[name] || {}}
              />
            );
          })}
        </div>
      );

      return (
        <div className={cn(colSpanClass, config.className, "my-2")}>
          {isCollapsible ? (
            <Collapsible defaultOpen={config.defaultOpen !== false}>
              <CollapsibleTrigger
                className={cn(
                  "flex w-full items-center justify-between font-semibold p-2 bg-muted/30 rounded-md",
                  config.triggerClassName,
                )}
              >
                <div className="flex flex-col text-left">
                  <span>{label}</span>
                  {description && (
                    <span className="text-sm font-normal text-muted-foreground">
                      {description}
                    </span>
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className={config.contentClassName}>
                <div className="p-2 border-l-2 ml-2 border-border/50">
                  {content}
                </div>
              </CollapsibleContent>
            </Collapsible>
          ) : (
            <div className="border p-4 rounded-md shadow-sm">
              <div className="mb-4">
                <h4 className="font-semibold">{label}</h4>
                {description && (
                  <p className="text-sm text-muted-foreground">{description}</p>
                )}
              </div>
              {content}
            </div>
          )}
        </div>
      );
    }

    // 7. Array
    if (baseType === "array") {
      const meta = getZodArrayMeta(schema);
      const isCollapsible = config.collapsible !== false;

      return (
        <div className={cn(colSpanClass, config.className, "my-2")}>
          <div className="mb-2 flex items-center justify-between">
            <div>
              <FieldLabel>{label}</FieldLabel>
              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}
            </div>
          </div>
          <form.Field
            name={name}
            mode="array"
            children={(arrayField: any) => {
              const items = arrayField.state.value || [];
              const canAdd = !config.maxItems || items.length < config.maxItems;

              return (
                <div className="space-y-4">
                  {items.map((_: any, i: number) => {
                    const itemName = `${name}[${i}]`;
                    const itemLabel = config.itemLabel
                      ? config.itemLabel(i)
                      : `Item ${i + 1}`;
                    const childConfig = {
                      ...allConfig[name],
                      label: itemLabel,
                    };

                    const itemContent = (
                      <div className="relative">
                        <div className="pr-10">
                          <AutoFormField
                            form={form}
                            name={itemName}
                            schema={meta.itemSchema as any}
                            config={childConfig}
                            allConfig={allConfig[name] || {}}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute top-0 right-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => arrayField.removeValue(i)}
                          title={config.removeLabel || "Remove"}
                        >
                          <Trash2Icon className="w-4 h-4" />
                        </Button>
                      </div>
                    );

                    return (
                      <div
                        key={i}
                        className="border p-4 rounded-md relative bg-background/50"
                      >
                        {isCollapsible ? (
                          <Collapsible
                            defaultOpen={config.defaultOpen !== false}
                          >
                            <CollapsibleTrigger className="font-medium text-sm flex items-center mb-2">
                              {itemLabel}
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              {itemContent}
                            </CollapsibleContent>
                          </Collapsible>
                        ) : (
                          itemContent
                        )}
                      </div>
                    );
                  })}

                  {canAdd && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => arrayField.pushValue(undefined)}
                      className="mt-2"
                    >
                      <PlusIcon className="w-4 h-4 mr-2" />
                      {config.addLabel || "Add Item"}
                    </Button>
                  )}
                  {isInvalid && (
                    <FieldError errors={arrayField.state.meta.errors} />
                  )}
                </div>
              );
            }}
          />
        </div>
      );
    }

    return null;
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
