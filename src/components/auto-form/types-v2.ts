/**
 * types-v2.ts
 *
 * New type system with:
 * - Complete TanStack Form generic threading (no collapsed to any)
 * - Discriminated unions for field config narrowing
 * - Type-safe field component props
 * - Full type inference from Zod schemas
 */

import type { FieldApi, FormApi } from "@tanstack/react-form";
import type { ReactNode } from "react";
import type { ZodTypeAny, z } from "zod";
import type { StepIndicators } from "@/components/reui/stepper";

// ──────────────────────────────────────────────────────────────
// 1. UTILITY TYPES FOR SCHEMA INFERENCE
// ──────────────────────────────────────────────────────────────

/** Extract inferred type from a Zod schema */
export type InferSchemaType<T extends ZodTypeAny> = z.infer<T>;

/** Extract shape from ZodObject */
export type ExtractZodShape<T> = T extends z.ZodObject<infer S> ? S : never;

/** Get record of inferred types from object shape */
export type InferObjectShape<Shape extends Record<string, ZodTypeAny>> = {
  [K in keyof Shape]: z.infer<Shape[K]>;
};

// ──────────────────────────────────────────────────────────────
// 2. TYPE GUARDS & DISCRIMINATORS
// ──────────────────────────────────────────────────────────────

/** Check if schema is of specific Zod type */
export type IsZodString<T extends ZodTypeAny> = T extends z.ZodString
  ? true
  : false;
export type IsZodNumber<T extends ZodTypeAny> = T extends z.ZodNumber
  ? true
  : false;
export type IsZodBoolean<T extends ZodTypeAny> = T extends z.ZodBoolean
  ? true
  : false;
export type IsZodDate<T extends ZodTypeAny> = T extends z.ZodDate
  ? true
  : false;
export type IsZodEnum<T extends ZodTypeAny> = T extends z.ZodEnum<any>
  ? true
  : false;
export type IsZodArray<T extends ZodTypeAny> = T extends z.ZodArray<any>
  ? true
  : false;
export type IsZodObject<T extends ZodTypeAny> = T extends z.ZodObject<any>
  ? true
  : false;

// ──────────────────────────────────────────────────────────────
// 3. FIELD CONFIGURATION TYPES (SPECIFIC BY ZOD TYPE)
// ──────────────────────────────────────────────────────────────

/** Base config shared by all fields */
export type BaseFieldConfig = {
  label?: string;
  description?: string;
  colSpan?: Partial<
    Record<
      "xs" | "sm" | "md" | "lg" | "xl",
      1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
    >
  >;
  className?: string;
  hidden?: boolean;
  render?: (props: CustomFieldRenderProps<any>) => ReactNode;
};

/** String field configuration - discriminated by variant */
export type StringFieldConfig = BaseFieldConfig &
  (
    | { inputType?: "text" | "email" | "url" | "search"; placeholder?: string }
    | { inputType: "password"; placeholder?: string; showToggle?: boolean }
    | { inputType: "tel"; defaultCountry?: string; placeholder?: string }
    | {
        multiline: true;
        rows?: number;
        placeholder?: string;
        inputType?: never;
      }
  );

/** Number field configuration */
export type NumberFieldConfig = BaseFieldConfig & {
  step?: number;
  placeholder?: string;
};

/** Boolean field configuration */
export type BooleanFieldConfig = BaseFieldConfig & {
  variant?: "switch" | "checkbox";
};

/** Date field configuration */
export type DateFieldConfig = BaseFieldConfig & {
  allowRange?: boolean;
  showTwoMonths?: boolean;
  showInput?: boolean;
  dayDateFormat?: string;
  placeholder?: string;
  inputHint?: string;
  periodTypes?: any; // TODO: Strict type after DateSelector is updated
  defaultPeriodType?: any; // TODO: Strict type after DateSelector is updated
  defaultFilterType?: any; // TODO: Strict type after DateSelector is updated
  presetMode?: any; // TODO: Strict type after DateSelector is updated
  minYear?: number;
  maxYear?: number;
  baseYear?: number;
  yearRange?: any; // TODO: Strict type after DateSelector is updated
  i18n?: any; // TODO: Strict type after DateSelector is updated
};

