import { z } from 'zod';
const schema = z.object({ title: z.string() });
console.log('Constructor:', schema instanceof z.ZodObject);
