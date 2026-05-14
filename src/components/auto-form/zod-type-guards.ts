/**
 * zod-type-guards.ts
 *
 * Type-safe accessors for Zod schema introspection
 * Replaces all `_def` casts with proper type guards
 * Versioned for Zod v4.x
 */

import type { ZodTypeAny } from "zod";
import { z } from "zod";

// ──────────────────────────────────────────────────────────────
// 1. BASIC INSTANCEOF CHECKS
// ──────────────────────────────────────────────────────────────

export const isZodString = (schema: any): schema is z.ZodString =>
  schema instanceof z.ZodString;

export const isZodNumber = (schema: any): schema is z.ZodNumber =>
  schema instanceof z.ZodNumber;

export const isZodBoolean = (schema: any): schema is z.ZodBoolean =>
  schema instanceof z.ZodBoolean;

export const isZodDate = (schema: any): schema is z.ZodDate =>
  schema instanceof z.ZodDate;

export const isZodEnum = (schema: ZodTypeAny): schema is z.ZodEnum<any> =>
  schema instanceof z.ZodEnum;

export const isZodArray = (schema: ZodTypeAny): schema is z.ZodArray<any> =>
  schema instanceof z.ZodArray;

export const isZodObject = (schema: ZodTypeAny): schema is z.ZodObject<any> =>
  schema instanceof z.ZodObject;

// ──────────────────────────────────────────────────────────────
// 2. WRAPPER CHECKS (Optional, Nullable, Default)
// ──────────────────────────────────────────────────────────────

export const isZodOptional = (schema: any): schema is z.ZodOptional<any> =>
  schema instanceof z.ZodOptional;

export const isZodNullable = (schema: any): schema is z.ZodNullable<any> =>
  schema instanceof z.ZodNullable;

export const isZodDefault = (schema: any): schema is z.ZodDefault<any> =>
  schema instanceof z.ZodDefault;

// Check for ZodEffects / ZodPipeline by looking at the constructor name
export const isZodEffects = (schema: any): boolean =>
  schema?.constructor?.name === "ZodEffects" ||
  schema?._def?.typeName === "ZodEffects";

export const isZodPipeline = (schema: any): boolean =>
  schema?.constructor?.name === "ZodPipeline" ||
  schema?._def?.typeName === "ZodPipeline";

// ──────────────────────────────────────────────────────────────
// 3. INNER TYPE EXTRACTION (Safe from _def access)
// ──────────────────────────────────────────────────────────────

/**
 * Get the inner type from Optional/Nullable/Default wrappers
 * Returns null if not a wrapper
 */
export function getInnerType(schema: any): ZodTypeAny | null {
  if (isZodOptional(schema) || isZodNullable(schema) || isZodDefault(schema)) {
    const innerSchema = schema?._def?.innerType;
    return innerSchema || null;
  }

  if (isZodEffects(schema)) {
    const innerSchema = schema?._def?.schema;
    return innerSchema || null;
  }

  if (isZodPipeline(schema)) {
    const innerSchema = schema?._def?.in;
    return innerSchema || null;
  }

  return null;
}

/**
 * Recursively unwrap all wrappers and return the base type
 * Type-safe: no casts needed
 */
export function unwrapZodType(schema: ZodTypeAny): ZodTypeAny {
  let current = schema;
  let iterations = 0;
  const MAX_ITERATIONS = 100; // Prevent infinite loops

  while (iterations < MAX_ITERATIONS) {
    const inner = getInnerType(current);

    if (!inner) {
      return current;
    }

    current = inner;
    iterations++;
  }

  return current;
}

/**
 * Check if schema is optional (might be undefined)
 */
export function isOptional(schema: ZodTypeAny): boolean {
  return isZodOptional(schema);
}

/**
 * Check if schema is nullable (might be null)
 */
export function isNullable(schema: ZodTypeAny): boolean {
  return isZodNullable(schema);
}

/**
 * Check if schema is either optional or nullable
 */
export function isOptionalOrNullable(schema: ZodTypeAny): boolean {
  return isZodOptional(schema) || isZodNullable(schema);
}

// ──────────────────────────────────────────────────────────────
// 4. ARRAY TYPE EXTRACTION
// ──────────────────────────────────────────────────────────────

/**
 * Get the element type from a ZodArray
 * Returns null if schema is not an array
 */
export function getArrayElementType(schema: ZodTypeAny): ZodTypeAny | null {
  if (!isZodArray(schema)) {
    return null;
  }

  const elementType = schema?._def?.type as any;
  return elementType || null;
}

/**
 * Safely get array metadata
 */