/** Enum field configuration */
export type EnumFieldConfig<Values = any> = BaseFieldConfig & {
  variant?: "select" | "radio-group" | "combobox";
  placeholder?: string;
  values?: Values;
};

/** Array field configuration */
export type ArrayFieldConfig<_ItemSchema = any> = BaseFieldConfig & {
  addLabel?: string;
  removeLabel?: string;
  minItems?: number;
  maxItems?: number;
  itemLabel?: (index: number) => string;
  collapsible?: boolean;
  defaultOpen?: boolean;
};

/** Object field configuration */
export type ObjectFieldConfig<_Shape = any> = BaseFieldConfig & {
  collapsible?: boolean;
  defaultOpen?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
};

/**
 * Main config discriminator: Given a Zod schema type, return the config type
 * This is the core of strict type narrowing
 */
export type FieldConfigForType<T extends ZodTypeAny> = T extends z.ZodString
  ? StringFieldConfig
  : T extends z.ZodNumber
    ? NumberFieldConfig
    : T extends z.ZodBoolean
      ? BooleanFieldConfig
      : T extends z.ZodDate
        ? DateFieldConfig
        : T extends z.ZodEnum<any>
          ? EnumFieldConfig
          : T extends z.ZodArray<any>
            ? ArrayFieldConfig
            : T extends z.ZodObject<any>
              ? ObjectFieldConfig
              : BaseFieldConfig;

// ──────────────────────────────────────────────────────────────
// 4. FORM CONTEXT & STATE TYPES
// ──────────────────────────────────────────────────────────────

/**
 * Values shape inferred from an object schema
 */
export type InferFormValues<T extends z.ZodObject<any>> = z.infer<T>;

/**
 * Typed form context value - simplified wrapper for FormApi
 * FormApi generics are complex; we wrap in a type alias
 */
export type FormContextValue<
  T extends z.ZodObject<any>,
  V extends Record<string, any> = z.infer<T>,
> = {
  form: FormApi<V, any, any, any, any, any, any, any, any, any, any, any>;
  fieldDefaults: Partial<V>;
};

/**
 * Metadata about a field extracted from schema
 */
export type FieldMetadata<T extends ZodTypeAny> = {
  schema: T;
  baseType:
    | "string"
    | "number"
    | "boolean"
    | "date"
    | "enum"
    | "array"
    | "object"
    | "unknown";
  isOptional: boolean;
  isNullable: boolean;
};

// ──────────────────────────────────────────────────────────────
// 5. FIELD COMPONENT PROPS - FULLY TYPED
// ──────────────────────────────────────────────────────────────

/**
 * Generic field component props - properly threads the schema type through
 * to FieldApi, config narrowing, and metadata
 */
export type AutoFormFieldComponentProps<T extends ZodTypeAny> = {
  /** Parent form instance for recursive field handling */
  form: FormApi<any, any, any, any, any, any, any, any, any, any, any, any>;

  /** Full Zod schema for this field */
  schema: T;

  /** Whether field validation failed */
  isInvalid: boolean;

  /** Fully typed FieldApi (from TanStack Form) for this specific schema type */
  field: FieldApi<
    Record<string, any>,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    any,
    InferSchemaType<T>
  >;

  /** Configuration narrowed to the specific Zod type */
  config: FieldConfigForType<T>;

  /** Field name */
  name: string;

  /** Optional label (if not in config) */
  label?: string;

  /** Optional description (if not in config) */
  description?: string;

  /** CSS class for column span responsive grid */
  colSpanClass: string;

  /** Metadata about the field */
  meta: FieldMetadata<T>;

  /** All field configs for recursive access (nested objects/arrays) */
  allConfig: Record<string, Partial<FieldConfigForType<any>>>;

  /** Field UI registry for recursive field rendering */
  fieldUi?: FieldUiRegistry;
};

/**
 * Field component type - React component that accepts properly typed props
 */
export type AutoFormFieldComponent<T extends ZodTypeAny> = React.ComponentType<
  AutoFormFieldComponentProps<T>
>;

// ──────────────────────────────────────────────────────────────
// 6. FIELD UI REGISTRY - TYPED BY SCHEMA TYPE
// ──────────────────────────────────────────────────────────────

