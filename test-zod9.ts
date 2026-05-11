import { z } from 'zod';
const schemaEnum = z.enum(["low", "medium", "high"]);
console.log('enum values?', schemaEnum.options || schemaEnum._def?.values);
