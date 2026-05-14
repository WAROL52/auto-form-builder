/**
 * types-utils.ts
 *
 * Generic type helpers and conditional types for:
 * - Type inference and narrowing
 * - Config extraction by schema type
 * - Field key validation
 * - Component type resolution
 */

import type { ZodTypeAny, z } from "zod";
import type {
  FieldConfigForType,
  StringFieldConfig,
  NumberFieldConfig,
  BooleanFieldConfig,
  DateFieldConfig,
  EnumFieldConfig,
  ArrayFieldConfig,
  ObjectFieldConfig,
  BaseFieldConfig,
  InferSchemaType,
  ZodShape,
  FieldUiRegistry,
  AutoFormFieldComponent,
} from "./types-v2";

// ──────────────────────────────────────────────────────────────
// 1. CONDITIONAL TYPE RESOLUTION
// ──────────────────────────────────────────────────────────────

/**
 * Resolves to the field component type for a given schema
 * Used for narrowing which component to render
 */
export type FieldComponentFor<T extends ZodTypeAny> = T extends z.ZodString
  ? AutoFormFieldComponent<z.ZodString>
  : T extends z.ZodNumber
    ? AutoFormFieldComponent<z.ZodNumber>
    : T extends z.ZodBoolean
      ? AutoFormFieldComponent<z.ZodBoolean>
      : T extends z.ZodDate
        ? AutoFormFieldComponent<z.ZodDate>
        : T extends z.ZodEnum<infer E>
          ? AutoFormFieldComponent<z.ZodEnum<E>>
          : T extends z.ZodArray<infer A>
            ? AutoFormFieldComponent<z.ZodArray<A>>
            : T extends z.ZodObject<infer O>
              ? AutoFormFieldComponent<z.ZodObject<O>>
              : AutoFormFieldComponent<ZodTypeAny>;

/**
 * Resolves to the registry entry key for a schema
 */
export type RegistryKeyFor<T extends ZodTypeAny> = T extends z.ZodString
  ? "string"
  : T extends z.ZodNumber
    ? "number"
    : T extends z.ZodBoolean
      ? "boolean"
      : T extends z.ZodDate
        ? "date"
        : T extends z.ZodEnum<any>
          ? "enum"
          : T extends z.ZodArray<any>
            ? "array"
            : T extends z.ZodObject<any>
              ? "object"
              : "unknown";

// ──────────────────────────────────────────────────────────────
// 2. FIELD KEY VALIDATION
// ──────────────────────────────────────────────────────────────

/**
 * Get valid field keys from a shape
 */
export type FieldKeys<Shape extends ZodShape> = keyof Shape & string;

/**
 * Validate that a key is in the shape
 */
export type ValidFieldKey<
  Shape extends ZodShape,
  K,
> = K extends FieldKeys<Shape> ? K : never;

/**
 * Map field keys to their schema types
 */
export type FieldSchemaMap<Shape extends ZodShape> = {
  [K in keyof Shape]: Shape[K];
};

// ──────────────────────────────────────────────────────────────
// 3. CONFIG EXTRACTION BY TYPE
// ──────────────────────────────────────────────────────────────

/**
 * Get the field type name from config union
 */
export type ConfigTypeFor<T extends ZodTypeAny> = T extends z.ZodString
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
// 4. FORM VALUE TYPE BUILDING
// ──────────────────────────────────────────────────────────────

/**
 * Build inferred form values from all fields in shape
 */
export type FormValuesFromShape<Shape extends ZodShape> = {
  [K in keyof Shape]: InferSchemaType<Shape[K]>;
};

/**
 * Partial form values (useful for steppers, default values)
 */
export type PartialFormValuesFromShape<Shape extends ZodShape> = Partial<
  FormValuesFromShape<Shape>
>;

// ──────────────────────────────────────────────────────────────
// 5. CONFIG NARROWING HELPERS
// ──────────────────────────────────────────────────────────────

/**
 * For a given field name and shape, get the schema type
 */
export type SchemaTypeForField<
  Shape extends ZodShape,
  K extends FieldKeys<Shape>,
> = Shape[K];

/**
 * For a given field name and shape, get the config type
 */
export type ConfigTypeForField<
  Shape extends ZodShape,
  K extends FieldKeys<Shape>,
> = FieldConfigForType<Shape[K]>;

/**
 * For a given field name and shape, get the inferred value type
 */
