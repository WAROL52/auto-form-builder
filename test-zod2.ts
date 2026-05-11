import { z, ZodFirstPartyTypeKind } from 'zod';
import { unwrapZodType } from './src/components/auto-form/utils.ts'

const schema = z.object({ title: z.string() });
console.log('typeName:', unwrapZodType(schema)._def.typeName);
console.log('shape keys:', Object.keys(unwrapZodType(schema).shape));