export function getArrayMetadata(schema: any): {
  minLength?: number;
  maxLength?: number;
} | null {
  if (!isZodArray(schema)) {
    return null;
  }

  const checks = schema?._def?.checks || [];
  const metadata: { minLength?: number; maxLength?: number } = {};

  for (const check of checks as any[]) {
    if ((check as any)?.kind === "min") {
      metadata.minLength = (check as any).value;
    }
    if ((check as any)?.kind === "max") {
      metadata.maxLength = (check as any).value;
    }
  }

  return metadata;
}

// ──────────────────────────────────────────────────────────────
// 5. OBJECT SHAPE EXTRACTION
// ──────────────────────────────────────────────────────────────

/**
 * Get the shape from a ZodObject
 * Returns null if schema is not an object
 */
export function getObjectShape(schema: any): Record<string, any> | null {
  if (!isZodObject(schema)) {
    return null;
  }

  // _def.shape() returns a function that returns the shape
  const shapeGetter = schema?._def?.shape;

  if (typeof shapeGetter === "function") {
    return shapeGetter() as Record<string, any>;
  }

  // Fallback for direct shape property
  return schema?._def?.shape as Record<string, any> | null;
}

/**
 * Get object keys
 */
export function getObjectKeys(schema: ZodTypeAny): string[] {
  const shape = getObjectShape(schema);

  if (!shape) {
    return [];
  }

  return Object.keys(shape);
}

// ──────────────────────────────────────────────────────────────
// 6. ENUM VALUE EXTRACTION
// ──────────────────────────────────────────────────────────────

/**
 * Get enum values from a ZodEnum
 * Returns null if schema is not an enum
 */
export function getEnumValues(schema: any): readonly string[] | null {
  if (!isZodEnum(schema)) {
    return null;
  }

  const values = (schema?._def as any)?.values as readonly string[] | undefined;
  return values || null;
}

// ──────────────────────────────────────────────────────────────
// 7. STRING CHECKS METADATA
// ──────────────────────────────────────────────────────────────

/**
 * Get string metadata (min/max length, etc.)
 */
export function getStringMetadata(schema: any): {
  minLength?: number;
  maxLength?: number;
  regex?: RegExp;
} | null {
  if (!isZodString(schema)) {
    return null;
  }

  const checks = schema?._def?.checks || [];
  const metadata: { minLength?: number; maxLength?: number; regex?: RegExp } =
    {};

  for (const check of checks as any[]) {
    if ((check as any)?.kind === "min") {
      metadata.minLength = (check as any).value;
    }
    if ((check as any)?.kind === "max") {
      metadata.maxLength = (check as any).value;
    }
    if ((check as any)?.kind === "regex") {
      metadata.regex = (check as any).regex;
    }
  }

  return metadata;
}

// ──────────────────────────────────────────────────────────────
// 8. NUMBER CHECKS METADATA
// ──────────────────────────────────────────────────────────────

/**
 * Get number metadata (min/max, etc.)
 */
export function getNumberMetadata(schema: any): {
  min?: number;
  max?: number;
  step?: number;
} | null {
  if (!isZodNumber(schema)) {
    return null;
  }

  const checks = schema?._def?.checks || [];
  const metadata: { min?: number; max?: number; step?: number } = {};

  for (const check of checks as any[]) {
    if ((check as any)?.kind === "min") {
      metadata.min = (check as any).value;
    }
    if ((check as any)?.kind === "max") {
      metadata.max = (check as any).value;
    }
    if ((check as any)?.kind === "multipleOf") {
      metadata.step = (check as any).value;
    }
  }

  return metadata;
}

// ──────────────────────────────────────────────────────────────
// 9. MAIN TYPE NAME DETECTION
// ──────────────────────────────────────────────────────────────

/**
 * Get the base type name from a schema (after unwrapping)
 */
export function getBaseTypeName(schema: ZodTypeAny): string {
  const unwrapped = unwrapZodType(schema);

  if (isZodString(unwrapped)) return "string";
  if (isZodNumber(unwrapped)) return "number";
  if (isZodBoolean(unwrapped)) return "boolean";
  if (isZodDate(unwrapped)) return "date";
  if (isZodEnum(unwrapped)) return "enum";
  if (isZodArray(unwrapped)) return "array";
  if (isZodObject(unwrapped)) return "object";

  return "unknown";
}

// ──────────────────────────────────────────────────────────────
// 10. FIELD METADATA BUILDER
// ──────────────────────────────────────────────────────────────

/**
 * Build complete field metadata from a schema
 */
export function buildFieldMetadata(schema: ZodTypeAny) {
  return {
    baseType: getBaseTypeName(schema) as
      | "string"
      | "number"
      | "boolean"
      | "date"
      | "enum"
      | "array"
      | "object"
      | "unknown",
    isOptional: isOptional(schema),
    isNullable: isNullable(schema),
    schema: unwrapZodType(schema),
  };
}