export type ValueTypeForField<
  Shape extends ZodShape,
  K extends FieldKeys<Shape>,
> = InferSchemaType<Shape[K]>;

// ──────────────────────────────────────────────────────────────
// 6. REGISTRY ACCESS HELPERS
// ──────────────────────────────────────────────────────────────

/**
 * Get registry entry for a field type
 */
export type RegistryEntryFor<T extends ZodTypeAny> = T extends z.ZodString
  ? FieldUiRegistry["string"]
  : T extends z.ZodNumber
    ? FieldUiRegistry["number"]
    : T extends z.ZodBoolean
      ? FieldUiRegistry["boolean"]
      : T extends z.ZodDate
        ? FieldUiRegistry["date"]
        : T extends z.ZodEnum<any>
          ? FieldUiRegistry["enum"]
          : T extends z.ZodArray<any>
            ? FieldUiRegistry["array"]
            : T extends z.ZodObject<any>
              ? FieldUiRegistry["object"]
              : FieldUiRegistry["unknown"];

// ──────────────────────────────────────────────────────────────
// 7. VARIANT LOOKUP
// ──────────────────────────────────────────────────────────────

/**
 * Get available variant names for a field type from registry
 */
export type VariantsFor<T extends ZodTypeAny> = RegistryEntryFor<T> extends {
  variants: infer V extends Record<string, any>;
}
  ? keyof V
  : never;

/**
 * Validate that a variant exists for a field type
 */
export type ValidVariant<T extends ZodTypeAny, V> = V extends VariantsFor<T>
  ? V
  : never;

// ──────────────────────────────────────────────────────────────
// 8. WRAPPER DETECTION TYPES
// ──────────────────────────────────────────────────────────────

/**
 * Check if schema is Optional<T>
 */
export type IsOptionalSchema<T extends ZodTypeAny> =
  T extends z.ZodOptional<any> ? true : false;

/**
 * Check if schema is Nullable<T>
 */
export type IsNullableSchema<T extends ZodTypeAny> =
  T extends z.ZodNullable<any> ? true : false;

/**
 * Check if schema is Default<T>
 */
export type IsDefaultSchema<T extends ZodTypeAny> = T extends z.ZodDefault<any>
  ? true
  : false;

// ──────────────────────────────────────────────────────────────
// 9. RUNTIME HELPERS (Type-safe narrowing for runtime code)
// ──────────────────────────────────────────────────────────────

/**
 * Type guard to check if a value matches a schema's inferred type
 * Useful for narrowing at runtime
 */
export function isValueOfType<T extends ZodTypeAny>(
  value: unknown,
  _schema: T,
): value is InferSchemaType<T> {
  // At runtime, this is just a guard - actual validation should use Zod
  return true;
}

/**
 * Type guard for config type
 */
export function isConfigForType<T extends ZodTypeAny>(
  config: unknown,
  _schema: T,
): config is FieldConfigForType<T> {
  // At runtime, just guard - actual validation should happen elsewhere
  return typeof config === "object" && config !== null;
}

// ──────────────────────────────────────────────────────────────
// 10. MAPPED TYPE BUILDERS
// ──────────────────────────────────────────────────────────────

/**
 * Build a record of configs for each field in the shape
 * Type-safe config mapping
 */
export type BuildConfigRecord<Shape extends ZodShape> = {
  [K in keyof Shape]: FieldConfigForType<Shape[K]>;
};

/**
 * Build a record of all validation results for each field
 */
export type ValidationResult<Shape extends ZodShape> = {
  [K in FieldKeys<Shape>]: {
    valid: boolean;
    errors?: string[];
  };
};

// ──────────────────────────────────────────────────────────────
// 11. DISCRIMINATED UNION HELPERS
// ──────────────────────────────────────────────────────────────

/**
 * Build a discriminated union of all possible field configs in the shape
 */
export type AnyFieldConfig<Shape extends ZodShape> = {
  [K in FieldKeys<Shape>]: {
    name: K;
    config: FieldConfigForType<Shape[K]>;
  };
}[FieldKeys<Shape>];

/**
 * Build a discriminated union of all possible field values
 */
export type AnyFieldValue<Shape extends ZodShape> = {
  [K in FieldKeys<Shape>]: {
    name: K;
    value: InferSchemaType<Shape[K]>;
  };
}[FieldKeys<Shape>];
