import { z, ZodTypeAny } from "zod";

export type ZodBaseType =
  | "string"
  | "number"
  | "boolean"
  | "enum"
  | "array"
  | "object"
  | "unknown";

export function getBaseType(schema: z.ZodTypeAny): ZodBaseType {
  const unwrapped = unwrapZodType(schema) as any;
  const typeName = unwrapped.type || unwrapped._def?.typeName;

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
  return "unknown";
}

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
