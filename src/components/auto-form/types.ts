/**
 * types.ts - Main type exports for AutoForm
 *
 * Re-exports and supplements types from types-v2.ts
 * Maintains backward compatibility with existing code
 */

import type { ReactNode } from "react";
import type { ZodTypeAny, z } from "zod";
import type {
  ArrayFieldConfig,
  BaseFieldConfig,
  BooleanFieldConfig,
  DateFieldConfig,
  EnumFieldConfig,
  FieldConfigForType,
  NumberFieldConfig,
  ObjectFieldConfig,
  StringFieldConfig,
  ZodShape,
} from "./types-v2";

// ──────────────────────────────────────────────────────────────
// NEW TYPE SYSTEM (v2) - Core exports
// ──────────────────────────────────────────────────────────────

// Re-export all v2 types
export type {
  ArrayFieldConfig,
  AutoFormFieldComponent,
  AutoFormFieldComponentProps,
  AutoFormProps,
  AutoFormStep,
  BaseFieldConfig,
  BooleanFieldConfig,
  CustomFieldRenderProps,
  DateFieldConfig,
  EnumFieldConfig,
  ExtractZodShape,
  FieldConfigForType,
  FieldConfigsForShape,
  FieldMetadata,
  FieldUiRegistry,
  FieldUiRegistryEntry,
  FormContextValue,
  InferObjectShape,
  InferSchemaType,
  NumberFieldConfig,
  ObjectFieldConfig,
  StringFieldConfig,
  ZodObjectTyped,
  ZodShape,
} from "./types-v2";

// ──────────────────────────────────────────────────────────────
// TYPE UTILITIES
// ──────────────────────────────────────────────────────────────

export type {
  AnyFieldConfig,
  AnyFieldValue,
  BuildConfigRecord,
  ConfigTypeFor,
  ConfigTypeForField,
  FieldComponentFor,
  FieldKeys,
  FieldSchemaMap,
  FormValuesFromShape,
  IsDefaultSchema,
  IsNullableSchema,
  IsOptionalSchema,
  PartialFormValuesFromShape,
  RegistryEntryFor,
  RegistryKeyFor,
  SchemaTypeForField,
  ValidationResult,
  ValidFieldKey,
  ValidVariant,
  ValueTypeForField,
  VariantsFor,
} from "./types-utils";

// ──────────────────────────────────────────────────────────────
// BACKWARD COMPATIBILITY TYPES
// ──────────────────────────────────────────────────────────────

/** Backward compat: CustomFieldProps for UI rendering */
export type CustomFieldProps = {
  name: string;
  label?: string;
  description?: string;
  value: any;
  onChange: (value: any) => void;
  onBlur: () => void;
  isInvalid: boolean;
  errors?: Array<{ message?: string } | undefined>;
  render?: (props: CustomFieldProps) => ReactNode;
};

/** Backward compat: Column span types */
export type ColSpanNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/** Backward compat: FieldConfig union type */
export type FieldConfig = BaseFieldConfig &
  Partial<
    StringFieldConfig &
      NumberFieldConfig &
      BooleanFieldConfig &
      EnumFieldConfig &
      ArrayFieldConfig &
      ObjectFieldConfig &
      DateFieldConfig
  >;

/** Backward compat: SpecificFieldConfig - now just an alias to FieldConfigForType */
export type SpecificFieldConfig<T extends ZodTypeAny> = FieldConfigForType<T>;

/** Backward compat: Old naming for field option types */
export type StringFieldOptions = StringFieldConfig;
export type NumberFieldOptions = NumberFieldConfig;
export type BooleanFieldOptions = BooleanFieldConfig;
export type EnumFieldOptions = EnumFieldConfig;
export type ArrayFieldOptions = ArrayFieldConfig;
export type ObjectFieldOptions = ObjectFieldConfig;
export type DateFieldOptions = DateFieldConfig;

/**  Backward compat: ZodObject wrapper */
export type ZodObject<T extends ZodShape> = z.ZodObject<T>;

/**  Backward compat: FieldConfigs - maps field names to configs */
export type FieldConfigs<
  Shape extends ZodShape,
  _T extends z.ZodObject<Shape>,
> = {
  [K in keyof Shape]: any;
};

/**  Deprecated: FieldType - for compatibility only */
export type FieldType<T extends ZodTypeAny> = T["_def"] extends {
  typeName: infer N;
}
  ? N
  : any;

// ──────────────────────────────────────────────────────────────
// ZOD BASE TYPE (re-exported from utils)
// ──────────────────────────────────────────────────────────────

export type ZodBaseType =
  | "string"
  | "number"
  | "boolean"
  | "enum"
  | "array"
  | "object"
  | "date"
  | "unknown";