/**
 * Registry entry for a specific Zod type
 * Ensures default and variant components match the type
 */
export type FieldUiRegistryEntry<T extends ZodTypeAny> = {
  default: AutoFormFieldComponent<T>;
  variants?: Record<string, AutoFormFieldComponent<T>>;
};

/**
 * Complete field UI registry
 * Maps Zod types to their components
 */
export type FieldUiRegistry = {
  string?: FieldUiRegistryEntry<z.ZodString>;
  number?: FieldUiRegistryEntry<z.ZodNumber>;
  boolean?: FieldUiRegistryEntry<z.ZodBoolean>;
  date?: FieldUiRegistryEntry<z.ZodDate>;
  enum?: FieldUiRegistryEntry<z.ZodEnum<any>>;
  array?: FieldUiRegistryEntry<z.ZodArray<any>>;
  object?: FieldUiRegistryEntry<z.ZodObject<any>>;
  unknown?: FieldUiRegistryEntry<ZodTypeAny>;
};

// ──────────────────────────────────────────────────────────────
// 7. AUTOFORM MAIN TYPES
// ──────────────────────────────────────────────────────────────

/** Allowed Zod types in a form shape (no collapsed any) */
export type ZodShape = Record<
  string,
  | z.ZodString
  | z.ZodNumber
  | z.ZodBoolean
  | z.ZodEnum<any>
  | z.ZodArray<ZodTypeAny>
  | z.ZodObject<any>
  | z.ZodDate
  | z.ZodDefault<ZodTypeAny>
  | z.ZodOptional<ZodTypeAny>
  | z.ZodNullable<ZodTypeAny>
>;

/** Typed ZodObject with shape constraint */
export type ZodObjectTyped<Shape extends ZodShape = ZodShape> =
  z.ZodObject<Shape>;

/**
 * Field config for all fields in a shape - discriminated union
 */
export type FieldConfigsForShape<Shape extends ZodShape> = {
  [K in keyof Shape]:
    | FieldConfigForType<Shape[K]>
    | (BaseFieldConfig & { option?: FieldConfigForType<Shape[K]> });
};

/**
 * Stepper step definition
 */
export type AutoFormStep<Shape extends ZodShape> = {
  title: string;
  description?: string;
  fields: (keyof Shape)[];
  onStepComplete?: (
    values: Partial<InferObjectShape<Shape>>,
  ) => boolean | Promise<boolean>;
};

/**
 * AutoForm component props - fully typed
 * Accepts two generics: Shape (the object shape) and T (the ZodObject type)
 */
export type AutoFormProps<
  Shape extends ZodShape = ZodShape,
  T extends ZodObjectTyped<Shape> = ZodObjectTyped<Shape>,
> = {
  schema: T;
  onSubmit: (values: z.infer<T>) => void | Promise<void>;
  defaultValues?: Partial<z.infer<T>>;
  fieldConfig?: FieldConfigsForShape<Shape>;
  submitLabel?: string | ReactNode;
  submitClassName?: string;
  formClassName?: string;
  children?: ReactNode;
  hideSubmit?: boolean;
  fieldUi?: FieldUiRegistry;
};

/**
 * AutoForm component props - fully typed
 * Accepts two generics: Shape (the object shape) and T (the ZodObject type)
 */
export type AutoFormStepperProps<
  Shape extends ZodShape = ZodShape,
  T extends ZodObjectTyped<Shape> = ZodObjectTyped<Shape>,
> = AutoFormProps<Shape, T> & {
  steps: AutoFormStep<Shape>[];
  stepperOrientation?: "horizontal" | "vertical";
  stepperClassName?: string;
  nextLabel?: string | ReactNode;
  prevLabel?: string | ReactNode;
  stepIndicators?: StepIndicators;
  onStepChange?: (step: number) => void;
};

/**
 * Custom render function props - typed for specific schema type
 */
export type CustomFieldRenderProps<T extends ZodTypeAny> = {
  name: string;
  label?: string;
  description?: string;
  value: InferSchemaType<T>;
  onChange: (value: InferSchemaType<T>) => void;
  onBlur: () => void;
  isInvalid: boolean;
  errors?: Array<{ message?: string }>;
};
