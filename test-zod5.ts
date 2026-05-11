import { z } from 'zod';
const schema = z.object({ title: z.string() });
console.log('type:', schema._def?.type ?? schema.def?.type);
console.log('shape:', schema.shape);
