import { z } from 'zod';
const schema = z.object({ title: z.string() });
console.log('typeName is: ' + schema._def.typeName);
