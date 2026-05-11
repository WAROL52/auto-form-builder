import { z } from 'zod';
const schema = z.object({ title: z.string() });
console.log('type:', (schema as any).type, 'keys:', Object.keys((schema as any).shape));
