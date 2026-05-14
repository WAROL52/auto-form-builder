import type { ReactNode } from "react";
import { type ZodTypeAny, type z } from "zod";
import type { FormApi, FieldApi } from "@tanstack/react-form";
import type {
  DateSelectorFilterType,
  DateSelectorI18nConfig,
  DateSelectorPeriodType,
} from "@/components/reui/date-selector";
import type { StepIndicators } from "@/components/reui/stepper";
import { ZodBaseType } from "./utils";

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

export type ZodShape = {
  readonly [x: string]:
    | z.ZodString
    | z.ZodNumber
    | z.ZodBoolean
    | z.ZodEnum<any>
    | z.ZodArray<any>
    | z.ZodObject<any>
    | z.ZodDate
    | z.ZodDefault<any>
    | z.ZodOptional<any>
    | z.ZodNullable<any>;
};

export type ZodObject<T extends ZodShape> = z.ZodObject<T>;

export type FieldConfig = BaseFieldConfig &
  Partial<
    StringFieldOptions &
      NumberFieldOptions &
      BooleanFieldOptions &
      EnumFieldOptions &
      ArrayFieldOptions &
      ObjectFieldOptions &
      DateFieldOptions
  >;

export type SpecificFieldConfig<T extends ZodTypeAny> = BaseFieldConfig &
  (T extends z.ZodDate
    ? DateFieldOptions
    : T extends z.ZodString
      ? StringFieldOptions
      : T extends z.ZodNumber
        ? NumberFieldOptions
        : T extends z.ZodBoolean
          ? BooleanFieldOptions
          : T extends z.ZodEnum<any>
            ? EnumFieldOptions
            : T extends z.ZodArray<any>
              ? ArrayFieldOptions
              : T extends z.ZodObject<any>
                ? ObjectFieldOptions
                : {});

export type FieldType<T extends ZodTypeAny> = T["_def"] extends { typeName: infer N } ? N : any;

export type FieldConfigs<Shape extends ZodShape, T extends ZodObject<Shape>> = {
  [K in keyof Shape]: BaseFieldConfig & {
    option?: SpecificFieldConfig<Shape[K]>;
  };
};

// ── Stepper Mode ──
export type AutoFormStep<Shape extends ZodShape, T extends ZodObject<Shape>> = {
  title: string;
  description?: string;
  fields: (keyof Shape)[];
  onStepComplete?: (values: Partial<z.infer<T>>) => boolean | Promise<boolean>;
};

// ── AutoForm Props ──
export type AutoFormProps<
  Shape extends ZodShape,
  T extends ZodObject<Shape>,
> = {
  schema: T;
  onSubmit: (values: z.infer<T>) => void | Promise<void>;
  defaultValues?: Partial<z.infer<T>>;
  fieldConfig?: FieldConfigs<Shape, T>;
  submitLabel?: string | ReactNode;
  submitClassName?: string;
  formClassName?: string;
  children?: ReactNode;
  hideSubmit?: boolean;
  fieldUi?: FieldUiRegistry;

  // Stepper props
  steps?: AutoFormStep<Shape, T>[];
  stepperOrientation?: "horizontal" | "vertical";
  stepperClassName?: string;
  nextLabel?: string | ReactNode;
  prevLabel?: string | ReactNode;
  stepIndicators?: StepIndicators;
  onStepChange?: (step: number) => void;
};

//

// ── Field UI Registry Types ──

export type AutoFormFieldComponentProps<T extends ZodTypeAny = ZodTypeAny> = {
  form: FormApi<any, any, any, any, any, any, any, any, any, any, any, any>; 
  field: FieldApi<any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, any, z.infer<T>>; 
  isInvalid: boolean;
  name: string;
  label: string;
  description?: string;
  colSpanClass: string;
  schema: T;
  config: SpecificFieldConfig<T>; 
  allConfig: Record<string, Partial<FieldConfig>>;
  fieldUi?: FieldUiRegistry; // Pour le passer récursivement
};

export type AutoFormFieldComponent<T extends ZodTypeAny> = React.ComponentType<AutoFormFieldComponentProps<T>>;

export type FieldUiRegistry = {
  string?: {
    default: AutoFormFieldComponent<z.ZodString>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodString>>;
  };
  number?: {
    default: AutoFormFieldComponent<z.ZodNumber>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodNumber>>;
  };
  boolean?: {
    default: AutoFormFieldComponent<z.ZodBoolean>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodBoolean>>;
  };
  date?: {
    default: AutoFormFieldComponent<z.ZodDate>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodDate>>;
  };
  enum?: {
    default: AutoFormFieldComponent<z.ZodEnum<any>>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodEnum<any>>>;
  };
  object?: {
    default: AutoFormFieldComponent<z.ZodObject<any>>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodObject<any>>>;
  };
  array?: {
    default: AutoFormFieldComponent<z.ZodArray<any>>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodArray<any>>>;
  };
  unknown?: {
    default: AutoFormFieldComponent<z.ZodTypeAny>;
    variants?: Record<string, AutoFormFieldComponent<z.ZodTypeAny>>;
  };
};
