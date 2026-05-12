import { ZodTypeAny, type z } from "zod";

export type ZodBaseType =
  | "string"
  | "number"
  | "boolean"
  | "enum"
  | "array"
  | "object"
  | "date"
  | "unknown";

export function unwrapZodType(schema: z.ZodTypeAny): z.ZodTypeAny {
  let current: any = schema;
  while (current) {
    const typeName = current.type || current._def?.typeName;
    if (
      typeName === "optional" ||
      typeName === "nullable" ||
      typeName === "default" ||
      typeName === "ZodOptional" ||
      typeName === "ZodNullable" ||
      typeName === "ZodDefault"
    ) {
      current = current.innerType || current._def?.innerType;
    } else if (typeName === "effects" || typeName === "ZodEffects") {
      current = current.schema || current._def?.schema;
    } else if (typeName === "pipeline" || typeName === "ZodPipeline") {
      current = current.in || current._def?.in;
    } else {
      break;
    }
  }
  return current;
}

export function getZodTypeName(schema: z.ZodTypeAny): string {
  const unwrapped = unwrapZodType(schema) as any;
  return unwrapped.type || unwrapped._def?.typeName || "unknown";
}

export function getBaseType(schema: z.ZodTypeAny): ZodBaseType {
  const typeName = getZodTypeName(schema);

  if (typeName === "string" || typeName === "ZodString") return "string";
  if (typeName === "number" || typeName === "ZodNumber") return "number";
  if (typeName === "boolean" || typeName === "ZodBoolean") return "boolean";
  if (
    typeName === "enum" ||
    typeName === "nativeEnum" ||
    typeName === "ZodEnum" ||
    typeName === "ZodNativeEnum"
  )
    return "enum";
  if (typeName === "array" || typeName === "ZodArray") return "array";
  if (typeName === "object" || typeName === "ZodObject") return "object";
  if (typeName === "date" || typeName === "ZodDate") return "date";

  return "unknown";
}

export function getZodStringMeta(schema: z.ZodTypeAny) {
  const unwrapped = unwrapZodType(schema) as any;
  const checks = unwrapped._def?.checks || [];

  let minLength: number | undefined;
  let maxLength: number | undefined;

  for (const check of checks) {
    if (check.kind === "min") minLength = check.value;
    if (check.kind === "max") maxLength = check.value;
  }

  return { minLength, maxLength };
}

export function getZodNumberMeta(schema: z.ZodTypeAny) {
  const unwrapped = unwrapZodType(schema) as any;
  const checks = unwrapped._def?.checks || [];

  let min: number | undefined;
  let max: number | undefined;
  let step: number | undefined; // Zod doesn't natively have step, but it might be handled in multipleOf

  for (const check of checks) {
    if (check.kind === "min") min = check.value;
    if (check.kind === "max") max = check.value;
    if (check.kind === "multipleOf") step = check.value;
  }

  return { min, max, step };
}

export function getZodDateMeta(schema: z.ZodTypeAny) {
  const unwrapped = unwrapZodType(schema) as any;
  const checks = unwrapped._def?.checks || [];

  let min: Date | undefined;
  let max: Date | undefined;

  for (const check of checks) {
    if (check.kind === "min") min = new Date(check.value);
    if (check.kind === "max") max = new Date(check.value);
  }

  return { min, max };
}

export function getZodArrayMeta(schema: z.ZodTypeAny) {
  const unwrapped = unwrapZodType(schema) as any;
  return {
    itemSchema: unwrapped.element || unwrapped._def?.type,
    exactLength: unwrapped._def?.exactLength?.value,
    minLength: unwrapped._def?.minLength?.value,
    maxLength: unwrapped._def?.maxLength?.value,
  };
}
