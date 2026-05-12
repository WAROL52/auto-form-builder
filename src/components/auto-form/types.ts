import type { ReactNode } from "react";
import { type ZodObject, ZodTypeAny, type z } from "zod";
import type {
  DateSelectorFilterType,
  DateSelectorI18nConfig,
  DateSelectorPeriodType,
} from "@/components/reui/date-selector";
import type { StepIndicators } from "@/components/reui/stepper";

export type CustomFieldProps = {
  name: string;
  label?: string;
  description?: string;
  value: any;
  onChange: (value: any) => void;
  onBlur: () => void;
  isInvalid: boolean;
  errors?: Array<{ message?: string } | undefined>;
};

export type ColSpanNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type BaseFieldConfig = {
  label?: string;
  description?: string;
  colSpan?: Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", ColSpanNumber>>;
  className?: string;
  hidden?: boolean;
  render?: (props: CustomFieldProps) => ReactNode;
};

// ── String Field Options ──
type TextInputOptions = {
  inputType?: "text" | "email" | "url" | "search";
  placeholder?: string;
};

type PasswordInputOptions = {
  inputType: "password";
  placeholder?: string;
  showToggle?: boolean;
};

type TelInputOptions = {
  inputType: "tel";
  defaultCountry?: any; // From react-phone-number-input Country type
  placeholder?: string;
};

type TextareaOptions = {
  multiline: true;
  rows?: number;
  placeholder?: string;
  inputType?: never;
};

export type StringFieldOptions =
  | TextInputOptions
  | PasswordInputOptions
  | TelInputOptions
  | TextareaOptions;

// ── Number Field Options ──
export type NumberFieldOptions = {
  step?: number;
  placeholder?: string;
};

// ── Boolean Field Options ──
export type BooleanFieldOptions = {
  variant?: "switch" | "checkbox";
};

// ── Enum Field Options ──
export type EnumFieldOptions = {
  variant?: "select" | "radio-group" | "combobox";
  placeholder?: string;
};

// ── Array Field Options ──
export type ArrayFieldOptions = {
  addLabel?: string;
  removeLabel?: string;
  minItems?: number;
  maxItems?: number;
  itemLabel?: (index: number) => string;
  collapsible?: boolean;
  defaultOpen?: boolean;
};

// ── Object Field Options ──
export type ObjectFieldOptions = {
  collapsible?: boolean;
  defaultOpen?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
};

// ── Date Field Options ──
export type DateFieldOptions = {
  allowRange?: boolean;
  showTwoMonths?: boolean;
  showInput?: boolean;
  dayDateFormat?: string;
  periodTypes?: DateSelectorPeriodType[];
  defaultPeriodType?: DateSelectorPeriodType;
  defaultFilterType?: DateSelectorFilterType;
  presetMode?: DateSelectorFilterType;
  minYear?: number;
  maxYear?: number;
  baseYear?: number;
  yearRange?: number;
  i18n?: Partial<DateSelectorI18nConfig>;
  placeholder?: string;
  inputHint?: string;
};

// We create an intersection of base config and specific options.
// In practice, since we map over `keyof z.infer<T>`, typescript cannot easily narrow
// the exact field type inside fieldConfig={...}.
// To allow the discriminated union to work optimally, we combine everything optionally,
// OR we rely on users casting, OR we leave them as loose combinations.
// For simplicity and maximum UX, we provide an interface that merges them all, but string options use discriminated types if possible.
// Because it's hard to strongly bind ZodTypeAny -> corresponding config type at the object level without complex type mapping,
// we will merge all options into the FieldConfig.

export type FieldConfig = BaseFieldConfig &
  Partial<
    // Merge all specific options types here for the public API
    StringFieldOptions &
      NumberFieldOptions &
      BooleanFieldOptions &
      EnumFieldOptions &
      ArrayFieldOptions &
      ObjectFieldOptions &
      DateFieldOptions
  >;

// ── Stepper Mode ──
export type AutoFormStep<T extends ZodObject<any>> = {
  title: string;
  description?: string;
  fields: (keyof z.infer<T>)[];
  onStepComplete?: (values: Partial<z.infer<T>>) => boolean | Promise<boolean>;
};

// ── AutoForm Props ──
export type AutoFormProps<T extends ZodObject<any>> = {
  schema: T;
  onSubmit: (values: z.infer<T>) => void | Promise<void>;
  defaultValues?: Partial<z.infer<T>>;
  fieldConfig?: { [K in keyof z.infer<T>]?: FieldConfig };
  submitLabel?: string | ReactNode;
  submitClassName?: string;
  formClassName?: string;
  children?: ReactNode;
  hideSubmit?: boolean;

  // Stepper props
  steps?: AutoFormStep<T>[];
  stepperOrientation?: "horizontal" | "vertical";
  stepperClassName?: string;
  nextLabel?: string | ReactNode;
  prevLabel?: string | ReactNode;
  stepIndicators?: StepIndicators;
  onStepChange?: (step: number) => void;
};
