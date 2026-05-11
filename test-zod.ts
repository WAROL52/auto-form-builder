import { z, ZodFirstPartyTypeKind } from 'zod';
const schema = z.object({ title: z.string() });
console.log(schema._def.typeName === ZodFirstPartyTypeKind.ZodObject);
console.log(Object.keys(schema.shape));
