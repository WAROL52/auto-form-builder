import { z } from 'zod';
const schema = z.object({ title: z.string() });
console.log('type property:', typeof schema.type, '=', schema.type);
console.log('shape property:', typeof schema.shape, 'keys=', Object.keys(schema.shape));
