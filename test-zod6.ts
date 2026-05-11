import { z } from 'zod';
const schema = z.object({ title: z.string() });

console.log('Is object schema type?', schema.type === 'object');
console.log('type:', schema.type);
console.log('TypeName?:', (schema as any).typeName);

// Check if standard-schema is supported
console.log('standard-schema?', typeof schema['~standard']);
